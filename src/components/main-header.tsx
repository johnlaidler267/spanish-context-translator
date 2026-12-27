"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Sun, Moon, Settings2, Loader2, Menu } from "lucide-react"
import { useSubscriptionOptional } from "@/contexts/subscription-context"
import { useAuth } from "@/contexts/auth-context"
import { supabase } from "@/lib/supabase"
import { GUEST_PLAN_PILL, planPillFromRow, type LinkPlanPill } from "@/lib/subscription/plan-pill"
import type { SubscriptionRowLike } from "@/lib/subscription/subscription-display"
import { beginRouteTransition } from "@/lib/route-transition-shell"
import type { ReadingTheme } from "@/components/reading/theme-toggle"
import { LexaLensWordmark } from "@/components/lexa-lens-wordmark"
import { AuthCta } from "@/components/auth/auth-cta"
import { useMediaQuery } from "@/hooks/use-media-query"

const LANDING_SUB_ROW_CACHE = "lexa.landingSubRow.v1"

function readCachedSubscriptionRow(userId: string): SubscriptionRowLike | undefined {
  if (typeof window === "undefined") return undefined
  try {
    const raw = sessionStorage.getItem(`${LANDING_SUB_ROW_CACHE}:${userId}`)
    if (raw == null) return undefined
    if (raw === "__null__") return null
    return JSON.parse(raw) as SubscriptionRowLike
  } catch {
    return undefined
  }
}

function writeCachedSubscriptionRow(userId: string, row: SubscriptionRowLike) {
  if (typeof window === "undefined") return
  try {
    sessionStorage.setItem(
      `${LANDING_SUB_ROW_CACHE}:${userId}`,
      row == null ? "__null__" : JSON.stringify(row),
    )
  } catch {
    /* quota / private mode */
  }
}

interface MainHeaderProps {
  theme: ReadingTheme
  onThemeChange: (theme: ReadingTheme) => void
  showThemeToggle?: boolean
  /** Free plan pill + mobile strip — landing only */
  showPlanBanner?: boolean
  /** Mobile-only upgrade reminder on the homepage. */
  showMobilePlanBanner?: boolean
  /** When false, the LexaLens wordmark is omitted (e.g. shown in landing sidebar). Default true. */
  showBrandWordmark?: boolean
  /** Mobile: open landing sidebar (shown when `showBrandWordmark` is false). */
  onMenuClick?: () => void
  /**
   * Desktop landing: left inset in px so the fixed bar aligns with the main column past the sidebar.
   * Ignored below `md` and when 0.
   */
  contentInsetLeftPx?: number
  /**
   * `fixed` — default; overlays scroll (landing). `stacked` — in-flow height so scroll regions
   * below (e.g. /upgrade) never sit under the bar.
   */
  variant?: "fixed" | "stacked"
  /**
   * `stacked` only: background class for the header's solid backdrop.
   * Defaults to `bg-background`. Pass `bg-transparent` when the page behind
   * it already paints its own background up through the header's spot
   * (e.g. Discover, see `discover-shell-bg` in index.css) so the header
   * isn't a visually separate bar at all.
   */
  backdropClassName?: string
  /**
   * `stacked` only: `position: sticky` (pinned to the top of the nearest
   * scrolling ancestor) below the `md` breakpoint only — desktop stays a
   * plain in-flow block that scrolls away with the rest of the page. Use
   * this when the page below unlocks document-level scroll on mobile (see
   * `mobile-scroll-discover` in index.css) — without this the header just
   * scrolls away there too. Pair with a `backdropClassName` that's
   * translucent + blurred below `md` (the pinned header now overlaps
   * scrolled content) and transparent at `md` and up (nothing scrolls
   * under it there, so a backdrop would be a seam for nothing).
   * Default false: a plain in-flow header at every width.
   */
  stickyStacked?: boolean
  /** Receives an empty element left of the theme button, for the page below to fill. */
  slotRef?: (el: HTMLElement | null) => void
}

/** Owns the centered pill-chip shell so it can collapse to nothing — never a blank shell. */
function MobileChipWrapper({ children }: { children: ReactNode }) {
  return (
    // mobile-plan-chip-row: on short phones index.css lifts this into the top bar's row, between
    // the menu and theme buttons, to give the landing hero that height back.
    <div className="mobile-plan-chip-row pointer-events-auto md:hidden flex w-full justify-center px-2.5 pb-2 pt-0.5">
      <div className="plan-badge plan-badge--header plan-badge--mobile-chip">{children}</div>
    </div>
  )
}

