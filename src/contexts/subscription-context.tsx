"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from "react"
import { checkSubscriptionStatus, type SubscriptionStatus } from "@/lib/subscription/subscription"
import { useAuth } from "@/contexts/auth-context"

export interface SubscriptionContextValue {
  status: SubscriptionStatus | null
  /** True only while the plan is unknown and worth waiting for -- see SubscriptionProvider. */
  isLoading: boolean
  /** `status` came from the server on this page load, not from the copy saved by an earlier one. */
  isVerified: boolean
  isLapsed: boolean
  popupDismissed: boolean
  dismissPopup: () => void
  /** Refreshes the plan in the background; never brings the full-screen loading back. */
  recheck: () => Promise<void>
}

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null)

// Persisted (not sessionStorage) so the "your plan lapsed" popup is a true
// one-time nag per lapse, not a once-per-browser-session one -- a user who
// closes the tab and logs back in later must not see it again for the same
// lapse. Cleared once the account leaves "lapsed" status (see `recheck`
// below) so a *future* lapse still shows it once.
export function lapsedModalAckKey(userId: string | undefined) {
  return userId ? `lapsed_modal_ack_${userId}` : "lapsed_modal_ack"
}

export function readLapsedModalAck(userId: string | undefined): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem(lapsedModalAckKey(userId)) === "1"
}

export function writeLapsedModalAck(userId: string | undefined) {
  if (typeof window === "undefined" || !userId) return
  localStorage.setItem(lapsedModalAckKey(userId), "1")
}

export function clearLapsedModalAck(userId: string | undefined) {
  if (typeof window === "undefined" || !userId) return
  localStorage.removeItem(lapsedModalAckKey(userId))
}

const KNOWN_STATUSES: readonly SubscriptionStatus[] = ["active", "trialing", "free", "past_due", "lapsed"]

export function cachedStatusKey(userId: string) {
  return `lector.subscription-status.${userId}`
}

/**
 * The plan this account had the last time it was checked on this device, so a returning reader's
 * page can open right away while the real check runs behind it. Only a display/gating hint: the
 * server enforces plan limits itself, and nothing irreversible may be based on it (`isVerified`).
 */
export function readCachedStatus(userId: string): SubscriptionStatus | null {
  try {
    const raw = localStorage.getItem(cachedStatusKey(userId))
    return KNOWN_STATUSES.find((s) => s === raw) ?? null
  } catch {
    return null
  }
}

export function writeCachedStatus(userId: string, status: SubscriptionStatus) {
  try {
    localStorage.setItem(cachedStatusKey(userId), status)
  } catch {
    /* storage blocked or full -- the next load just waits for the check, as a first one does */
  }
}

/** Cap on how long the status check may block the app shell (supabase.auth.getUser can stall on the GoTrue lock). */
const STATUS_CHECK_TIMEOUT_MS = 3000

const TIMED_OUT = Symbol("subscription-status-timeout")

/** Same-module imperative handle so pages can refresh coarse status without `useContext` (avoids duplicate Vite chunks from mixed import specifiers). */
let subscriptionRecheckImpl: (() => Promise<void>) | null = null

export function invokeSubscriptionRecheck(): Promise<void> {
  return subscriptionRecheckImpl?.() ?? Promise.resolve()
}

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: authLoading } = useAuth()
  const userId = user?.id
  const isRealAccount = user != null && user.is_anonymous !== true
  /** Latest server answer, tagged with whose it is so it can never apply to a different account. */
  const [checked, setChecked] = useState<{ userId: string | undefined; status: SubscriptionStatus } | null>(null)
  /** The account whose first check has finished, failed or timed out. */
  const [settledFor, setSettledFor] = useState<string | null>(null)
  const cachedStatus = useMemo(
    () => (userId && isRealAccount ? readCachedStatus(userId) : null),
    [userId, isRealAccount],
  )
  const isVerified = checked != null && checked.userId === userId
  const status = isVerified ? checked.status : cachedStatus
  // The app shell waits on this. It used to wait for the network check on every single load, so
  // each open or refresh sat on "Preparing your read…" for as long as the database took to
  // answer (up to the 3s cap). Only an account never seen on this device has anything to wait
  // for: guests have no plan, and everyone else starts from their last known one.
  const isLoading = isRealAccount && status === null && settledFor !== userId
  const [popupDismissed, setPopupDismissed] = useState(false)
  /** Invalidates in-flight checks so a late result cannot apply to a newer user or newer request. */
  const requestSeqRef = useRef(0)

  const recheck = useCallback(async () => {
    const seq = ++requestSeqRef.current
    // The timeout only stops the check from blocking the shell — a slow check still applies its
    // result when it lands, so a paid user is never left asserted as "free".
    const pending = checkSubscriptionStatus().then((result) => {
      if (requestSeqRef.current !== seq) return
      // A failed check (null) says nothing about the plan -- keep whatever was already known
      // (e.g. a tab-refocus recheck on a flaky connection must not demote a paid user).
      if (result.status === null) return
      setChecked({ userId, status: result.status })
      if (userId && isRealAccount) writeCachedStatus(userId, result.status)
      if (result.status === "lapsed") {
        setPopupDismissed(readLapsedModalAck(userId))
      } else {
        // Left the lapsed state (resubscribed, etc.) -- reset the ack so a
        // future lapse shows the popup once again instead of staying silent.
        clearLapsedModalAck(userId)
        setPopupDismissed(false)
      }
    })

    let timer: number | undefined
    try {
      await Promise.race([
        pending,
        new Promise<typeof TIMED_OUT>((resolve) => {
          timer = window.setTimeout(() => resolve(TIMED_OUT), STATUS_CHECK_TIMEOUT_MS)
        }),
      ])
    } finally {
      window.clearTimeout(timer)
      if (userId) setSettledFor(userId)
    }
  }, [userId, isRealAccount])

  useLayoutEffect(() => {
    subscriptionRecheckImpl = recheck
    return () => {
      subscriptionRecheckImpl = null
    }
  }, [recheck])

  // After auth finishes its initial session read, and when user id changes (sign in/out).
  // Avoids a second supabase.auth.onAuthStateChange subscription (each one takes the GoTrue lock).
  useEffect(() => {
    if (authLoading) return
    void recheck()
  }, [authLoading, recheck])

  // Refresh status when user returns to the tab (do not re-open lapsed modal if dismissed this session).
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "visible" && (status === "lapsed" || status === "past_due")) {
        void recheck()
      }
    }
    document.addEventListener("visibilitychange", handleVisibility)
    return () => document.removeEventListener("visibilitychange", handleVisibility)
  }, [status, recheck])

  const dismissPopup = useCallback(() => {
    writeLapsedModalAck(userId)
    setPopupDismissed(true)
  }, [userId])

  const value: SubscriptionContextValue = {
    status,
    isLoading,
    isVerified,
    isLapsed: status === "lapsed",
    popupDismissed,
    dismissPopup,
    recheck,
  }

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  )
}

export function useSubscriptionOptional(): SubscriptionContextValue | null {
  return useContext(SubscriptionContext)
}

export function useSubscription() {
  const ctx = useContext(SubscriptionContext)
  if (!ctx) throw new Error("useSubscription must be used within SubscriptionProvider")
  return ctx
}
