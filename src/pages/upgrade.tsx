"use client"

import React, { useState, useEffect, useCallback, type ReactNode } from "react"
import {
  ArrowLeft, Check, BookOpen, GraduationCap,
  Loader2, CheckCircle2, AlertCircle, ExternalLink, RotateCcw,
} from "lucide-react"
import { BackToHomeLink } from "@/components/back-to-home-link"
import { MainHeader } from "@/components/main-header"
import type { ReadingTheme } from "@/components/reading/theme-toggle"
import { getStoredReadingTheme, setStoredReadingTheme } from "@/lib/storage/theme-storage"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  getTier,
  formatPrice,
  formatAnnualMonthlyEquivalent,
  normalizeTierId,
  FREE_WRITE_IT_SENTENCES,
  PRO_FAIR_USE_CHARS_PER_DAY,
  PRO_FAIR_USE_CHARS_PER_MONTH,
  type TierId,
  type TierConfig,
  type DbBillingInterval,
} from "@/lib/subscription/tiers"
import {
  pricingUiPlanIdFromRow,
  subscriptionRowShowsAsFreePlan,
} from "@/lib/subscription/subscription-display"
import {
  startCheckout,
  openBillingPortal,
  didReturnFromCheckout,
  getReturnedCheckoutSessionId,
  clearCheckoutParam,
  confirmCheckoutSession,
  CheckoutError,
  isIdentityRequiredCheckoutError,
  needsAuthBeforeBilling,
} from "@/lib/subscription/checkout"
import {
  cancelSubscription,
  reactivateSubscription,
  downgradeSubscription,
  upgradeSubscription,
  SubscriptionError,
  SUBSCRIPTION_IDENTITY_REQUIRED_CODE,
} from "@/lib/subscription/subscription"
import { PlanChangeDialog } from "@/components/subscription/plan-change-dialog"
import { SiteFooter } from "@/components/site-footer"
import { supabase } from "@/lib/supabase"
import { invokeSubscriptionRecheck } from "@/contexts/subscription-context"
import { useAuth } from "@/contexts/auth-context"
import { cn } from "@/lib/utils"
import { recordClientError } from "@/lib/client-errors"

// ─── Constants ────────────────────────────────────────────────────────────────

const TIER_ICONS: Record<TierId, ReactNode> = {
  free: <BookOpen className="h-5 w-5" />,
  pro:  <GraduationCap className="h-5 w-5" />,
}

const TIER_RANK: Record<TierId, number> = { free: 0, pro: 1 }

/** Display order for the pricing grid — Pro leads (it's the highlighted plan) with Free after it. */
const DISPLAY_TIER_IDS: TierId[] = ["pro", "free"]

/**
 * Same press/hover motion as homepage Random / Learn pills
 * ([landing-content-pills.tsx](src/components/landing-content-pills.tsx) `neuPress`).
 */
const UPGRADE_PILL_PRESS =
  "transition-all shadow-[3px_3px_0px_black] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] " +
  "active:shadow-none active:translate-x-[3px] active:translate-y-[3px] " +
  /* dark:shadow + plain hover:shadow-none fight in the cascade — dark:hover/active must be explicit */
  "dark:shadow-[4px_4px_0px_rgba(232,228,220,0.45)] " +
  "dark:hover:shadow-none dark:hover:translate-x-[3px] dark:hover:translate-y-[3px] " +
  "dark:active:shadow-none dark:active:translate-x-[3px] dark:active:translate-y-[3px]"

const UPGRADE_TIER_BTN_FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 focus-visible:ring-offset-2"

/**
 * The outlined tier button. Pro is the action on this page, so it wears the
 * anchor colour like every other primary control; the rest (including the
 * disabled "Current plan") stay warm and quiet. Hue only — the button's
 * prominence is deliberately unchanged.
 */
function upgradeTierOutlineTone(tierId: TierId): string {
  return tierId === "pro"
    ? "border-primary text-primary hover:bg-primary/10"
    : "border-plan-border text-plan-quiet hover:bg-plan-tint"
}

function upgradeTierButtonClassName(
  tierId: TierId,
  variant: "default" | "outline" | "secondary" | "destructive",
): string {
  if (variant === "destructive") {
    return [
      "rounded-md border-[3px] border-destructive font-bold",
      UPGRADE_PILL_PRESS,
      UPGRADE_TIER_BTN_FOCUS,
      "bg-card text-destructive",
      "disabled:opacity-50",
    ].join(" ")
  }
  if (variant === "default") {
    if (tierId === "pro") {
      return [
        "h-14 rounded-[14px] border-0 px-4 text-lg font-bold",
        "shadow-[0_8px_16px_rgba(201,122,90,0.28)] transition-colors",
        UPGRADE_TIER_BTN_FOCUS,
        // The conversion button is an action, so it takes the anchor colour like
        // every other primary control. The card's warm tints stay warm around it.
        "bg-primary text-primary-foreground hover:bg-primary/90",
      ].join(" ")
    }
    return [
      "h-14 rounded-[14px] border-2 bg-transparent px-4 text-lg font-bold",
      UPGRADE_TIER_BTN_FOCUS,
      upgradeTierOutlineTone(tierId),
    ].join(" ")
  }
  if (
    tierId === "free" &&
    (variant === "outline" || variant === "secondary")
  ) {
    return [
      "h-14 rounded-[14px] border-2 bg-transparent px-4 text-lg font-bold",
      UPGRADE_TIER_BTN_FOCUS,
      upgradeTierOutlineTone(tierId),
      "disabled:opacity-50",
    ].join(" ")
  }
  return [
    "h-14 rounded-[14px] border-2 bg-transparent px-4 text-lg font-bold",
    UPGRADE_TIER_BTN_FOCUS,
    upgradeTierOutlineTone(tierId),
    "disabled:opacity-50",
  ].join(" ")
}