function PlanBadgeLoading() {
  return (
    <span
      className="inline-flex items-center justify-center gap-2 min-h-[1.25em] min-w-[5.5rem]"
      aria-busy="true"
      aria-label="Loading plan"
    >
      <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground opacity-70" aria-hidden />
    </span>
  )
}

/**
 * `cachedSubscriptionRow` is `undefined` when nothing has ever been cached for this
 * user in this browser session (e.g. a fresh mobile login) -- distinct from a cached
 * `null`, which means we already confirmed there's no row (free plan). Collapsing
 * both to `null` before calling `planPillFromRow` would optimistically render "Free
 * · Upgrade" for a still-unknown plan, which then flashes and disappears once
 * the real (e.g. Pro) row loads. Only render optimistically when we actually have a
 * cached answer; otherwise treat the plan as not-yet-known.
 */
function optimisticPillFromCache(
  row: SubscriptionRowLike | undefined,
  isAnonymous: boolean,
): LinkPlanPill | null {
  if (row === undefined) return null
  return planPillFromRow(row, isAnonymous)
}

/** Landing plan pill — subscription copy from DB; context status invalidates when coarse status changes. */
function PlanBadgeContent({ guestMode = "signin" }: { guestMode?: "signin" | "upgrade" }) {
  const ctxStatus = useSubscriptionOptional()?.status ?? null
  const { user: sessionUser, isGuest, isLoading: authLoading, openAuthModal } = useAuth()
  // The anonymous guest session isn't an account — render it exactly like signed out.
  const user = isGuest ? null : sessionUser
  const navigate = useNavigate()
  const cachedSubscriptionRow = useMemo(
    () => (user?.id ? readCachedSubscriptionRow(user.id) : undefined),
    [user?.id],
  )
  const optimisticPill = user
    ? optimisticPillFromCache(cachedSubscriptionRow, user.is_anonymous === true)
    : null
  const [pill, setPill] = useState<LinkPlanPill | null>(optimisticPill)

  const goToUpgrade = () => {
    beginRouteTransition(560)
    navigate("/upgrade")
  }

  useEffect(() => {
    if (!user) {
      setPill(null)
      return
    }
    // Sync from cached row when identity changes; avoid per-render state writes.
    setPill(optimisticPillFromCache(cachedSubscriptionRow, user.is_anonymous === true))

    let cancelled = false

    void (async () => {
      const { data } = await supabase
        .from("user_subscriptions")
        .select("plan_id, status, trial_end")
        .eq("user_id", user.id)
        .is("archived_at", null)
        .maybeSingle<{ plan_id: string; status: string; trial_end: string | null }>()

      if (cancelled) return
      writeCachedSubscriptionRow(user.id, data ?? null)
      setPill(planPillFromRow(data ?? null, user.is_anonymous === true))
    })()

    return () => {
      cancelled = true
    }
  }, [user?.id, user?.is_anonymous, cachedSubscriptionRow, ctxStatus])

  if (authLoading) {
    if (guestMode === "upgrade") return null
    if (optimisticPill) {
      if (optimisticPill.to === "/upgrade") {
        return (
          <button
            type="button"
            className="contents cursor-pointer text-left border-0 bg-transparent p-0 [font:inherit] text-inherit"
            onClick={goToUpgrade}
          >
            <span className="plan-badge-lead">
              <span className="plan-badge-plan">{optimisticPill.primary}</span>
              {optimisticPill.secondary ? (
                <span className="plan-badge-dot" aria-hidden>
                  ·
                </span>
              ) : null}
            </span>
            {optimisticPill.secondary ? (
              <span className="plan-badge-upgrade">{optimisticPill.secondary}</span>
            ) : null}
          </button>
        )
      }
      return (
        <Link to={optimisticPill.to} className="contents">
          <span className="plan-badge-lead">
            <span className="plan-badge-plan">{optimisticPill.primary}</span>
            {optimisticPill.secondary ? (
              <span className="plan-badge-dot" aria-hidden>
                ·
              </span>
            ) : null}
          </span>
          {optimisticPill.secondary ? (
            <span className="plan-badge-upgrade">{optimisticPill.secondary}</span>
          ) : null}
        </Link>
      )
    }
    return <PlanBadgeLoading />
  }

  if (!user) {
    const guest =
      guestMode === "upgrade"
        ? { mode: "link" as const, to: "/upgrade", primary: "Free", secondary: "Upgrade" }
        : GUEST_PLAN_PILL
    const inner = (
      <>
        <span className="plan-badge-lead">
          <span className="plan-badge-plan">{guest.primary}</span>
          {guest.secondary ? (
            <span className="plan-badge-dot" aria-hidden>
              ·
            </span>
          ) : null}
        </span>
        {guest.secondary ? <span className="plan-badge-upgrade">{guest.secondary}</span> : null}
      </>
    )
    if (guestMode === "upgrade") {
      return (
        <MobileChipWrapper>
          <button
            type="button"
            className="contents cursor-pointer text-left border-0 bg-transparent p-0 [font:inherit] text-inherit"
            onClick={goToUpgrade}
          >
            {inner}
          </button>
        </MobileChipWrapper>
      )
    }
    return (
      <button
        type="button"
        className="contents cursor-pointer text-left border-0 bg-transparent p-0 [font:inherit] text-inherit"
        onClick={() => openAuthModal()}
        aria-label="Sign in"
      >
        {inner}
      </button>
    )
  }

  if (pill === null) {
    return guestMode === "upgrade" ? null : <PlanBadgeLoading />
  }

  if (guestMode === "upgrade" && pill.to !== "/upgrade") {
    return null
  }

  const inner = (
    <>
      <span className="plan-badge-lead">
        <span className="plan-badge-plan">{pill.primary}</span>
        {pill.secondary ? (
          <span className="plan-badge-dot" aria-hidden>
            ·
          </span>
        ) : null}
      </span>
      {pill.secondary ? <span className="plan-badge-upgrade">{pill.secondary}</span> : null}
    </>
  )

  const content =
    pill.to === "/upgrade" ? (
      <button
        type="button"
        className="contents cursor-pointer text-left border-0 bg-transparent p-0 [font:inherit] text-inherit"
        onClick={goToUpgrade}
      >
        {inner}
      </button>
    ) : (
      <Link to={pill.to} className="contents">
        {inner}
      </Link>
    )

  return guestMode === "upgrade" ? <MobileChipWrapper>{content}</MobileChipWrapper> : content
}

