import { useEffect, useState } from "react"
import type { User } from "@supabase/supabase-js"
import { isAuthCallbackInUrl } from "@/contexts/auth-context"
import { fetchDiscoverCatalog } from "@/lib/discover/discover-catalog"
import { hasContinueReadingCount, readContinueReadingCount } from "@/lib/storage/continue-reading-count"
import { loadContinueReadingLibrary } from "@/lib/storage/continue-reading-library"

/** Longest the loading screen waits for the books; after this the home page opens without them. */
const HOME_READY_TIMEOUT_MS = 3500

/**
 * False while the home page can't yet tell a returning reader from a brand-new one: a real account
 * this device has never shown a home page for (or one that just signed in here and had no books
 * last time). Keeps the "Logging in…" screen up over that gap, instead of the signed-out landing
 * page showing until the reader's books arrive. Every later visit goes by what the device
 * remembers and never waits.
 */
export function useAccountHomeReady(user: User | null, onHome: boolean): boolean {
  // Read once, on first render: the sign-in params are cleared from the URL right after.
  const [justSignedIn] = useState(isAuthCallbackInUrl)
  const [settledFor, setSettledFor] = useState<string | null>(null)

  const waiting =
    onHome &&
    user != null &&
    user.is_anonymous !== true &&
    settledFor !== user.id &&
    (justSignedIn ? readContinueReadingCount(user) === 0 : !hasContinueReadingCount(user))

  useEffect(() => {
    if (!waiting || !user) return
    let cancelled = false
    const settle = () => {
      if (!cancelled) setSettledFor(user.id)
    }
    const timer = window.setTimeout(settle, HOME_READY_TIMEOUT_MS)
    void Promise.allSettled([fetchDiscoverCatalog(), loadContinueReadingLibrary(user)]).then(settle)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [waiting, user])

  return !waiting
}