// ─── Subscription snapshot from DB ───────────────────────────────────────────

interface SubSnapshot {
  planId:              TierId
  status:              string
  billingInterval:     DbBillingInterval | null
  currentPeriodEnd:    string | null
  cancelAtPeriodEnd:   boolean
  hasStripeSubscription: boolean
  trialEnd:            string | null
}

function pricingUiPlanId(sub: SubSnapshot | null): TierId {
  if (!sub) return "free"
  return pricingUiPlanIdFromRow({
    plan_id:   sub.planId,
    status:    sub.status,
    trial_end: sub.trialEnd,
  })
}

function subRowLike(sub: SubSnapshot): {
  plan_id: string
  status: string
  trial_end: string | null
} {
  return { plan_id: sub.planId, status: sub.status, trial_end: sub.trialEnd }
}

function normalizePriceId(id: string | null | undefined): string {
  return (id ?? "").trim()
}

/** Stripe Price ID from `tiers.ts` for this tier + billing interval. */
function stripePriceIdForTierInterval(tierId: TierId, billing: DbBillingInterval): string | null {
  if (tierId === "free") return null
  const tier = getTier(tierId)
  return billing === "annual" ? tier.pricing.annual.stripePriceId : tier.pricing.monthly.stripePriceId
}

/**
 * Whether this grid card (tier + UI billing toggle) matches the user's active subscription.
 * Uses Stripe price IDs from env so monthly vs annual Pro are distinct.
 */
function isCurrentPlanCard(
  sub: SubSnapshot | null,
  cardTierId: TierId,
  uiInterval: DbBillingInterval,
): boolean {
  if (!sub) return false
  const displayPlan = pricingUiPlanId(sub)
  if (cardTierId === "free") return displayPlan === "free"
  if (displayPlan !== cardTierId) return false
  const billedTier = normalizeTierId(sub.planId)
  if (billedTier === "free") return false
  const activeInterval = sub.billingInterval ?? "monthly"
  const subPrice = normalizePriceId(stripePriceIdForTierInterval(billedTier, activeInterval))
  const cardPrice = normalizePriceId(stripePriceIdForTierInterval(cardTierId, uiInterval))
  if (subPrice && cardPrice && subPrice === cardPrice) return true
  return activeInterval === uiInterval
}

async function fetchSubSnapshot(userId: string): Promise<SubSnapshot | null> {
  const { data, error } = await supabase
    .from("user_subscriptions")
    // Single literal, not concatenated: postgrest-js needs a literal (not
    // widened `string`) select clause to infer a typed row instead of
    // falling back to `GenericStringError`.
    .select(
      "plan_id, status, billing_interval, current_period_end, cancel_at_period_end, stripe_subscription_id, trial_end",
    )
    .eq("user_id", userId)
    .is("archived_at", null)
    .maybeSingle()

  if (error || !data) return null

  return {
    planId:                normalizeTierId(data.plan_id as string),
    status:                data.status,
    billingInterval:       (data.billing_interval as DbBillingInterval) ?? null,
    currentPeriodEnd:      data.current_period_end ?? null,
    cancelAtPeriodEnd:     data.cancel_at_period_end ?? false,
    hasStripeSubscription: !!data.stripe_subscription_id,
    trialEnd:              data.trial_end ?? null,
  }
}

/** Poll until the webhook has synced any access-granting paid plan. */
async function pollForSyncedPaidPlan(
  userId: string,
  maxAttempts = 8,
  intervalMs = 2_000,
): Promise<SubSnapshot | null> {
  for (let i = 0; i < maxAttempts; i++) {
    if (i > 0) await new Promise(r => setTimeout(r, intervalMs))
    const snap = await fetchSubSnapshot(userId)
    if (
      snap &&
      snap.planId !== "free" &&
      (snap.status === "active" || snap.status === "trialing" || snap.hasStripeSubscription)
    ) {
      return snap
    }
  }
  return null
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso: string | null): string {
  if (!iso) return "—"
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
}

/**
 * Free plan rows -- what a reader gets, then the limit in plain words (numbers from
 * `getTier("free")` at render). Written for someone deciding whether to pay, so it leads with
 * reading, not "submissions" or character counts.
 */
function getFreeTierIncludeRows(): { feature: string; limitHint: string }[] {
  const lim = getTier("free").limits
  const day = lim.textsPerDay
  const chars = lim.charsPerSubmission
  const pages = lim.freeReadingPagesPerBook
  return [
    {
      feature: "Hover or tap any phrase to see what it means in context",
      limitHint: "Works on everything you read here",
    },
    {
      feature: "Paste in your own text",
      limitHint:
        day != null && chars != null
          ? `${day} a day, about a paragraph each (${chars.toLocaleString()} characters)`
          : "A few short pastes a day",
    },
    {
      feature: "Books and stories from Discover or your own EPUBs",
      limitHint: pages != null ? `The first ${pages} pages of each book` : "Limited pages per book",
    },
    {
      feature: "Write it: put lines from real books into Spanish",
      limitHint: `One round of ${FREE_WRITE_IT_SENTENCES} sentences`,
    },
    {
      feature: "Read mode, voice input and saved words",
      limitHint: "Included",
    },
  ]
}

/** What Pro adds over Free, in a reader's terms. Fair use is spelled out in the footnote. */
const PRO_TIER_PLUS: string[] = [
  "Read whole books, not just the first pages",
  "Paste as much as you want each day",
  "Paste full articles and chapters, not just a paragraph",
  "Every Write it sentence: put lines from real books into Spanish and see what to fix",
]