export function MainHeader({
  theme,
  onThemeChange,
  showThemeToggle = true,
  showPlanBanner = false,
  showMobilePlanBanner = false,
  showBrandWordmark = true,
  onMenuClick,
  contentInsetLeftPx = 0,
  variant = "fixed",
  backdropClassName = "bg-background",
  stickyStacked = false,
  slotRef,
}: MainHeaderProps) {
  const stacked = variant === "stacked"
  const isMdUp = useMediaQuery("(min-width: 768px)")
  const location = useLocation()
  // Gated on !authLoading so a returning user with a stored session never sees
  // "Sign up" flash in the header before their session finishes restoring.
  const { isGuest, isLoading: authLoading } = useAuth()
  const showAuthCta = !authLoading && isGuest
  // Signed out, this pitched an upgrade to someone who has no account to upgrade —
  // directly under the header's own Sign in / Sign up. The CTA is the guest's next
  // step; the plan banner only makes sense once there's a plan to move off.
  const showHomeMobilePlanBanner =
    showMobilePlanBanner && !isMdUp && location.pathname === "/" && !isGuest
  const showSettingsShortcut = showBrandWordmark && location.pathname !== "/settings"
  const fixedInset =
    !stacked && isMdUp && contentInsetLeftPx > 0
      ? { left: contentInsetLeftPx, right: 0, width: "auto" as const }
      : undefined
  const headerRef = useRef<HTMLElement | null>(null)

  // `stickyStacked` headers (mobile Discover) pin via `position: sticky` against
  // the document's real scroll container -- see the `mobile-scroll-discover`
  // comment in index.css. iOS Safari/WebKit has a known class of bugs where a
  // sticky element's on-screen offset goes stale ("frozen") after something
  // perturbs layout without a normal scroll/resize event, and a Radix Dialog
  // closing is exactly that: react-remove-scroll's scroll lock toggles
  // `body[data-scroll-locked]` off (see react-remove-scroll-bar), which can
  // leave WebKit's cached sticky position pointing at wherever the header sat
  // while locked instead of re-pinning to the top. Toggling `position` on the
  // header forces WebKit to recompute it. This is a defensive nudge, not a
  // reproduced-and-verified fix -- see the commit message.
  useEffect(() => {
    if (!stickyStacked || typeof document === "undefined") return

    let wasLocked = document.body.hasAttribute("data-scroll-locked")

    const nudgeStickyReflow = () => {
      const el = headerRef.current
      if (!el) return
      el.style.position = "static"
      void el.offsetHeight // force a synchronous layout before restoring
      requestAnimationFrame(() => {
        el.style.position = ""
      })
    }

    const observer = new MutationObserver(() => {
      const isLocked = document.body.hasAttribute("data-scroll-locked")
      if (wasLocked && !isLocked) nudgeStickyReflow()
      wasLocked = isLocked
    })
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] })

    return () => observer.disconnect()
  }, [stickyStacked])

  return (
    <header
      ref={headerRef}
      className={
        stacked
          ? (stickyStacked ? "sticky md:relative" : "relative") + " top-0 z-40 w-full shrink-0 pointer-events-none"
          : "fixed top-0 left-0 right-0 z-40 pointer-events-none"
      }
      style={fixedInset}
    >
      {stacked ? (
        // In-flow header: on pages where only an inner container scrolls
        // underneath it, nothing ever moves behind this box, so a solid fill
        // (sized to its own content, not an extra fade-transition buffer)
        // reads as a normal compact header instead of a translucent overlay.
        // `backdropClassName="bg-transparent"` opts out of the fill entirely
        // for pages that paint their own background through this spot.
        <div className={`absolute inset-0 ${backdropClassName}`} />
      ) : (
        <div
          className={
            "absolute inset-x-0 top-0 bg-gradient-to-b from-background/90 via-background/50 to-transparent md:h-20 " +
            (showPlanBanner
              ? "max-md:min-h-[calc(7rem+env(safe-area-inset-top,0px))]"
              : "max-md:min-h-[calc(5rem+env(safe-area-inset-top,0px))]")
          }
        />
      )}
      <div className={showPlanBanner ? "relative flex flex-col" : "relative"}>
        <div className="flex items-center justify-between min-h-14 px-5 md:px-8 pt-[env(safe-area-inset-top,0px)]">
          <div className="pointer-events-auto flex min-w-0 shrink items-center gap-2">
            {!showBrandWordmark && onMenuClick ? (
              <button
                type="button"
                onClick={onMenuClick}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted/50 md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" aria-hidden />
              </button>
            ) : null}
            {showBrandWordmark ? (
              <Link to="/" className="min-w-0 shrink select-none" aria-label="Lexa Lens — home">
                <LexaLensWordmark />
              </Link>
            ) : null}
          </div>
          <div className="flex items-center gap-2 md:gap-3 pointer-events-auto shrink-0">
            {slotRef && <span ref={slotRef} className="main-header-slot contents" />}
            {showThemeToggle ? (
              <button
                onClick={() => onThemeChange(theme === "light" ? "dark" : "light")}
                className="theme-toggle-btn flex items-center justify-center w-9 h-9 max-md:w-11 max-md:h-11 rounded-full transition-colors duration-200 ease-in-out text-foreground hover:bg-muted/50"
                aria-label="Toggle theme"
              >
                {theme === "light"
                  ? <Moon className="moon-icon h-4 w-4 max-md:h-5 max-md:w-5" />
                  : <Sun className="sun-icon h-4 w-4 max-md:h-5 max-md:w-5" />}
              </button>
            ) : null}
            {showSettingsShortcut ? (
              <>
                <Link
                  to="/settings"
                  className="profile-btn flex items-center justify-center w-9 h-9 max-md:w-11 max-md:h-11 rounded-full transition-colors duration-200 ease-in-out text-foreground hover:bg-muted/50"
                  aria-label="Settings"
                >
                  <Settings2 className="h-4 w-4 max-md:h-5 max-md:w-5" />
                </Link>
                {showPlanBanner && (
                  <div className="plan-badge plan-badge--header !hidden md:!inline-flex">
                    <PlanBadgeContent />
                  </div>
                )}
              </>
            ) : null}
            {showAuthCta ? <AuthCta className="ml-0.5" /> : null}
          </div>
        </div>
        {showHomeMobilePlanBanner && <PlanBadgeContent guestMode="upgrade" />}
      </div>
    </header>
  )
}