/** Footnote under the cards: the real Pro caps, so "as much as you want" stays honest. */
const PRO_FAIR_USE_NOTE = `Pro has a fair-use limit of ${PRO_FAIR_USE_CHARS_PER_DAY.toLocaleString()} characters a day (roughly a few hundred pages) and ${PRO_FAIR_USE_CHARS_PER_MONTH.toLocaleString()} a month, far more than a reader normally gets through.`

function tierBullets(tier: TierConfig): string[] {
  const { limits, features } = tier
  const bullets: string[] = []

  bullets.push(
    limits.textsPerMonth === null
      ? "Unlimited texts per month"
      : `${limits.textsPerMonth} texts per month`,
  )
  if (limits.textsPerDay !== null)
    bullets.push(`${limits.textsPerDay} submissions per day`)
  if (limits.charsPerSubmission !== null)
    bullets.push(`Up to ${limits.charsPerSubmission.toLocaleString()} characters per submission`)
  bullets.push(
    limits.freeReadingPagesPerBook === null
      ? "Read full books, no page limit"
      : `Read the first ${limits.freeReadingPagesPerBook} pages of any book free`,
  )
  if (limits.savedTranslations === null)
    bullets.push("Unlimited saved translations")
  else if (limits.savedTranslations > 0)
    bullets.push(`${limits.savedTranslations} saved translations`)

  if (features.articleMode)        bullets.push("Article mode")
  if (features.readMode)           bullets.push("Read mode")
  if (features.voiceInput)         bullets.push("Voice input")
  if (features.writeIt)            bullets.push("Write it practice")
  if (features.exportTranslations) bullets.push("Export translations")
  if (features.apiAccess)          bullets.push("API access")
  if (features.prioritySupport)    bullets.push("Priority support")
  if (features.dedicatedSupport)   bullets.push("Dedicated support")

  return bullets
}

function buttonLabel(
  id: TierId,
  sub: SubSnapshot | null,
  uiInterval: DbBillingInterval,
  isProcessing: boolean,
): string {
  if (isProcessing) return "Processing…"
  const plan = pricingUiPlanId(sub)
  if (!sub || plan === "free") {
    if (id === "free") return "Current plan"
    return `Subscribe to ${getTier(id).name}`
  }
  if (id === plan) {
    if (isCurrentPlanCard(sub, id, uiInterval)) {
      return sub.cancelAtPeriodEnd ? "Reactivate" : "Manage subscription"
    }
    return uiInterval === "annual" ? "Switch to annual billing" : "Switch to monthly billing"
  }
  if (TIER_RANK[id] > TIER_RANK[plan]) return `Upgrade to ${getTier(id).name}`
  if (id === "free") return "Cancel subscription"
  return `Downgrade to ${getTier(id).name}`
}

function buttonVariant(
  id: TierId,
  sub: SubSnapshot | null,
  uiInterval: DbBillingInterval,
): "default" | "outline" | "secondary" | "destructive" {
  if (!sub) return "outline"
  const plan = pricingUiPlanId(sub)
  if (id === plan && isCurrentPlanCard(sub, id, uiInterval)) {
    return sub.cancelAtPeriodEnd ? "default" : "outline"
  }
  if (id === "free") return "destructive"
  if (getTier(id).highlighted) return "default"
  return "secondary"
}

function isButtonDisabled(id: TierId, sub: SubSnapshot | null, anyProcessing: boolean): boolean {
  if (anyProcessing) return true
  if (id !== "free") return false
  if (!sub) return true
  if (subscriptionRowShowsAsFreePlan(subRowLike(sub))) return true
  return !sub.hasStripeSubscription
}

// ─── Sub-components ───────────────────────────────────────────────────────────

type SuccessBannerState =
  | { kind: "checkout" }
  | { kind: "upgrade"; tierName: string }
  | { kind: "generic" }

function PlanSuccessBanner({ state, onDismiss }: { state: SuccessBannerState; onDismiss: () => void }) {
  const copy =
    state.kind === "checkout"
      ? {
          title: "Subscription activated!",
          body: "Your plan is now active. It may take a moment for all features to unlock.",
        }
      : state.kind === "upgrade"
        ? {
            title: "Plan updated",
            body: `You're now on ${state.tierName}. Stripe charged your saved card (prorated)—no separate checkout. Receipts and payment method: Billing in Settings.`,
          }
        : {
            title: "Changes saved",
            body: "Your subscription was updated.",
          }

  return (
    <div className="flex items-start gap-3 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 mb-8 text-sm font-sans">
      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="font-medium text-green-800 dark:text-green-300">{copy.title}</p>
        <p className="text-green-700/80 dark:text-green-400/80 mt-0.5">{copy.body}</p>
      </div>
      <button
        onClick={onDismiss}
        className="text-green-600 dark:text-green-400 hover:opacity-70 transition-opacity shrink-0 text-lg leading-none"
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  )
}

function ErrorBanner({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 mb-8 text-sm font-sans">
      <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
      <p className="flex-1 text-destructive">{message}</p>
      <button
        onClick={onDismiss}
        className="text-destructive hover:opacity-70 transition-opacity shrink-0 text-lg leading-none"
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  )
}

function CurrentPlanSummary({
  sub,
  onReactivate,
  billingPortalLoading,
  onManageBilling,
}: {
  sub: SubSnapshot
  onReactivate?: () => void
  /** True while the Stripe Billing Portal session is being created */
  billingPortalLoading?: boolean
  onManageBilling?: () => void | Promise<void>
}) {
  const tier = getTier(sub.planId)
  // "Now" is fixed when the card mounts, so the countdown is known on the first paint.
  const [mountedAt] = useState(() => Date.now())
  const trialDaysLeft = sub.trialEnd
    ? Math.max(0, Math.ceil((new Date(sub.trialEnd).getTime() - mountedAt) / 86_400_000))
    : null
  return (
    <div className="rounded-lg border border-border/60 bg-card/60 px-5 py-4 mb-7 font-sans text-sm flex flex-wrap gap-x-8 gap-y-2 items-center">
      <div className="flex items-center gap-2 text-foreground font-medium">
        {TIER_ICONS[sub.planId]}
        <span>
          Current plan:
          <strong className="ml-2 text-primary font-bold">{tier.name}</strong>
        </span>
      </div>

      {sub.status === "trialing" && sub.trialEnd && trialDaysLeft !== null && (
        <span className="text-primary font-medium">
          Trial ends {formatDate(sub.trialEnd)}
          {trialDaysLeft <= 3
            ? ` (${trialDaysLeft} day${trialDaysLeft !== 1 ? "s" : ""} left!)`
            : ` (${trialDaysLeft} days left)`}
        </span>
      )}

      {sub.status !== "trialing" && sub.currentPeriodEnd && !sub.cancelAtPeriodEnd && (
        <span className="text-muted-foreground">
          Renews {formatDate(sub.currentPeriodEnd)}
        </span>
      )}
{/* 
      {sub.cancelAtPeriodEnd && sub.currentPeriodEnd && (
        <span className="text-amber-600 dark:text-amber-400 font-medium">
          Access until {formatDate(sub.currentPeriodEnd)} · then reverts to Free
        </span>
      )} */}

      <div className="flex items-center gap-4 ml-auto">
        {sub.cancelAtPeriodEnd && onReactivate && (
          <button
            onClick={onReactivate}
            className="flex items-center gap-1 text-primary hover:text-primary font-medium transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reactivate
          </button>
        )}
        {sub.hasStripeSubscription && (
          <button
            type="button"
            disabled={billingPortalLoading}
            onClick={() => void onManageBilling?.()}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-60 disabled:pointer-events-none"
          >
            {billingPortalLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
            ) : (
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            )}
            {billingPortalLoading ? "Opening billing…" : "Manage billing"}
          </button>
        )}
      </div>
    </div>
  )
}

function BillingToggle({
  interval,
  onChange,
}: {
  interval: DbBillingInterval
  onChange: (v: DbBillingInterval) => void
}) {
  const pro = getTier("pro")
  const annualSavingsPercent = pro.pricing.annual.savingsPercent

  return (
    <div className="mb-10 flex justify-center font-sans text-sm">
      <div className="inline-flex items-center rounded-[20px] border border-[#e2d7c7] bg-[#efe8dd]/95 p-1.5 shadow-[0_8px_20px_rgba(76,56,39,0.08)] dark:border-border/70 dark:bg-[#2a2926]">
          <button
            type="button"
            onClick={() => onChange("monthly")}
            aria-pressed={interval === "monthly"}
            className={cn(
              "rounded-[16px] px-6 py-2.5 font-semibold transition-colors",
              interval === "monthly"
                ? "bg-primary text-primary-foreground shadow-[0_6px_14px_rgba(44,90,140,0.28)]"
                : "text-plan-ink-dim hover:text-plan-ink-dim-hover",
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => onChange("annual")}
            aria-pressed={interval === "annual"}
            className={cn(
              "inline-flex items-center gap-2 rounded-[16px] px-6 py-2.5 font-semibold transition-colors",
              interval === "annual"
                ? "bg-primary text-primary-foreground shadow-[0_6px_14px_rgba(44,90,140,0.28)]"
                : "text-plan-ink-dim hover:text-plan-ink-dim-hover",
            )}
          >
            <span>Annual</span>
            {annualSavingsPercent > 0 && (
              <span className="pointer-events-none rounded-full bg-[#f2c66d] px-2 py-0.5 text-xs font-semibold leading-none text-[#5d3a20] whitespace-nowrap">
                Save {annualSavingsPercent}%
              </span>
            )}
          </button>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

interface PendingAction {
  type: "cancel" | "downgrade"
  targetId: TierId
  targetPriceId: string | null
}

export default function UpgradePage() {
  const { user, openAuthModal } = useAuth()
  const [theme, setTheme] = useState<ReadingTheme>(() => getStoredReadingTheme())
  const [interval, setInterval] = useState<DbBillingInterval>("monthly")
  const [sub, setSub] = useState<SubSnapshot | null>(null)
  const [subLoading, setSubLoading] = useState(true)
  const [processingTier, setProcessingTier] = useState<TierId | null>(null)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)
  // Both seeded from the return-from-checkout URL state at mount, not from a later
  // effect — didReturnFromCheckout() is a pure read of window.location and safe to
  // call as a lazy initializer, so there's no reason to bounce it through an effect.
  const [successBanner, setSuccessBanner] = useState<SuccessBannerState | null>(() =>
    didReturnFromCheckout() ? { kind: "checkout" } : null,
  )
  const [confirmingActivation, setConfirmingActivation] = useState(() => didReturnFromCheckout())
  // Downgrade / cancel confirmation dialog state
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null)
  const [dialogLoading, setDialogLoading] = useState(false)
  const [billingPortalLoading, setBillingPortalLoading] = useState(false)

  // ── Theme ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    setStoredReadingTheme(theme)
  }, [theme])

  // Mobile overflow unlock
  useEffect(() => {
    document.documentElement.classList.add("mobile-scroll-upgrade")
    return () => document.documentElement.classList.remove("mobile-scroll-upgrade")
  }, [])

  // ── Load subscription ──────────────────────────────────────────────────────
  const loadSub = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setSubLoading(false)
      return
    }
    const snap = await fetchSubSnapshot(user.id)

    setSub(snap)
    setSubLoading(false)
    if (snap?.billingInterval) setInterval(snap.billingInterval)

    // Stripe confirm is slow (auth refresh + edge function). Do not block the pricing grid.
    // Only resync when the row says free but still has a Stripe sub (webhook lag / drift).
    // Checkout return with ?session_id= is handled by the dedicated effect below.
    const checkoutReturn = getReturnedCheckoutSessionId()
    const needsStripeResync =
      !checkoutReturn &&
      snap &&
      snap.planId === "free" &&
      snap.hasStripeSubscription

    if (!needsStripeResync) return

    try {
      const confirmed = await confirmCheckoutSession()
      setSub({
        planId: confirmed.planId as TierId,
        status: confirmed.status,
        billingInterval: (confirmed.billingInterval as DbBillingInterval) ?? null,
        currentPeriodEnd: confirmed.currentPeriodEnd,
        cancelAtPeriodEnd: false,
        hasStripeSubscription: confirmed.hasStripeSubscription,
        trialEnd: confirmed.trialEnd,
      })
      if (confirmed.billingInterval === "monthly" || confirmed.billingInterval === "annual") {
        setInterval(confirmed.billingInterval)
      }
    } catch {
      /* keep DB snapshot */
    }
  }, [])

  useEffect(() => { loadSub() }, [loadSub])

  // ── Handle Stripe redirect-back ────────────────────────────────────────────
  useEffect(() => {
    if (!didReturnFromCheckout()) return

    // Poll until the webhook has updated the DB, then refresh global subscription state.
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) {
        setConfirmingActivation(false)
        return
      }

      try {
        const sessionId = getReturnedCheckoutSessionId()
        try {
          const confirmed = await confirmCheckoutSession(sessionId ?? undefined)
          setSub((prev) => ({
            planId: confirmed.planId as TierId,
            status: confirmed.status,
            billingInterval: (confirmed.billingInterval as DbBillingInterval) ?? prev?.billingInterval ?? null,
            currentPeriodEnd: confirmed.currentPeriodEnd,
            cancelAtPeriodEnd: prev?.cancelAtPeriodEnd ?? false,
            hasStripeSubscription: confirmed.hasStripeSubscription,
            trialEnd: confirmed.trialEnd,
          }))
          if (confirmed.billingInterval === "monthly" || confirmed.billingInterval === "annual") {
            setInterval(confirmed.billingInterval)
          }
        } catch (e) {
          if (isIdentityRequiredCheckoutError(e)) {
            openAuthModal()
          } else {
            const msg =
              e instanceof CheckoutError || (e instanceof Error && e.name === "CheckoutError")
                ? (e as Error).message
                : e instanceof Error
                  ? e.message
                  : "Could not confirm your subscription yet."
            setCheckoutError(msg)
            recordClientError({ kind: "shown", title: "Checkout", message: msg, detail: String(e) })
          }
        }

        const updated = await pollForSyncedPaidPlan(user.id)
        if (updated) {
          setSub(updated)
          if (updated.billingInterval) setInterval(updated.billingInterval)
        } else {
          await loadSub()
        }
        await invokeSubscriptionRecheck()
        clearCheckoutParam()
      } finally {
        setConfirmingActivation(false)
      }
    })
  }, [loadSub, openAuthModal])

  // ── Reactivation ───────────────────────────────────────────────────────────
  const handleReactivate = useCallback(async () => {
    setCheckoutError(null)
    if (needsAuthBeforeBilling(user)) {
      openAuthModal()
      return
    }
    setProcessingTier(sub?.planId ?? null)
    try {
      const result = await reactivateSubscription()
      setSub((prev) => prev ? {
        ...prev,
        cancelAtPeriodEnd: result.cancelAtPeriodEnd,
        status:            result.status,
        currentPeriodEnd:  result.currentPeriodEnd,
      } : prev)
      setSuccessBanner({ kind: "generic" })
    } catch (e) {
      if (e instanceof SubscriptionError && e.code === SUBSCRIPTION_IDENTITY_REQUIRED_CODE) {
        openAuthModal()
      } else {
        const msg = e instanceof SubscriptionError ? e.message : "Could not reactivate. Please try again."
        setCheckoutError(msg)
        recordClientError({ kind: "shown", title: "Checkout", message: msg, detail: String(e) })
      }
    } finally {
      setProcessingTier(null)
    }
  }, [sub, user, openAuthModal])

  // ── Dialog confirm ─────────────────────────────────────────────────────────
  const handleDialogConfirm = useCallback(async () => {
    if (!pendingAction) return
    if (needsAuthBeforeBilling(user)) {
      openAuthModal()
      setPendingAction(null)
      return
    }
    setDialogLoading(true)
    setCheckoutError(null)
    try {
      let result
      if (pendingAction.type === "cancel") {
        result = await cancelSubscription()
      } else {
        if (!pendingAction.targetPriceId) throw new SubscriptionError("No price ID for downgrade")
        result = await downgradeSubscription(pendingAction.targetPriceId)
      }
      // Update local state immediately (webhook will confirm shortly)
      setSub((prev) => prev ? {
        ...prev,
        planId:            result.planId,
        cancelAtPeriodEnd: result.cancelAtPeriodEnd,
        status:            result.status,
        currentPeriodEnd:  result.currentPeriodEnd,
      } : prev)
      setPendingAction(null)
      setSuccessBanner({ kind: "generic" })
    } catch (e) {
      if (e instanceof SubscriptionError && e.code === SUBSCRIPTION_IDENTITY_REQUIRED_CODE) {
        openAuthModal()
      } else {
        const msg = e instanceof SubscriptionError ? e.message : "Something went wrong. Please try again."
        setCheckoutError(msg)
        recordClientError({ kind: "shown", title: "Checkout", message: msg, detail: String(e) })
      }
      setPendingAction(null)
    } finally {
      setDialogLoading(false)
    }
  }, [pendingAction, user, openAuthModal])

  // ── Plan selection ─────────────────────────────────────────────────────────
  const handleSelectPlan = useCallback(
    async (tierId: TierId) => {
      setCheckoutError(null)

      const requireBillingIdentity = (): boolean => {
        if (needsAuthBeforeBilling(user)) {
          openAuthModal()
          return false
        }
        return true
      }

      // Reactivation: same plan + same price (interval) while cancelAtPeriodEnd is true
      if (
        sub &&
        pricingUiPlanId(sub) === tierId &&
        sub.cancelAtPeriodEnd &&
        isCurrentPlanCard(sub, tierId, interval)
      ) {
        if (!requireBillingIdentity()) return
        handleReactivate()
        return
      }

      // Manage: same plan & same Stripe price, no pending cancellation → billing portal
      if (
        sub &&
        pricingUiPlanId(sub) === tierId &&
        sub.hasStripeSubscription &&
        isCurrentPlanCard(sub, tierId, interval) &&
        !sub.cancelAtPeriodEnd
      ) {
        if (!requireBillingIdentity()) return
        setProcessingTier(tierId)
        try {
          await openBillingPortal(window.location.href)
          // Success: browser navigates to Stripe — do not clear processingTier here
        } catch (e) {
          if (isIdentityRequiredCheckoutError(e)) openAuthModal()
          else setCheckoutError(e instanceof CheckoutError ? e.message : "Could not open billing portal")
          setProcessingTier(null)
        }
        return
      }

      const tier = getTier(tierId)
      const priceId =
        interval === "annual"
          ? tier.pricing.annual.stripePriceId
          : tier.pricing.monthly.stripePriceId

      const currentRank = sub ? TIER_RANK[pricingUiPlanId(sub)] : 0
      const targetRank  = TIER_RANK[tierId]

      // Cancellation: downgrade to free (only when UI treats them as on a paid plan)
      if (
        tierId === "free" &&
        sub?.hasStripeSubscription &&
        pricingUiPlanId(sub) !== "free"
      ) {
        if (!requireBillingIdentity()) return
        setPendingAction({ type: "cancel", targetId: "free", targetPriceId: null })
        return
      }

      // Downgrade: lower paid tier
      if (
        sub?.hasStripeSubscription &&
        pricingUiPlanId(sub) !== "free" &&
        targetRank < currentRank
      ) {
        if (!requireBillingIdentity()) return
        setPendingAction({ type: "downgrade", targetId: tierId, targetPriceId: priceId })
        return
      }

      // Higher tier or same-tier interval switch: update Stripe subscription in place.
      // (create-checkout-session + existing sub only opens the generic Billing Portal — no upgrade.)
      if (
        sub?.hasStripeSubscription &&
        pricingUiPlanId(sub) !== "free" &&
        priceId &&
        (targetRank > currentRank ||
          (tierId === pricingUiPlanId(sub) && !isCurrentPlanCard(sub, tierId, interval)))
      ) {
        if (!requireBillingIdentity()) return
        setProcessingTier(tierId)
        try {
          const result = await upgradeSubscription(priceId)
          setSub((prev) =>
            prev
              ? {
                  ...prev,
                  planId: result.planId,
                  billingInterval: result.billingInterval ?? prev.billingInterval,
                  cancelAtPeriodEnd: result.cancelAtPeriodEnd,
                  status: result.status,
                  currentPeriodEnd: result.currentPeriodEnd,
                }
              : prev,
          )
          setSuccessBanner({
            kind: "upgrade",
            tierName: getTier(result.planId).name,
          })
          await invokeSubscriptionRecheck()
        } catch (e) {
          if (e instanceof SubscriptionError && e.code === SUBSCRIPTION_IDENTITY_REQUIRED_CODE) {
            openAuthModal()
          } else {
            const msg =
              e instanceof SubscriptionError ? e.message : "Could not change plan. Please try again."
            setCheckoutError(msg)
            recordClientError({ kind: "shown", title: "Checkout", message: msg, detail: String(e) })
          }
        } finally {
          setProcessingTier(null)
        }
        return
      }

      // New subscriber (no active Stripe sub) → Stripe Checkout
      if (!requireBillingIdentity()) return
      setProcessingTier(tierId)
      try {
        await startCheckout({
          stripePriceId: priceId ?? "",
          successUrl: `${window.location.origin}/upgrade?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
          cancelUrl:  window.location.href,
        })
      } catch (e) {
        if (isIdentityRequiredCheckoutError(e)) {
          openAuthModal()
        } else {
          const msg = e instanceof CheckoutError ? e.message : "Something went wrong. Please try again."
          setCheckoutError(msg)
          recordClientError({ kind: "shown", title: "Checkout", message: msg, detail: String(e) })
        }
        setProcessingTier(null)
      }
    },
    [interval, sub, handleReactivate, user, openAuthModal],
  )

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-app bg-background relative">
      <div className="shrink-0 relative z-[1]">
        <MainHeader theme={theme} onThemeChange={setTheme} variant="stacked" />
      </div>

      <main className="relative z-[1] px-4 md:px-6">
        <div className="max-w-4xl mx-auto">

          <BackToHomeLink className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 ease-in-out mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </BackToHomeLink>

          {/* Success banner */}
          {successBanner && (
            <PlanSuccessBanner
              state={successBanner}
              onDismiss={() => setSuccessBanner(null)}
            />
          )}

          {/* Error banner */}
          {checkoutError && (
            <ErrorBanner message={checkoutError} onDismiss={() => setCheckoutError(null)} />
          )}

          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="font-display text-display-2xl font-medium text-foreground">
              Choose your plan
            </h1>
            <p className="mt-3 text-ui-base text-[#6b615a] font-sans dark:text-muted-foreground">
              {(() => {
                const days = getTier("pro").trialDays
                return days > 0
                  ? `First-time subscribers get a ${days}-day free trial. Cancel anytime.`
                  : "Flexible plans with no long-term commitment. Cancel anytime."
              })()}
            </p>
            {confirmingActivation && (
              <p className="mt-2 flex items-center justify-center gap-2 text-sm text-muted-foreground font-sans">
                <Loader2 className="h-4 w-4 animate-spin" />
                Confirming your subscription…
              </p>
            )}
          </div>

          {/* Current plan summary bar */}
          {!subLoading && sub && pricingUiPlanId(sub) !== "free" && (
            <CurrentPlanSummary
              sub={sub}
              onReactivate={handleReactivate}
              billingPortalLoading={billingPortalLoading}
              onManageBilling={async () => {
                setCheckoutError(null)
                if (needsAuthBeforeBilling(user)) {
                  openAuthModal()
                  return
                }
                setBillingPortalLoading(true)
                try {
                  await openBillingPortal(window.location.href)
                } catch (e) {
                  if (isIdentityRequiredCheckoutError(e)) openAuthModal()
                  else {
                    setCheckoutError(
                      e instanceof CheckoutError ? e.message : "Could not open billing portal",
                    )
                  }
                  setBillingPortalLoading(false)
                }
              }}
            />
          )}

          {/* Billing interval toggle */}
          <BillingToggle interval={interval} onChange={setInterval} />

          {/*
            Plan grid: pricing/features are static (tiers.ts), so render immediately rather
            than blocking on subLoading. Every helper below (buttonLabel, isCurrentPlanCard,
            etc.) already treats sub === null as "no active subscription" — the same shape
            they use for guests — so the only visible effect of not waiting is that a
            paying user's card briefly shows the generic "Subscribe" state until their real
            subscription loads a beat later, instead of a blocking spinner up front.
          */}
          <div className="flex flex-col gap-6 md:flex-row md:items-stretch">
              {DISPLAY_TIER_IDS.map((id) => {
                const tier        = getTier(id)
                const isCurrent   = isCurrentPlanCard(sub, id, interval)
                const isProcessing = processingTier === id
                const anyProcessing = processingTier !== null
                const freeIncludeRows = id === "free" ? getFreeTierIncludeRows() : null
                const bullets =
                  id === "free"
                    ? null
                    : id === "pro"
                      ? PRO_TIER_PLUS
                      : tierBullets(tier)

                const pricing = interval === "annual" ? tier.pricing.annual : tier.pricing.monthly
                const nonProPrice = id !== "pro" ? formatPrice(pricing.amountCents) : null

                const bv = buttonVariant(id, sub, interval)
                const isPro = id === "pro"
                const isFree = id === "free"

                return (
                  <Card
                    key={id}
                    className={[
                      "relative flex min-h-0 w-full min-w-0 flex-1 flex-col rounded-[18px] text-card-foreground",
                      isPro ? "overflow-visible" : "overflow-hidden",
                      "transition-[transform,box-shadow] duration-200 ease-out",
                      isPro
                        ? [
                            "z-[1] border-2 border-[#d49889] bg-[#f7f1e6]",
                            "shadow-[0_12px_24px_rgba(201,122,90,0.22)]",
                            "hover:-translate-y-[1px] hover:shadow-[0_14px_28px_rgba(201,122,90,0.26)]",
                            "dark:border-[#c97a5a]/55 dark:bg-card",
                          ].join(" ")
                        : [
                            "border border-[#e6dccc] bg-[#f7f1e6]",
                            "shadow-[0_6px_14px_rgba(76,56,39,0.08)]",
                            "hover:-translate-y-[1px] hover:shadow-[0_10px_20px_rgba(76,56,39,0.12)]",
                            "dark:border-border/80 dark:bg-card",
                          ].join(" "),
                    ].join(" ")}
                  >
                    {isPro ? (
                      <div
                        className="pointer-events-none absolute left-1/2 top-0 z-[2] -translate-x-1/2 -translate-y-1/2"
                        aria-hidden
                      >
                        <span
                          className={
                            "inline-flex items-center rounded-full border border-plan-accent " +
                            "bg-plan-accent px-5 py-1.5 text-xs font-extrabold font-sans uppercase " +
                            "tracking-[0.16em] text-[#fff2ec] shadow-[0_4px_10px_rgba(201,122,90,0.28)] " +
                            "dark:border-[rgba(234,224,213,0.28)] dark:text-primary-foreground"
                          }
                        >
                          Most popular
                        </span>
                      </div>
                    ) : null}

                    <CardHeader
                      className={cn(
                        "px-9 pb-4",
                        isPro ? "pt-9" : "pt-8",
                      )}
                    >
                      {/*
                        Reserve right padding only on the title row — "Most popular" floats top-right.
                        Applying it to the whole header was narrowing the price / annual blurb.
                      */}
                      <div
                        className={cn(
                          "mb-3 flex items-end gap-3 flex-wrap",
                          isFree ? "text-muted-foreground" : "text-foreground",
                        )}
                      >
                        <span
                          className={
                            "min-w-0 font-display leading-none tracking-[-0.03em] " +
                            (isPro
                              ? "text-display-2xl font-medium text-plan-accent dark:text-foreground"
                              : "text-display-2xl font-medium text-foreground")
                          }
                        >
                          {isPro ? "Pro" : tier.name}
                        </span>
                      </div>

                      {/* Price */}
                      {id === "pro" ? (
                        <>
                          <CardTitle className="flex items-baseline gap-1">
                            <span className="text-display-3xl font-black font-sans text-plan-ink">
                              {formatPrice(
                                interval === "annual"
                                  ? tier.pricing.annual.amountCents
                                  : tier.pricing.monthly.amountCents,
                              )}
                            </span>
                            <span className="text-lg font-semibold text-plan-ink-soft md:text-xl">
                              {interval === "annual" ? "/year" : "/month"}
                            </span>
                          </CardTitle>
                          {tier.trialDays > 0 && interval === "monthly" ? (
                            <p className="mt-2 text-base font-medium text-plan-accent md:text-ui-lg">
                              {tier.trialDays}-day free trial included
                            </p>
                          ) : (
                            <p className="mt-2 text-ui-sm text-muted-foreground font-sans md:whitespace-nowrap">
                              {formatAnnualMonthlyEquivalent("pro")}/mo · billed annually — two months free
                              {tier.pricing.annual.savingsPercent > 0 && (
                                <span className="ml-1.5 text-primary font-medium">
                                  {" "}
                                  (Save {tier.pricing.annual.savingsPercent}%)
                                </span>
                              )}
                            </p>
                          )}
                        </>
                      ) : (
                        <>
                          <CardTitle className="flex items-baseline gap-1">
                            <span className="text-display-3xl font-black font-sans text-plan-ink">
                              {nonProPrice}
                            </span>
                            <span className="text-lg font-semibold text-plan-ink-soft md:text-xl">
                              /forever
                            </span>
                          </CardTitle>

                          {interval === "annual" && pricing.amountCents > 0 && (
                            <p className="mt-2 text-ui-sm text-muted-foreground font-sans md:whitespace-nowrap">
                              {formatAnnualMonthlyEquivalent(id)}/mo · billed annually
                              {tier.pricing.annual.savingsPercent > 0 && (
                                <span className="ml-1.5 text-primary font-medium">
                                  {" "}
                                  Save {tier.pricing.annual.savingsPercent}%
                                </span>
                              )}
                            </p>
                          )}
                        </>
                      )}

                      {tier.tagline ? (
                        <CardDescription className="mt-3 text-ui-lg font-sans font-medium leading-snug text-[#5f5450] dark:text-muted-foreground">
                          {tier.tagline}
                        </CardDescription>
                      ) : null}
                    </CardHeader>

                    <CardContent className="flex min-h-0 flex-1 flex-col px-9 pt-1">
                      {id === "free" && (
                        <p className="text-xs font-semibold font-sans text-muted-foreground uppercase tracking-wide mb-3">
                          Includes
                        </p>
                      )}
                      {id === "pro" && (
                        <p className="text-xs font-semibold font-sans text-muted-foreground uppercase tracking-wide mb-3">
                          Everything in free, plus
                        </p>
                      )}
                      {/* Feature bullets — flex-1 so CTAs align across cards */}
                      <ul
                        className={cn(
                          "min-h-0 flex-1",
                          freeIncludeRows ? "space-y-3.5" : "space-y-2.5",
                        )}
                      >
                        {freeIncludeRows
                          ? freeIncludeRows.map((row) => (
                              <li key={row.feature} className="flex items-start gap-2.5 text-sm font-sans">
                                <span
                                  className={cn(
                                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                                    "text-plan-accent",
                                  )}
                                  aria-hidden
                                >
                                  <Check className="h-3 w-3 stroke-[3]" />
                                </span>
                                <div className="min-w-0 flex-1">
                                  <p className="text-foreground/90 leading-snug">{row.feature}</p>
                                  <p className="mt-0.5 text-ui-2xs leading-snug text-muted-foreground font-normal">
                                    {row.limitHint}
                                  </p>
                                </div>
                              </li>
                            ))
                          : (bullets ?? []).map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2.5 text-sm font-sans">
                                <span
                                  className={cn(
                                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                                    isPro
                                      ? "text-plan-accent"
                                      : "text-plan-accent",
                                  )}
                                  aria-hidden
                                >
                                  <Check className="h-3 w-3 stroke-[3]" />
                                </span>
                                <span className={isFree ? "text-foreground/85" : "text-foreground"}>
                                  {bullet}
                                </span>
                              </li>
                            ))}
                      </ul>

                      <div className="mt-auto flex flex-col gap-4 pt-4">
                        <Button
                          onClick={() => handleSelectPlan(id)}
                          disabled={isButtonDisabled(id, sub, anyProcessing)}
                          variant={bv}
                          className={["w-full font-sans", upgradeTierButtonClassName(id, bv)].join(" ")}
                        >
                          {isProcessing ? (
                            <span className="flex items-center gap-2">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              {buttonLabel(id, sub, interval, true)}
                            </span>
                          ) : (
                            buttonLabel(id, sub, interval, false)
                          )}
                        </Button>

                        {isCurrent && sub?.status === "trialing" && sub.trialEnd && (
                          <p className="text-center text-xs text-primary font-medium font-sans">
                            Trial ends {formatDate(sub.trialEnd)}
                          </p>
                        )}
                        {isCurrent && sub?.cancelAtPeriodEnd && sub.currentPeriodEnd && (
                          <p className="text-center text-xs text-amber-600 dark:text-amber-400 font-sans">
                            Access until {formatDate(sub.currentPeriodEnd)}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
          </div>

          {/* Footer note */}
          <p className="mt-10 text-center text-xs text-muted-foreground font-sans">
            Payments processed securely by Stripe. You can cancel or change plans at any time.
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground font-sans">{PRO_FAIR_USE_NOTE}</p>
        </div>

        <SiteFooter
          className="mt-6 font-sans"
          bleedPadClassName="-mx-4 md:-mx-6 px-4 md:px-6"
          contentMaxClassName="max-w-4xl mx-auto"
        />
      </main>

      {/* Downgrade / cancellation confirmation dialog */}
      {pendingAction && sub && (
        <PlanChangeDialog
          open={!!pendingAction}
          action={pendingAction.type}
          currentTier={getTier(sub.planId)}
          targetTier={getTier(pendingAction.targetId)}
          periodEnd={sub.currentPeriodEnd}
          loading={dialogLoading}
          onConfirm={handleDialogConfirm}
          onCancel={() => !dialogLoading && setPendingAction(null)}
        />
      )}
    </div>
  )
}
