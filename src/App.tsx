"use client"

import { Suspense, useState, useCallback, useEffect, useLayoutEffect, useMemo, useRef } from "react"
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom"
import { lazyRoute } from "@/lib/lazy-route"

// Route-level code splitting: these pages are visited far less often than the
// core reading flow, so keep them out of the main bundle. lazyRoute (not React.lazy
// directly) recovers from a stale chunk reference after a deploy — see its docstring.
const SettingsPage = lazyRoute(() => import("@/pages/settings"))
const DiscoverPage = lazyRoute(() => import("@/pages/discover"))
const LibraryPage = lazyRoute(() => import("@/pages/library"))
const WordsPage = lazyRoute(() => import("@/pages/words"))
const WordsPracticePage = lazyRoute(() => import("@/pages/words-practice"))
const LearnPage = lazyRoute(() => import("@/pages/learn"))
const LearnConjugationPage = lazyRoute(() => import("@/pages/learn/conjugation"))
const LearnLessonsPage = lazyRoute(() => import("@/pages/learn/lessons"))
const LearnLessonPage = lazyRoute(() => import("@/pages/learn/lesson"))
const LearnWritePage = lazyRoute(() => import("@/pages/learn/write"))
const UpgradePage = lazyRoute(() => import("@/pages/upgrade"))
const TermsPage = lazyRoute(() => import("@/pages/terms"))
const PrivacyPage = lazyRoute(() => import("@/pages/privacy"))
const AdminPage = lazyRoute(() => import("@/pages/admin"))
import { LandingShellLayout } from "@/components/landing/landing-shell-layout"
import { LandingScreen } from "@/components/landing/landing-screen"
import { LOADING_OVERLAY_PROGRESS_MS, LoadingOverlay, type LoadingOverlayKind } from "@/components/loading-overlay"
import {
  ArticleContent,
  ReadMode,
  ReadingHeader,
  ChapterEnd,
  LookBackNote,
  PreviouslyNote,
  FirstReadTip,
  preloadReadingSurface,
} from "@/components/reading/reading-surface-lazy"
import { SubscriptionLapsedModal } from "@/components/subscription/subscription-lapsed-modal"
import { useSubscription } from "@/contexts/subscription-context"
import {
  buildSentencePages,
  clampPageLimitsForLlmBatching,
  computePageStartSentenceIndices,
  findPageIndexForSentenceIndex,
  mergeArticlePagesIfWholeTextFitsLimits,
  maybeSummarizePreviousPageOnLeave,
  mergeReconciledPagesToSentences,
  pageSourceText,
  READ_MODE_CHARS_PER_STEP_MOBILE,
  sendPageRecapBeaconOnLeave,
  prepareSourceText,
  splitSourceIntoSentences,
  subdivideReadStepsForDesktop,
  subdivideReadStepsForMobile,
  translatePageText,
  type PageSplitLimits,
  type ReconciledItem,
} from "@/lib/translate"
import { realFitBoxPx, reflowPagesForRealFit } from "@/lib/reading/reading-page-measure"
import {
  bookLayoutSignature,
  readBookLayout,
  writeBookLayout,
  type BookLayout,
  type BookLayoutBox,
} from "@/lib/storage/book-layout-cache"
import { TranslationCache } from "@/lib/translation-cache"
import { assertBatchAligned, BatchedPageTranslator } from "@/lib/translate/translation-batches"
import { loadBatchWithPrivateCache } from "@/lib/translate/private-translation-cache"
import { loadBatchWithSharedCache } from "@/lib/translate/shared-translation-cache"
import { cacheKeyForPastedText } from "@/lib/storage/translation-cache-storage"
import { CardOpenEffect, cardOpeningFrom, type CardOpening } from "@/components/reading/card-open-effect"
import type { ViewMode } from "@/components/reading/mode-toggle"
import type { ReadingTheme } from "@/components/reading/theme-toggle"
import { getStoredLandingDraft, setStoredLandingDraft } from "@/lib/storage/landing-draft-storage"
import { getStoredReadingTheme, setStoredReadingTheme } from "@/lib/storage/theme-storage"
import { isLandingArtReady, whenLandingArtReady } from "@/lib/landing-art-warmup"
import { findChapterEndings } from "@/lib/reading/chapters"
import { resumeLineFromSentences } from "@/lib/reading/resume-line"
import { getResumePage, saveResumePage } from "@/lib/storage/resume-page-storage"
import { getReadingProgressEntry, setReadingProgress } from "@/lib/storage/reading-progress-storage"
import {
  chooseLanguageLearningPreferences,
  syncLanguageLearningPreferencesWithAccount,
} from "@/lib/storage/language-learning-account"
import {
  getStoredLanguageLearningPreferences,
  LEARNING_LANGUAGE_LABEL,
  normalizeLanguageLearningPreferences,
  type LearningLanguage,
} from "@/lib/storage/language-learning-preferences"
import { OtherLanguageBookDialog } from "@/components/library/other-language-book-dialog"
import {
  ensureCloudReadingProgressPulled,
  pushReadingProgress,
} from "@/lib/storage/reading-progress-sync"
import { getCachedPageRecap, getRecapForSavedPosition } from "@/lib/storage/reading-recap-storage"
import { getEffectiveDisplayName } from "@/lib/storage/display-name-storage"
import { Button } from "@/components/ui/button"
import { AppErrorModal } from "@/components/app-error-modal"
import { RateLimitModal } from "@/components/subscription/rate-limit-modal"
import { friendlyTranslationError, isRateLimitApiMessage } from "@/lib/api-errors"
import { useAuth } from "@/contexts/auth-context"
import { useArticlePageSplitLimits } from "@/hooks/use-article-page-split-limits"
import { useLookBack } from "@/hooks/use-look-back"
import { useCharacterCards } from "@/hooks/use-character-cards"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useAccountHomeReady } from "@/hooks/use-account-home-ready"
import { GuestSignupModal } from "@/components/auth/guest-signup-modal"
import { recordLandingEvent } from "@/lib/landing-events"
import { hasReachedGuestLimit, incrementGuestUses } from "@/lib/subscription/guest-usage"
import { checkLimits } from "@/lib/subscription/enforce"
import {
  formatPlanLimitModal,
  broadcastUsageUpdated,
  fetchCurrentUsage,
  trackUsage,
  pageFairUseIncrements,
  PER_SUBMISSION_LIMIT_METRICS,
  type UsageCounters,
  type UsageLimits,
  UsageError,
} from "@/lib/subscription/usage"
import type { ContentItem } from "@/lib/discover/content-data"
import { getUserEpubText, isOtherLanguageBook, type LibraryEpub } from "@/lib/storage/epub-library"
import { fetchLibraryCatalog } from "@/lib/storage/library-catalog"
import { supabase } from "@/lib/supabase"
import { getTier } from "@/lib/subscription/tiers"

type AppState = "landing" | "loading" | "reading"

// In dev, skip usage blocking unless VITE_ENFORCE_USAGE_IN_DEV=true (test modals / limits locally).
const IS_LOCAL_DEV = import.meta.env.DEV
const ENFORCE_USAGE_LIMITS =
  !IS_LOCAL_DEV || import.meta.env.VITE_ENFORCE_USAGE_IN_DEV === "true"
const USAGE_PREFLIGHT_TTL_MS = 60_000
/**
 * Desktop: small trim on DOM-measured page limits. Measurement already reserves footer height;
 * avoid stacking a large shrink here or article pages sit well under the viewport.
 */
const DESKTOP_ARTICLE_PAGE_LIMIT_SCALE = 0.95

function effectivePageLimitsFor(measured: PageSplitLimits, isMobile: boolean): PageSplitLimits {
  const base = clampPageLimitsForLlmBatching(measured)
  if (isMobile) return base
  return {
    maxWords: Math.max(80, Math.floor(base.maxWords * DESKTOP_ARTICLE_PAGE_LIMIT_SCALE)),
    maxChars: Math.max(400, Math.floor(base.maxChars * DESKTOP_ARTICLE_PAGE_LIMIT_SCALE)),
  }
}

/** Books are for account holders, except those curated as open to guests. */
function needsSignInToRead(content: ContentItem, isGuest: boolean): boolean {
  return content.type === "book" && isGuest && !content.openToGuests
}

function isMobileReadingViewport(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches
}

/**
 * Reopening a book whose page layout is already saved on this device (see
 * book-layout-cache.ts) usually takes well under a frame's worth of real work, so it opens
 * without the loading overlay at all. The overlay only comes up if something on the way still
 * turns out slow (e.g. the once-a-session reading-progress sync on a bad connection), so a tap
 * never looks ignored either.
 */
const CACHED_OPEN_OVERLAY_DELAY_MS = 400
/** Opened from a landing card: the opening effect already answers the tap, usually with the first
 *  lines to read, so the overlay only steps in when the wait is long enough to need explaining. */
const CARD_OPEN_OVERLAY_DELAY_MS = 1500
/**
 * Discover catalog prefetch: how long a user must be sitting on the landing page before
 * warming the Discover cache in the background. Short enough that most people have it
 * ready by the time they navigate there; long enough to stay out of the way of the
 * landing page's own first paint / auth resolution.
 *
 * Was 2000ms, which on mobile was long enough that a user who tapped through to Discover
 * quickly (a common mobile pattern -- and mobile's slower network makes the fetch itself
 * take longer too) would arrive before this had even started, let alone finished: Discover's
 * own mount effect (see discover-catalog.ts) then ran the fetch itself, so its full
 * network round-trip was visible as the loading skeleton -- a "split second" flash on a
 * fast connection, longer on a slow mobile one. Desktop's faster, more consistent network
 * made the same cold-cache case easy to miss. Trimmed to start the warm-up sooner without
 * cutting into first paint (which resolves well under this on any device).
 */
const DISCOVER_PREFETCH_DELAY_MS = 500
/**
 * Library prefetch: same idea as the Discover prefetch above, for the personal EPUB library
 * (`user_epubs`) instead of the public catalog -- warm it while the user is sitting on the
 * landing page so /library paints from cache instead of blocking on its own fetch the moment
 * the route mounts. Slightly longer than Discover's delay since it's user-specific data (only
 * worth fetching once we know who's asking) and less likely to be the very next click.
 */
const LIBRARY_PREFETCH_DELAY_MS = 2500
/**
 * Article next-page prefetch: how long the user must sit on a page before the next one
 * starts translating in the background. Long enough that flipping through several pages
 * quickly doesn't fire a background call for every page skipped past; short enough that a
 * normal reading pace has the next page ready before Next is tapped.
 */
const ARTICLE_NEXT_PAGE_PREFETCH_DELAY_MS = 4000
/** Reading toolbar (back arrow + mode/theme/settings rail): idle time before it fades out. */
const TOOLBAR_IDLE_HIDE_MS = 3000

type UsagePreflightSnapshot = {
  counters: UsageCounters
  limits: UsageLimits
  fetchedAt: number
}

function RouteLoadingFallback() {
  return (
    // data-testid: the route spinner is what several first-paint fixes exist to keep off
    // screen, and `.animate-spin` alone can't tell it apart from the inline auth/cover
    // spinners the landing page legitimately shows.
    <main
      data-testid="route-loading"
      className="min-h-app bg-transparent flex items-center justify-center max-md:min-h-0 max-md:flex-1 max-md:overflow-hidden"
    >
      <div className="h-6 w-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
    </main>
  )
}

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const { status: subscriptionStatus, isLapsed, popupDismissed, dismissPopup, isLoading: subscriptionLoading, isVerified: subscriptionVerified } = useSubscription()
  const { user, isGuest, isLoading: authLoading, isSigningIn, openAuthModal } = useAuth()

  // The learning language follows the account across devices: apply it once auth has settled.
  useEffect(() => {
    if (authLoading) return
    syncLanguageLearningPreferencesWithAccount(user)
  }, [authLoading, user])
  // Holds the loading bar until the landing art warmed in main.jsx is decoded (capped there),
  // so the page doesn't paint and then have its artwork pop in a beat later.
  const [landingArtReady, setLandingArtReady] = useState(isLandingArtReady)
  useEffect(() => {
    if (landingArtReady) return
    void whenLandingArtReady().then(() => setLandingArtReady(true))
  }, [landingArtReady])
  // Shared by every free-plan gate below (char-limit-per-submission, free-preview page cap, …):
  // a signed-in user counts as "free" whenever they have no active paid status, including a
  // lapsed subscription — a guest (no `user` yet) isn't covered by this, since they're gated by
  // the separate localStorage guest-tries limit instead (see hasReachedGuestLimit above).
  const isEffectivelyFreeUser =
    user != null && (subscriptionStatus == null || subscriptionStatus === "free" || isLapsed)
  // Narrower than isEffectivelyFreeUser: the plan check actually came back free/lapsed, rather
  // than still loading, remembered from an earlier visit, or having failed (see
  // checkSubscriptionStatus). For actions that can't
  // be undone once taken on a wrong guess, like moving a reader's saved place back to the free
  // preview's last page; the page-turn gate itself still uses the cautious version above.
  const isConfirmedFreeUser =
    user != null && subscriptionVerified && (subscriptionStatus === "free" || isLapsed)

  const [appState, setAppState] = useState<AppState>("landing")
  /** This read opened with the landing page's opening effect, which brings the words in itself, so
   *  the reader skips its own entrance: the two would show the text twice, slightly apart. */
  const [openedFromCard, setOpenedFromCard] = useState(false)
  const accountHomeReady = useAccountHomeReady(user, appState === "landing" && location.pathname === "/")
  /** What the loading overlay says: "open" for a Discover open that ran long (nothing is being
   *  translated from scratch there), "translate" otherwise. Set wherever the overlay goes up. */
  const [loadingOverlayKind, setLoadingOverlayKind] = useState<LoadingOverlayKind>("translate")

  /** In-memory + sessionStorage: survives reading → home and page refresh (same tab). */
  const [landingDraft, setLandingDraft] = useState(() => getStoredLandingDraft())

  useEffect(() => {
    setStoredLandingDraft(typeof landingDraft === "string" ? landingDraft : "")
  }, [landingDraft])
  const [viewMode, setViewMode] = useState<ViewMode>("article")
  const [hoverTtsEnabled, setHoverTtsEnabled] = useState(false)
  /**
   * Reading toolbar (back arrow + mode/theme/settings rail): on mobile it fades out after
   * a short idle period so it doesn't sit over the text, and a tap on the reading surface
   * toggles it back on (or off again if already visible). On desktop it just stays visible
   * the whole time — no idle-hide, no tap-to-toggle — since there's no cramped-viewport
   * reason to tuck it away there. Taps that land on a word (its own translation popup) or
   * a page-turn arrow (`data-page-nav`) are excluded either way — see
   * `handleReadingSurfaceTap` below — so this never competes with those gestures.
   */
  const [toolbarVisible, setToolbarVisible] = useState(true)
  const toolbarHideTimerRef = useRef<number | null>(null)
  /** Same breakpoint as the rest of the reading UI (see `readLayoutMobile` below). */
  const isMobileToolbar = useMediaQuery("(max-width: 767px)")
  const [readingTheme, setReadingTheme] = useState<ReadingTheme>(() => getStoredReadingTheme())
  // Re-read on every navigation too: Settings saves the name to storage, not to this component.
  const displayName = useMemo(
    () => getEffectiveDisplayName(user),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pathname is the "re-read storage" signal
    [user, location.pathname],
  )
  const appTheme = readingTheme

  useEffect(() => {
    document.documentElement.classList.toggle("dark", appTheme === "dark")
    setStoredReadingTheme(appTheme)
  }, [appTheme])

  // If the user navigates away from "/" while in a reading session, exit reading mode.
  // Otherwise the router is intentionally restricted and it feels like navigation is broken.
  // Adjusted during render (not in an effect) so the other route never paints a frame
  // underneath a reading session that's about to close.
  if (appState === "reading" && location.pathname !== "/") {
    setAppState("landing")
  }

  /**
   * Set together with `pendingReadingTransitionRef` below: when a translation started from a
   * non-"/" screen (e.g. Discover) finishes, we navigate home and flip into "reading" -- but
   * `navigate()`'s location update and a same-tick `setAppState("reading")` don't reliably land
   * in the same React commit (the router's own state lives in an ancestor component). If
   * "reading" commits first, the guard effect above sees "reading" alongside the still-stale
   * (non-"/") pathname and immediately reverts it. Deferring the appState flip to this effect --
   * which only runs once `location.pathname` has actually become "/" -- sidesteps that race
   * instead of depending on commit ordering.
   */
  const pendingReadingTransitionRef = useRef(false)
  // A layout effect so the flip lands before the browser paints the route change: when reading
  // opens with no loading overlay on top (a saved-layout reopen, see openWithoutLoadingOverlay),
  // a plain effect let the landing page flash for a frame between the two.
  useLayoutEffect(() => {
    if (pendingReadingTransitionRef.current && location.pathname === "/") {
      pendingReadingTransitionRef.current = false
      setAppState("reading")
    }
  }, [location.pathname])

  /** Hide shell top-left letter art (main.jsx) during article / read — not on landing */
  useEffect(() => {
    document.documentElement.classList.toggle("lector-reading-session", appState === "reading")
    return () => document.documentElement.classList.remove("lector-reading-session")
  }, [appState])

  const clearToolbarHideTimer = useCallback(() => {
    if (toolbarHideTimerRef.current != null) {
      window.clearTimeout(toolbarHideTimerRef.current)
      toolbarHideTimerRef.current = null
    }
  }, [])

  /** Desktop: never auto-hide — see `isMobileToolbar` above. */
  const scheduleToolbarHide = useCallback(() => {
    clearToolbarHideTimer()
    if (!isMobileToolbar) return
    toolbarHideTimerRef.current = window.setTimeout(() => {
      toolbarHideTimerRef.current = null
      setToolbarVisible(false)
    }, TOOLBAR_IDLE_HIDE_MS)
  }, [clearToolbarHideTimer, isMobileToolbar])

  /** Show the toolbar again and restart the idle-hide countdown (mobile only — see above). */
  const revealToolbar = useCallback(() => {
    setToolbarVisible(true)
    scheduleToolbarHide()
  }, [scheduleToolbarHide])

  /**
   * Fresh reading session: start visible, and start the idle countdown right away. Also
   * reruns on a mobile↔desktop crossing mid-session (`scheduleToolbarHide`'s identity
   * changes with `isMobileToolbar`, which is in this effect's deps via that callback) —
   * landing on desktop re-forces the toolbar visible with no timer scheduled, since
   * `scheduleToolbarHide` no-ops there.
   */
  useEffect(() => {
    if (appState !== "reading") {
      clearToolbarHideTimer()
      return
    }
    setToolbarVisible(true)
    scheduleToolbarHide()
    return clearToolbarHideTimer
  }, [appState, clearToolbarHideTimer, scheduleToolbarHide])

  /**
   * Tap-to-toggle for the reading surface (article body / read-mode sentence) — mobile only;
   * on desktop the toolbar just stays visible, so a surface tap has nothing to do here. Skips
   * taps that are already spoken for: a word (`data-chunk`, plus its `data-popup`/
   * `data-details-box` UI) keeps opening its own translation popup, and a page-turn control
   * (`data-page-nav`, the Previous/Next buttons in both modes) keeps turning pages — neither
   * should also toggle the toolbar. Anything else on the surface (blank margin, plain text,
   * background) toggles it: brings it back if hidden, or dismisses it if already showing —
   * so a deliberate tap can put it away without waiting out the idle timer.
   */
  const handleReadingSurfaceTap = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.closest(
          "[data-chunk],[data-popup],[data-details-box],[data-app-error-modal],[data-page-nav]",
        )
      ) {
        return
      }
      if (!isMobileToolbar) return
      if (toolbarVisible) {
        clearToolbarHideTimer()
        setToolbarVisible(false)
        return
      }
      revealToolbar()
    },
    [isMobileToolbar, toolbarVisible, clearToolbarHideTimer, revealToolbar],
  )

  const cacheRef = useRef(new TranslationCache())
  /**
   * Routes each page's translation through fixed-size, screen-independent batches (see
   * translation-batches.ts) saved in the database: for Discover content, the cache shared by all
   * readers (shared-translation-cache.ts); for a Library book, the reader's own private one
   * (private-translation-cache.ts), so a page read on one device is ready on their others. Null
   * for pastes -- those translate page by page. Read by translatePageWithUsage.
   */
  const pageTranslatorRef = useRef<BatchedPageTranslator | null>(null)
  /**
   * Latest "which book, which page, which user" as of the last page turn — kept fresh by the
   * progress-persisting effect below, and read by the leave-triggered recap effect right after
   * it (see there for why this needs to be a ref rather than a plain closure). Null before any
   * reading session has started.
   */
  /**
   * Set when a book opened on the free preview's last page *only* because of the free-plan cap
   * (see handleTextSubmit), not because that's where the reader actually was. While they're
   * still sitting on that page it must not be saved as their reading position -- doing so
   * overwrote their real place (locally and in the cloud) with the cap page, so the next visit
   * resumed far earlier in the book. Cleared the moment they turn to any other page.
   */
  const clampedResumeRef = useRef<{ contentId: string; pageIndex: number } | null>(null)
  const latestReadingSnapshotRef = useRef<{
    contentId: string
    pageIndex: number
    pages: string[][]
    user: typeof user
    pageStartSentenceIndices: number[]
  } | null>(null)
  /**
   * LLM batching only: same sentence-boundary pages for Article and Read mode
   * (LLM page size from DOM-measured article column; see useArticlePageSplitLimits.)
   * Read mode shows subdivided steps for the current article page only; no extra LLM preload.
   */
  const [sourcePages, setSourcePages] = useState<string[][]>([])
  const [articlePageIndex, setArticlePageIndex] = useState(0)
  /**
   * Per-page sentence-index anchors for `sourcePages` (see computePageStartSentenceIndices) and
   * per-page desktop top-padding polish (see measurePageTopFillPaddingPx) -- both computed once,
   * right after pagination, in handleTextSubmit. Refs rather than state: nothing needs to re-render when
   * these are (re)computed, they're only read by the progress-persisting effect below and by
   * ArticleContent's vertical-fill polish.
   */
  const pageStartSentenceIndicesRef = useRef<number[]>([])
  /**
   * Same idea, but state rather than a ref: this one IS read during render (as an ArticleContent
   * prop), so it has to be reactive rather than a ref (reading a ref's `.current` during render
   * is unsafe -- it wouldn't trigger a re-render when it changes, and React explicitly disallows
   * it). Set at the same time as `sourcePages`, right after pagination.
   */
  const [pageTopFillPaddingPx, setPageTopFillPaddingPx] = useState<number[]>([])
  /**
   * Discover catalog id for the piece currently being read, or null for a plain landing-page
   * submission (which has no saved-progress identity). Set on a Discover "start/continue
   * reading" and cleared on `handleBack` — drives both resuming at a saved page and persisting
   * the page position as the reader moves through it (see the effect below).
   */
  const [activeReadingContentId, setActiveReadingContentId] = useState<string | null>(null)
  /** Title of the book/piece currently being read (Discover item or Library book title), or null
   * for a plain landing-page paste with no title — shown at the top of article mode. */
  const [activeReadingTitle, setActiveReadingTitle] = useState<string | null>(null)
  /**
   * True for a book — a Library EPUB upload or a Discover book (see `isBook` on
   * handleTextSubmit). A pasted snippet or a Discover article/song/poem gets its length checked
   * upfront (`charsPerSubmission`) so it never accumulates enough pages for
   * `freeReadingPagesPerBook` to matter; only a book can run long enough to hit it. Drives the free-plan reading-cap indicator in
   * the reading toolbar (see `freeEbookPreview` below) — reset on `handleBack` like the other
   * "what's currently open" state above.
   */
  const [activeReadingIsBook, setActiveReadingIsBook] = useState(false)
  /** True for a Library upload: names get automatic character cards (see useCharacterCards). */
  const [activeReadingIsUpload, setActiveReadingIsUpload] = useState(false)
  /**
   * One-sentence AI recap of the page before the one a book just reopened on, shown as a small
   * note over the reader (PreviouslyNote). Tied to that exact page: turning it, or leaving the
   * book, drops the note.
   */
  const [recapNote, setRecapNote] = useState<{
    contentId: string
    pageIndex: number
    summary: string
  } | null>(null)
  const dismissRecapNote = useCallback(() => setRecapNote(null), [])
  if (
    recapNote &&
    (recapNote.contentId !== activeReadingContentId || recapNote.pageIndex !== articlePageIndex)
  ) {
    setRecapNote(null)
  }
  /** Visiting an earlier mention of a character: their real place stays saved meanwhile. */
  const {
    lookBack,
    isRealPlace,
    highlightName,
    start: startLookBack,
    stayHere,
  } = useLookBack(activeReadingContentId, articlePageIndex)
  /** Read-mode step to reopen on after looking back from partway through a page. */
  const [readReturn, setReadReturn] = useState<{ pageIndex: number; step: number } | null>(null)
  /** The page on screen now, for a page load that finishes after the reader has moved on. */
  const currentPageRef = useRef({ contentId: activeReadingContentId, pageIndex: articlePageIndex })
  useEffect(() => {
    currentPageRef.current = { contentId: activeReadingContentId, pageIndex: articlePageIndex }
  }, [activeReadingContentId, articlePageIndex])
  const [readingSessionId, setReadingSessionId] = useState(0)
  /** The page (0-based) whose chapter ending is showing in place of the text, if any. */
  const [chapterEndPage, setChapterEndPage] = useState<number | null>(null)
  /** Side the page came in from after a chapter ending, for the page-turn motion. */
  const [enterFrom, setEnterFrom] = useState<1 | -1 | null>(null)
  // Turning back to that page later should show its text, not the ending again.
  if (chapterEndPage != null && chapterEndPage !== articlePageIndex) setChapterEndPage(null)
  /** Increment when Read mode goes to previous article page from first step (land on last read step). */
  const [readEnterLastStepNonce, setReadEnterLastStepNonce] = useState(0)
  /** Last `readEnterLastStepNonce` applied by ReadMode (avoids remount / Strict Mode re-applying). */
  const [readLastConsumedEnterNonce, setReadLastConsumedEnterNonce] = useState(0)
  const [renderTick, setRenderTick] = useState(0)
  const bump = useCallback(() => setRenderTick((t) => t + 1), [])
  const consumeReadEnterLastStep = useCallback((n: number) => {
    setReadLastConsumedEnterNonce(n)
  }, [])
  const [error, setError] = useState("")
  /** The raw error behind `error`, recorded for us but not shown. */
  const [errorDetail, setErrorDetail] = useState<string | null>(null)
  const [rateLimitMessage, setRateLimitMessage] = useState<string | null>(null)
  const [planLimitModal, setPlanLimitModal] = useState<{
    title: string
    message: string
  } | null>(null)
  /** After closing the rate-limit modal, don’t reopen until retry/new submit or the error clears. */
  const rateLimitModalSuppressedRef = useRef(false)
  /** Narrow viewport: shorter read-mode steps (LLM page size unchanged). */
  const [readLayoutMobile, setReadLayoutMobile] = useState(false)
  const articlePageSplitLimits = useArticlePageSplitLimits()
  const [guestSignupOpen, setGuestSignupOpen] = useState(false)
  const usagePreflightRef = useRef<UsagePreflightSnapshot | null>(null)
  const usagePreflightInFlightRef = useRef<Promise<void> | null>(null)
  /** Guards the Discover prefetch below from refiring every time the landing page mounts. */
  const discoverPrefetchedRef = useRef(false)
  /**
   * Guards the Library prefetch below the same way, but keyed to a user id rather than a
   * plain boolean: unlike the Discover catalog, this data is per-user, so if the signed-in
   * user changes within the same tab session (sign out, then a different account signs in)
   * the next landing-page visit should prefetch again for the new user instead of staying
   * latched from the first one.
   */
  const libraryPrefetchedForUserRef = useRef<string | null>(null)

  // Signing in closes the guest signup prompt (adjusted during render, not in an effect).
  if (user && guestSignupOpen) setGuestSignupOpen(false)

  useEffect(() => {
    usagePreflightRef.current = null
    usagePreflightInFlightRef.current = null
  }, [user?.id])

  const refreshUsagePreflight = useCallback(
    async ({ force = false }: { force?: boolean } = {}) => {
      if (!user || !ENFORCE_USAGE_LIMITS) return
      const snap = usagePreflightRef.current
      const isFresh =
        snap != null && Date.now() - snap.fetchedAt < USAGE_PREFLIGHT_TTL_MS
      if (!force && isFresh) return

      const inFlight = usagePreflightInFlightRef.current
      if (inFlight) return inFlight

      const run = (async () => {
        try {
          const preflight = await fetchCurrentUsage()
          usagePreflightRef.current = {
            counters: preflight.counters,
            limits: preflight.limits,
            fetchedAt: Date.now(),
          }
        } finally {
          usagePreflightInFlightRef.current = null
        }
      })()
      usagePreflightInFlightRef.current = run
      return run
    },
    [user],
  )

  useEffect(() => {
    if (!user || !ENFORCE_USAGE_LIMITS) return
    if (appState !== "landing" && appState !== "loading") return
    void refreshUsagePreflight()
    const onFocus = () => {
      void refreshUsagePreflight({ force: true })
    }
    window.addEventListener("focus", onFocus)
    return () => window.removeEventListener("focus", onFocus)
  }, [user, appState, refreshUsagePreflight])

  /**
   * Wraps `translatePageText` so fair-use characters (chars_processed_period/today)
   * are charged per page, as each page is actually translated — not the whole
   * document's length in one lump sum at submit time. That earlier behavior meant
   * opening one long book could burn through a day's or month's whole fair-use
   * allowance before a single page was read (reported after the EPUB library
   * shipped, since that's the first path that regularly opens book-length text).
   * `chars_processed` itself (the free-tier per-submission cap) is unaffected —
   * that's still checked against the whole document before any page loads, in
   * handleTextSubmit below.
   */
  const translatePageWithUsage = useCallback(
    async (pageText: string): Promise<ReconciledItem[]> => {
      const translate = pageTranslatorRef.current?.translatePage ?? translatePageText
      if (!user || !ENFORCE_USAGE_LIMITS) return translate(pageText)

      let preflight = usagePreflightRef.current
      if (preflight == null || Date.now() - preflight.fetchedAt >= USAGE_PREFLIGHT_TTL_MS) {
        await refreshUsagePreflight({ force: preflight != null })
        preflight = usagePreflightRef.current
      }
      if (preflight == null) {
        throw new UsageError("Could not verify usage. Check your connection and try again.")
      }

      const guard = checkLimits(
        preflight.counters,
        preflight.limits,
        pageFairUseIncrements(pageText.length),
      )
      if (!guard.allowed) {
        setPlanLimitModal(formatPlanLimitModal(guard.blocked.map((s) => s.metric)))
        throw new UsageError(guard.message || "You've reached a plan limit.")
      }

      const result = await translate(pageText)

      // Charge only after a successful translation — a failed page shouldn't cost anything.
      // Fire-and-forget, same pattern as the submit-time charge below.
      void trackUsage({ chars_processed: pageText.length })
        .then((usage) => {
          usagePreflightRef.current = {
            counters: usage.counters,
            limits: usage.limits,
            fetchedAt: Date.now(),
          }
          // The server also flags a single page over the per-submission cap, which isn't a limit on
          // pages (see pageFairUseIncrements).
          const exceeded = usage.exceeded.filter((m) => !PER_SUBMISSION_LIMIT_METRICS.has(m))
          if (exceeded.length > 0 && ENFORCE_USAGE_LIMITS) {
            setPlanLimitModal(formatPlanLimitModal(exceeded))
            return
          }
          broadcastUsageUpdated()
        })
        .catch((e) => {
          console.warn("[usage] background per-page trackUsage failed:", e)
        })

      return result
    },
    [user, refreshUsagePreflight],
  )

  /**
   * Coming back to a tab that was left open: re-check the saved reading position. It used to be
   * read once per page load, so a computer tab left open while reading on a phone reopened the
   * book at the old spot -- and then saved that old spot over the newer one.
   */
  useEffect(() => {
    if (!user) return
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void ensureCloudReadingProgressPulled(user, { refresh: true })
      }
    }
    document.addEventListener("visibilitychange", onVisible)
    return () => document.removeEventListener("visibilitychange", onVisible)
  }, [user])

  /**
   * Discover *route chunk* prefetch: while the user is sitting on the landing page, pull
   * down the JS for /discover so tapping through renders from cache instead of stalling on
   * the router's Suspense spinner.
   *
   * The catalog *data* is no longer warmed here -- src/main.jsx now starts that before React
   * mounts at all, which is strictly earlier than this effect could manage and removes what
   * was a duplicate second fetch on every landing load. What's left is the half the data
   * cache never covered: cached rows still can't paint until the component that renders them
   * exists. Gated on `!authLoading` so it doesn't compete with auth resolving, and on a ref
   * (not just "once per mount") so revisiting the landing page later in the same session
   * doesn't refire it; if the user leaves before the delay elapses the ref is never set, and
   * the next landing visit tries again.
   */
  useEffect(() => {
    if (authLoading) return
    if (appState !== "landing") return
    if (location.pathname !== "/") return
    if (discoverPrefetchedRef.current) return
    const timer = window.setTimeout(() => {
      discoverPrefetchedRef.current = true
      // The catalog data alone was never enough to make /discover paint instantly: its
      // component lives in a lazily-loaded chunk, so until that JS arrives there is nothing
      // to render the cached data into and the router shows its Suspense spinner instead.
      // On a phone that download was the longest single step in opening Discover. Fetching
      // it here, while the user is still reading the landing page, makes the navigation
      // itself render straight from cache.
      void DiscoverPage.preload()
    }, DISCOVER_PREFETCH_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [authLoading, appState, location.pathname])

  /**
   * Reading *surface chunk* preload. The reading screen lives in its own chunk (see
   * reading-surface-lazy.tsx) so the landing page doesn't have to parse it before it can
   * paint. Every route into reading goes through this "loading" state first, and the
   * loading overlay stays up for at least LOADING_OVERLAY_PROGRESS_MS on top of a real
   * LLM round trip -- so starting the download here means the chunk is already cached by
   * the time there's anything to render, and the split never costs a visible beat.
   */
  useEffect(() => {
    if (appState !== "loading") return
    void preloadReadingSurface()
  }, [appState])

  /**
   * Library prefetch: same idea and gating as the Discover prefetch above, but only once we
   * actually know who's signed in -- there's no per-user data to warm for a signed-out visitor
   * (fetchLibraryCatalog itself also no-ops for a null user, this just avoids scheduling a
   * pointless timer). Calls the exact same `fetchLibraryCatalog()` the Library page's own
   * mount effect calls (same in-memory cache, same in-flight-request dedup), so this just
   * kicks that fetch off earlier -- it isn't a second, parallel cache.
   */
  useEffect(() => {
    if (authLoading) return
    if (appState !== "landing") return
    if (location.pathname !== "/") return
    if (!user) return
    if (libraryPrefetchedForUserRef.current === user.id) return
    const timer = window.setTimeout(() => {
      libraryPrefetchedForUserRef.current = user.id
      void fetchLibraryCatalog(user)
    }, LIBRARY_PREFETCH_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [authLoading, appState, location.pathname, user])

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const sync = () => setReadLayoutMobile(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  const dismissLapsedModalAndGoHome = useCallback(() => {
    dismissPopup()
    navigate("/", { replace: true })
  }, [dismissPopup, navigate])

  const handleTextSubmit = useCallback(
    // `populateLandingDraft` defaults to true for the landing page's own composer, whose
    // submitted text belongs back in its own textbox on return. Discover's "Start reading"
    // passes false: it reuses this same submit pipeline (usage checks, paging, translation)
    // but its content is a separate catalog item, not landing-page draft text -- without this
    // flag it was overwriting the landing textbox with whatever Discover article was opened.
    // `contentId` is the Discover catalog id (omitted for a plain landing submission) -- when
    // present, it both resumes at the saved page (if any) and turns on progress-saving as the
    // reader moves through the piece; see `activeReadingContentId`.
    async (
      text: string,
      {
        populateLandingDraft = true,
        contentId = null,
        contentTitle = null,
        initialPageRatio = null,
        isBook = false,
        loadingStartedAtMs = Date.now(),
        sharedCacheDiscoverItemId = null,
        privateCacheEpubId = null,
        savedLayout = null,
        layoutCacheVersion = null,
        quietOpen = false,
      }: {
        populateLandingDraft?: boolean
        contentId?: string | null
        contentTitle?: string | null
        /**
         * Roughly how far through the paginated source (0-1) to open on, when there's no saved
         * reading position yet for `contentId` -- a default *landing page*, not a hard start:
         * paging back to page 0 always reaches whatever came before it. Used by
         * handleLibraryStartReading to skip a saved book's detected front matter (see
         * parse-epub.ts's `storyStartOffset`) on a first-ever open. A fraction rather than an
         * exact page index because pagination itself is viewport-dependent (see `pages` below).
         */
        initialPageRatio?: number | null
        /**
         * From handleLibraryStartReading, and handleDiscoverStartReading for a Discover book. A
         * book's own length has nothing to do with
         * `charsPerSubmission` (a limit sized for a pasted article/snippet, not a whole novel) --
         * an e-book's free-plan gate is `freeReadingPagesPerBook` instead (see `goToArticlePage`),
         * which lets a free user open any book and read its first N pages regardless of the
         * book's total length. Skips the charsPerSubmission check below for that reason.
         */
        isBook?: boolean
        /**
         * When the loading overlay first appeared, for the cosmetic minimum-display wait below.
         * Defaults to right now, correct for a plain landing submit (this function is the first
         * thing to set `appState` to "loading"). handleDiscoverStartReading/
         * handleLibraryStartReading pass their own earlier timestamp instead -- they flip the
         * overlay on before their own network fetch (see those functions), so anchoring the wait
         * to *this* function's own start (after that fetch already resolved) undercounted how
         * long the overlay had actually been up, and made the bar sit at a stale 100% for
         * whatever the fetch had already taken beyond the bar's own fill duration.
         */
        loadingStartedAtMs?: number
        /**
         * Discover catalog id, from handleDiscoverStartReading only: turns on the cross-user
         * shared translation cache for this piece (see pageTranslatorRef). Never set for Library
         * books -- their text is private to the uploader.
         */
        sharedCacheDiscoverItemId?: string | null
        /** Library book id, from handleLibraryStartReading only: saves its translations to the
         *  reader's account (see pageTranslatorRef). */
        privateCacheEpubId?: string | null
        /**
         * This book's pagination from an earlier open on this device (see book-layout-cache.ts).
         * When set, `text` is ignored (callers pass "" -- the whole point is not re-downloading
         * it) and the split/reflow below is skipped, along with the loading overlay.
         */
        savedLayout?: BookLayout | null
        /**
         * Version stamp of `contentId`'s text (its row's `updated_at`). When set, a freshly
         * computed layout is saved on this device for the next open; omitted for anything
         * without a stable version (a plain paste), which is never saved.
         */
        layoutCacheVersion?: string | null
        /**
         * The caller handles the loading overlay itself (only if the open runs long, see
         * handleDiscoverStartReading), so don't raise it here or hold for its fill animation.
         */
        quietOpen?: boolean
      } = {},
    ) => {
      if (!savedLayout && !text.trim()) return

      // Guests: no track-usage — cap anonymous previews in localStorage (guest_tries_used).
      // NOTE: `!user` is only ever true for the very first submit — a successful translate
      // creates a Supabase anonymous session as a side effect (ensureSessionForGroq in
      // lib/groq-edge.ts), so `user` is set by the time a second submit happens and this
      // local check never runs again. All real limiting after that point is server-side
      // (see lib/subscription/enforce.ts + usage.ts). See guest-usage.ts for more detail.
      if (!user && hasReachedGuestLimit()) {
        recordLandingEvent("signin_wall")
        setGuestSignupOpen(true)
        return
      }
      const trimmed = savedLayout ? "" : prepareSourceText(text)
      const textLength = savedLayout?.textLength ?? trimmed.length
      if (populateLandingDraft && !savedLayout) setLandingDraft(trimmed)

      // Free plan: block before anything gets tracked. Without this check, an over-limit
      // paste still consumed a submission -- trackUsage below fires unconditionally, and
      // enforcement only happened later on the actual translate call -- so a submission
      // that could never succeed still cost you one. Mirrors handleDiscoverStartReading.
      //
      // Skipped for books (Library uploads and Discover books): `charsPerSubmission` is sized for a pasted article or
      // snippet, not a whole novel -- a book's own free-plan gate is the page cap below
      // (`goToArticlePage`/`freeReadingPagesPerBook`) instead, checked once the book is open
      // rather than up front against its total length.
      const freeCharLimit = getTier("free").limits.charsPerSubmission
      if (
        !isBook &&
        isEffectivelyFreeUser &&
        freeCharLimit !== null &&
        textLength > freeCharLimit
      ) {
        setPlanLimitModal({
          title: "Submission exceeds free plan allowance",
          message:
            `This text is ${textLength.toLocaleString()} characters long, which is over the free plan limit of ` +
            `${freeCharLimit.toLocaleString()} characters per submission. Upgrade to continue.`,
        })
        return
      }

      setError("")
      setErrorDetail(null)
      rateLimitModalSuppressedRef.current = false
      setRateLimitMessage(null)
      setPlanLimitModal(null)
      // A saved layout skips all the slow work below, so it opens without the overlay (see
      // CACHED_OPEN_OVERLAY_DELAY_MS -- the caller brings it up only if this still runs long).
      if (!savedLayout && !quietOpen) {
        setLoadingOverlayKind("translate")
        setAppState("loading")
      }

      try {
        let sents: string[]
        let pages: string[][]
        let pageStartSentenceIndices: number[]
        if (savedLayout) {
          sents = savedLayout.sents
          pages = savedLayout.pages
          pageStartSentenceIndices = savedLayout.pageStartSentenceIndices
          setPageTopFillPaddingPx(savedLayout.topFillPaddingPx)
        } else {
          sents = splitSourceIntoSentences(trimmed)
          if (sents.length === 0) sents = [trimmed]
          const isMobile = isMobileReadingViewport()
          const effectivePageLimits = effectivePageLimitsFor(articlePageSplitLimits, isMobile)
          pages = buildSentencePages(sents, effectivePageLimits)
          if (pages.length === 0) pages = [[trimmed]]
          pages = mergeArticlePagesIfWholeTextFitsLimits(
            pages,
            effectivePageLimits,
            trimmed,
            isMobile,
          )
          // Authoritative real-DOM correction: the estimate above is only ever a starting guess
          // (calibrated against generic filler text, not this book's own words) -- this pass
          // measures the real rendered box and moves anything that wouldn't actually fit onto the
          // next page instead, so a page can end a little early but never overflows, scrolls, or
          // drops content. Also returns the desktop fill-padding polish computed from the same
          // measurements, instead of a separate second full-book pass. See reflowPagesForRealFit's
          // docstring for the full root cause.
          const reflowed = await reflowPagesForRealFit(pages, isMobile, { title: contentTitle })
          pages = reflowed.pages
          setPageTopFillPaddingPx(reflowed.topFillPaddingPx)
          // Cross-device resume anchor -- see the comment where it's stored below.
          pageStartSentenceIndices =
            sents.length > 1 ? computePageStartSentenceIndices(sents, pages) : []
          // Save it for the next open on this device. Keyed on the box the reflow actually
          // measured (not a fresh reading afterwards, which a rotation mid-reflow could skew).
          if (contentId && layoutCacheVersion && user && reflowed.boxPx) {
            void writeBookLayout(
              user.id,
              contentId,
              layoutCacheVersion,
              {
                signature: bookLayoutSignature({
                  isMobile,
                  widthPx: reflowed.boxPx.widthPx,
                  ...effectivePageLimits,
                }),
                heightPx: reflowed.boxPx.heightPx,
              },
              {
                sents,
                pages,
                topFillPaddingPx: reflowed.topFillPaddingPx,
                pageStartSentenceIndices,
                textLength,
              },
            )
          }
        }
        // Cross-device resume anchor -- a sentence index means the same spot in the book on
        // every device, unlike a raw page index (see computePageStartSentenceIndices). Skipped
        // (left empty) when the source segmented into only one "sentence": an unusual
        // punctuation pattern (e.g. a parenthetical note glued directly onto a period, with no
        // following capital letter) can occasionally make Intl.Segmenter treat a whole long text
        // as one sentence, which would make every page's anchor collapse to the same value 0 --
        // worse than the plain page-index fallback below, since it would always resume at page 0
        // regardless of real progress instead of at least landing near the right spot on the
        // *same* device. `setReadingProgress`/`pushReadingProgress` already omit `sentenceIndex`
        // when this is empty (see the persisting effect), so leaving it empty here is enough to
        // fall back to today's page-index behavior for that rare case.
        pageStartSentenceIndicesRef.current = pageStartSentenceIndices

        // Only the user's own text (landing composer, no contentId) counts as a submission.
        // Discover items and Library books always carry a contentId, and used to be charged a
        // `texts_submitted` on every open -- so simply reopening a book you were already reading
        // burned one of the free plan's daily texts each time. Those have their own free-plan
        // gates instead (charsPerSubmission for Discover articles, freeReadingPagesPerBook for
        // books), and per-page fair-use characters are still charged in translatePageWithUsage.
        if (user && contentId == null) {
          try {
            if (ENFORCE_USAGE_LIMITS) {
              try {
                let preflight = usagePreflightRef.current
                if (preflight == null) {
                  await refreshUsagePreflight({ force: true })
                  preflight = usagePreflightRef.current
                } else if (Date.now() - preflight.fetchedAt >= USAGE_PREFLIGHT_TTL_MS) {
                  void refreshUsagePreflight({ force: true })
                }
                if (preflight == null) {
                  throw new UsageError("Could not verify usage. Check your connection and try again.")
                }
                // Mirror server: each text submit bumps monthly texts and the daily counter.
                // checkLimits only inspects keys present in the increments object — include daily explicitly.
                // chars_processed (the fair-use monthly/daily meters) is deliberately NOT included
                // here — that's charged per page, as each page is actually translated, in
                // translatePageWithUsage above. Charging the whole document upfront meant opening
                // one long book could exhaust a day's or month's fair-use allowance before a single
                // page was read.
                const guard = checkLimits(
                  preflight.counters,
                  preflight.limits,
                  {
                    texts_submitted: 1,
                    texts_submitted_today: 1,
                    pages_processed: pages.length,
                  },
                )
                if (!guard.allowed) {
                  setPlanLimitModal(
                    formatPlanLimitModal(guard.blocked.map((s) => s.metric)),
                  )
                  setAppState("landing")
                  return
                }
              } catch (preflightErr) {
                setError(
                  preflightErr instanceof UsageError
                    ? preflightErr.message
                    : "Could not verify usage. Check your connection and try again.",
                )
                setAppState("landing")
                return
              }
            }

            // chars_processed is intentionally omitted here — see translatePageWithUsage above.
            const usageIncrements = {
              texts_submitted: 1,
              pages_processed: pages.length,
            }
            void trackUsage(usageIncrements)
              .then((usage) => {
                usagePreflightRef.current = {
                  counters: usage.counters,
                  limits: usage.limits,
                  fetchedAt: Date.now(),
                }
                if (!usage.allowed && ENFORCE_USAGE_LIMITS) {
                  setPlanLimitModal(formatPlanLimitModal(usage.exceeded))
                  setAppState("landing")
                  return
                }
                broadcastUsageUpdated()
              })
              .catch((e) => {
                console.warn("[usage] background trackUsage failed:", e)
              })
          } catch (e) {
            setError(
              e instanceof UsageError
                ? e.message
                : "Could not verify usage. Check your connection and try again.",
            )
            setAppState("landing")
            return
          }
        }

        // Resume at the saved page for this Discover item, if any — clamped in case the source
        // (or the page-split limits, which vary by viewport) produced a different page count
        // than when the position was saved. Opens the pager already on that page rather than
        // literally starting the reader there: earlier pages are still reachable by paging back
        // (see the on-demand load added to goArticlePrev/goReadPrevArticlePage below), they're
        // just not pre-translated up front.
        //
        // Pull any progress synced from another device first (no-op after the first successful
        // call this session/user — see ensureCloudReadingProgressPulled) so a book resumed here
        // reflects where the reader actually left off, not just what this browser remembers.
        if (contentId) await ensureCloudReadingProgressPulled(user)
        const savedProgress = contentId ? getReadingProgressEntry(user, contentId) : null
        // No saved position yet (a book's first-ever open): land on whichever page
        // `initialPageRatio` falls in instead of page 0 — e.g. a Library book's detected story
        // start (see initialPageRatio's own docstring). Genuine resume always wins when both
        // are present; there's no real saved position to prefer a guess over.
        //
        // A saved `sentenceIndex` (cross-device anchor -- see computePageStartSentenceIndices)
        // takes priority over the raw `pageIndex` whenever it's present: it means the same spot
        // in the book on this device's own freshly-built pages, whereas `pageIndex` only ever
        // meant something on whichever device originally saved it. Older rows (saved before this
        // anchor existed) have no `sentenceIndex` and fall back to the page-index behavior below.
        const rawInitialPageIndex =
          savedProgress?.sentenceIndex != null
            ? findPageIndexForSentenceIndex(pageStartSentenceIndicesRef.current, savedProgress.sentenceIndex)
            : savedProgress != null
              ? Math.min(Math.max(savedProgress.pageIndex, 0), pages.length - 1)
              : initialPageRatio != null && pages.length > 0
                ? Math.min(Math.max(Math.floor(initialPageRatio * pages.length), 0), pages.length - 1)
                : 0
        // Free-plan preview cap (see `freeReadingPagesPerBook` in tiers.ts): a returning free
        // user resuming a book they'd read further into on another device/session (or while on
        // a plan that's since lapsed) still lands within their free preview instead of reopening
        // past it — `goToArticlePage` below is what actually blocks paging in any further.
        // Only for a *confirmed* free plan: while the plan check is still loading (or failed),
        // a paid reader tapping a book got clamped back to the cap page too -- see
        // isConfirmedFreeUser and clampedResumeRef.
        const freeReadingPageCap = getTier("free").limits.freeReadingPagesPerBook
        const initialPageIndex =
          isConfirmedFreeUser && freeReadingPageCap != null
            ? Math.min(rawInitialPageIndex, freeReadingPageCap - 1)
            : rawInitialPageIndex
        clampedResumeRef.current =
          contentId && initialPageIndex < rawInitialPageIndex
            ? { contentId, pageIndex: initialPageIndex }
            : null

        // Recap note: only for a genuine resume past the first page -- a fresh open (including one
        // that landed past page 0 via `initialPageRatio`) has nothing to remind anyone of. The
        // book itself always opens straight on the page; the note is only ever an extra on top.
        // `getRecapForSavedPosition` is what finds a recap made on another device, whose pages
        // start in different places than this one's -- not used when the free-plan cap moved the
        // reader off their saved position, since that recap is about somewhere else.
        const isGenuineResume = savedProgress != null && initialPageIndex > 0
        const cachedResumeSummary =
          contentId && isGenuineResume
            ? (getCachedPageRecap(
                user,
                contentId,
                initialPageIndex - 1,
                pageStartSentenceIndicesRef.current[initialPageIndex - 1] ?? null,
              ) ??
              (initialPageIndex === rawInitialPageIndex
                ? getRecapForSavedPosition(user, contentId, savedProgress)
                : null))
            : null
        setRecapNote(
          contentId && cachedResumeSummary
            ? { contentId, pageIndex: initialPageIndex, summary: cachedResumeSummary }
            : null,
        )

        // Nothing saved (e.g. the last session closed before its recap was made): make one now,
        // in the background, and show it when it lands if the reader is still on this page.
        if (contentId && isGenuineResume && cachedResumeSummary == null) {
          void maybeSummarizePreviousPageOnLeave({
            user,
            contentId,
            leavingAtPageIndex: initialPageIndex,
            pages,
            pageStartSentenceIndices: pageStartSentenceIndicesRef.current,
          }).then((summary) => {
            if (summary) setRecapNote({ contentId, pageIndex: initialPageIndex, summary })
          })
        }

        // Keys the localStorage-persisted translation cache (see translation-cache-storage.ts):
        // a Discover item / Library book reuses its stable id so reopening it later can skip
        // re-translating pages already done; a plain pasted/landing submission has no id, so it
        // falls back to a hash of the text itself -- re-pasting the exact same text still hits
        // the cache, anything else is treated as different content.
        const translationCacheKey = contentId ?? cacheKeyForPastedText(trimmed)
        cacheRef.current = new TranslationCache({ user, cacheKey: translationCacheKey })
        // Checked before it can be saved: a batch whose items don't line up with its source text
        // can't be sliced onto pages, so it's never stored.
        const translateBatch = async (t: string) => assertBatchAligned(t, await translatePageText(t))
        const loadBatch = sharedCacheDiscoverItemId
          ? (batchText: string) =>
              loadBatchWithSharedCache(
                {
                  discoverItemId: sharedCacheDiscoverItemId,
                  writerUserId: user && !user.is_anonymous ? user.id : null,
                },
                batchText,
                translateBatch,
              )
          : privateCacheEpubId
            ? (batchText: string) =>
                loadBatchWithPrivateCache(
                  {
                    epubId: privateCacheEpubId,
                    targetLang: getStoredLanguageLearningPreferences().native,
                  },
                  batchText,
                  translateBatch,
                )
            : null
        pageTranslatorRef.current = loadBatch
          ? BatchedPageTranslator.create(sents, pages, loadBatch, translatePageText)
          : null
        setSourcePages(pages)
        setArticlePageIndex(initialPageIndex)
        setChapterEndPage(null)
        setEnterFrom(null)
        setActiveReadingContentId(contentId ?? null)
        setActiveReadingTitle(contentTitle ?? null)
        setActiveReadingIsBook(isBook)
        setActiveReadingIsUpload(privateCacheEpubId != null)
        setReadingSessionId((k) => k + 1)
        setReadEnterLastStepNonce(0)
        setReadLastConsumedEnterNonce(0)

        void cacheRef.current
          .loadPage(initialPageIndex, pageSourceText(pages[initialPageIndex]!), translatePageWithUsage)
          .then(() => {
            bump()
            // Guests: count only after success; limit is enforced before submit (modal blocks new articles).
            if (!user) incrementGuestUses()
          })
          .catch(() => {
            // Error details are stored in TranslationCache and surfaced by existing modal logic.
            bump()
          })
        // Let the loading overlay's own cosmetic fill animation finish (it's a fixed-duration
        // "keep the user occupied" bar, not a real progress signal -- see loading-overlay.tsx)
        // before cutting over, but never wait any longer than that: the first page's translation
        // is already kicked off above (loadPage marks it in-flight synchronously), so if it's
        // still not done by the time the bar completes, ArticleContent's own per-page
        // "Translating this page…" state (see articleLoading in the render below) takes over
        // from there instead of the overlay sitting at a stale 100%.
        // Nothing to wait out on a saved-layout open: there was no overlay (or only the
        // late one from CACHED_OPEN_OVERLAY_DELAY_MS, which shouldn't hold things up further).
        const remainingLoadingMs = savedLayout || quietOpen
          ? 0
          : Math.max(0, LOADING_OVERLAY_PROGRESS_MS - (Date.now() - loadingStartedAtMs))
        if (remainingLoadingMs > 0) {
          await new Promise((r) => setTimeout(r, remainingLoadingMs))
        }
        // The reading UI only mounts on the index route (see `appState === "reading"` below).
        if (location.pathname === "/") {
          // Landing's own composer submit -- already home, flip straight into reading. Still
          // push a fresh history entry (same "/" path, just a new one) even though the URL
          // isn't changing: the back arrow (handleBack) pops exactly one history entry to
          // return to wherever reading was entered from, and without this push there'd be no
          // entry here to pop -- back would skip past Home entirely to whatever came before it.
          navigate(".", { state: { readingEntry: Date.now() } })
          setAppState("reading")
        } else {
          // Discover (or any other screen): navigate home and let the
          // pendingReadingTransitionRef effect above flip appState once the route has actually
          // caught up, instead of racing it here.
          pendingReadingTransitionRef.current = true
          navigate("/")
        }
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Something went wrong."
        if (isRateLimitApiMessage(msg)) {
          setRateLimitMessage(msg)
        } else {
          console.error("[open reading]", e)
          setError(friendlyTranslationError(msg))
          setErrorDetail(msg)
        }
        setAppState("landing")
      }
    },
    [
      user,
      isEffectivelyFreeUser,
      isConfirmedFreeUser,
      bump,
      articlePageSplitLimits,
      refreshUsagePreflight,
      translatePageWithUsage,
      navigate,
      location.pathname,
    ],
  )

  /** This book's layout saved from an earlier open on this device, if it still fits this screen. */
  const findSavedBookLayout = useCallback(
    async (contentId: string, version: string | null | undefined, title: string) => {
      if (!user || !version) return null
      const isMobile = isMobileReadingViewport()
      const { widthPx, heightPx } = realFitBoxPx(isMobile, title)
      const box: BookLayoutBox = {
        signature: bookLayoutSignature({
          isMobile,
          widthPx,
          ...effectivePageLimitsFor(articlePageSplitLimits, isMobile),
        }),
        heightPx,
      }
      return readBookLayout(user.id, contentId, version, box)
    },
    [user, articlePageSplitLimits],
  )

  /**
   * Opens reading from a saved layout with no loading overlay, bringing it up only if the open
   * is still running after CACHED_OPEN_OVERLAY_DELAY_MS. Also waits for the reading screen's
   * own code chunk first: the "loading" state is what normally starts that download (see the
   * preload effect above), and without it the reader would mount as a blank Suspense fallback.
   */
  const openWithoutLoadingOverlay = useCallback(async (open: () => Promise<unknown>) => {
    const timer = window.setTimeout(
      () => {
        setLoadingOverlayKind("translate")
        setAppState((s) => (s === "landing" ? "loading" : s))
      },
      CACHED_OPEN_OVERLAY_DELAY_MS,
    )
    try {
      await preloadReadingSurface().catch(() => {})
      await open()
    } finally {
      window.clearTimeout(timer)
    }
  }, [])

  const handleDiscoverStartReading = useCallback(
    async (content: ContentItem, overlayDelayMs = CACHED_OPEN_OVERLAY_DELAY_MS) => {
      // Flip the loading overlay on immediately, before the body_text fetch below -- on a slow
      // mobile connection that fetch alone can take several seconds, and until this call nothing
      // set any loading state until handleTextSubmit did, well after it resolved. That left a
      // tap on a card looking like it hadn't registered at all. Reverted back to "landing" on
      // every early-return path below so a blocked/failed load doesn't strand the overlay up.
      // Books are for account holders: the anonymous guest session only exists to meter
      // short pastes. ContentPreviewModal answers this with a sign-in prompt. Except a book
      // curated as open to guests (short beginner stories) -- those are the showcase a
      // signed-out visitor should be able to read; the book page cap still applies.
      const isBook = content.type === "book"
      if (needsSignInToRead(content, isGuest)) {
        recordLandingEvent("signin_wall")
        return { signInRequired: true as const }
      }

      // Opened before on this device: its pages are already saved, so there's no text to fetch
      // and nothing to paginate -- see book-layout-cache.ts.
      const savedLayout = await findSavedBookLayout(content.id, content.updatedAt, content.title)

      // Discover text is the same for everyone and its translations come from the shared cache
      // (see shared-translation-cache.ts), so there's normally nothing slow to cover: open
      // without the loading overlay, and bring it up -- worded "Opening…", not "Analyzing your
      // text…" -- only if this is still running after CACHED_OPEN_OVERLAY_DELAY_MS (a slow
      // connection), so a tap never looks ignored. It used to go up on every tap and stay for
      // the full bar-fill animation, which read as the story being translated from scratch.
      const overlayTimer = window.setTimeout(() => {
        setLoadingOverlayKind("open")
        setAppState((s) => (s === "landing" ? "loading" : s))
      }, overlayDelayMs)
      const surfaceReady = preloadReadingSurface().catch(() => {})
      try {
        let sourceText = ""
        if (!savedLayout) {
          const { data, error } = await supabase
            .from("discover_items")
            .select("body_text")
            .eq("id", content.id)
            .maybeSingle()
          const body = data?.body_text?.trim() ?? ""
          sourceText = !error && body.length > 0 ? body : content.preview.trim()
          if (!sourceText) {
            setAppState("landing")
            return
          }
        }
        const textLength = savedLayout?.textLength ?? sourceText.length

        // A Discover book gets the same free-plan gate as a Library upload -- the page cap
        // (`freeReadingPagesPerBook`, see `isBook` on handleTextSubmit) -- not this length check.
        const freeCharLimit = getTier("free").limits.charsPerSubmission
        if (
          !isBook &&
          isEffectivelyFreeUser &&
          freeCharLimit !== null &&
          textLength > freeCharLimit
        ) {
          setAppState("landing")
          const blockedMessage =
            `This reading is ${textLength.toLocaleString()} characters long, which is over the free plan limit of ` +
            `${freeCharLimit.toLocaleString()} characters per submission. Upgrade to continue.`
          // Shown inline by ContentPreviewModal (which is already open here) rather than via the
          // global RateLimitModal — stacking that on top of the open Discover dialog left it
          // visually on top but functionally dead, since Radix's modal Dialog disables pointer
          // events on everything outside its own content while open.
          return { blockedMessage }
        }

        // Stay on Discover until reading is ready (handleTextSubmit navigates home itself right
        // before switching into the reading UI). First wait for the reading screen's code chunk:
        // without it the reader would mount as a blank Suspense fallback.
        await surfaceReady
        await handleTextSubmit(sourceText, {
          populateLandingDraft: false,
          contentId: content.id,
          contentTitle: content.title,
          isBook,
          sharedCacheDiscoverItemId: content.id,
          savedLayout,
          layoutCacheVersion: content.updatedAt ?? null,
          quietOpen: true,
        })
      } finally {
        window.clearTimeout(overlayTimer)
      }
    },
    [handleTextSubmit, isEffectivelyFreeUser, isGuest, findSavedBookLayout],
  )

  /** The landing page's opening effect (see CardOpenEffect), while one is running. */
  const [cardOpening, setCardOpening] = useState<CardOpening | null>(null)
  const clearCardOpening = useCallback(() => setCardOpening(null), [])
  const openFromCard = useCallback(async <T,>(opening: CardOpening, open: () => Promise<T>) => {
    setCardOpening(opening)
    setOpenedFromCard(true)
    try {
      return await open()
    } finally {
      // Queued after the open's own switch to "reading", so the sheet never clears before the
      // reading page is underneath it.
      setCardOpening((o) => o && { ...o, done: true })
    }
  }, [])

  /** The page a piece will open on, as far as this browser can tell at the tap: the one it was left
   *  on, or its opening lines from the catalog. Null when it was last read on another device. */
  const openingWords = useCallback(
    (content: ContentItem) => {
      if (getReadingProgressEntry(user, content.id)) return getResumePage(user, content.id)
      const source = prepareSourceText(content.preview)
      if (!source) return null
      const limits = effectivePageLimitsFor(articlePageSplitLimits, isMobileReadingViewport())
      const [first] = buildSentencePages(splitSourceIntoSentences(source), limits)
      return { text: first ? pageSourceText(first) : source, pageIndex: 0 }
    },
    [user, articlePageSplitLimits],
  )

  /** Landing's Discover picks: no preview dialog to host the sign-in prompt, so open the auth modal. */
  const handleLandingDiscoverOpen = useCallback(
    async (content: ContentItem, card?: HTMLElement) => {
      recordLandingEvent("read_opened")
      const result = await (card && !needsSignInToRead(content, isGuest)
        ? openFromCard(cardOpeningFrom(card, content.title, openingWords(content)), () =>
            handleDiscoverStartReading(content, CARD_OPEN_OVERLAY_DELAY_MS),
          )
        : handleDiscoverStartReading(content))
      if (result && "signInRequired" in result) openAuthModal()
      if (result && "blockedMessage" in result && result.blockedMessage) {
        setPlanLimitModal({ title: "Reading exceeds free plan allowance", message: result.blockedMessage })
      }
    },
    [handleDiscoverStartReading, isGuest, openAuthModal, openFromCard, openingWords],
  )

  const handleLibraryStartReading = useCallback(
    async (book: LibraryEpub) => {
      // Skip the front matter (see parse-epub.ts's storyStartOffset) on a first-ever open only --
      // handleTextSubmit itself prefers a real saved reading position over this whenever one
      // exists. Expressed as a fraction of `book.charCount` (the length storyStartOffset was
      // measured against at parse/save time), not the raw offset -- the text handleTextSubmit
      // actually paginates has since been through prepareSourceText, which can
      // shift absolute character positions.
      const initialPageRatio =
        book.storyStartOffset > 0 && book.charCount > 0
          ? Math.min(1, book.storyStartOffset / book.charCount)
          : null
      const layoutCacheVersion = String(book.updatedAt)

      // Opened before on this device: its pages are already saved, so there's no text to fetch
      // and nothing to paginate -- see book-layout-cache.ts.
      const savedLayout = await findSavedBookLayout(book.id, layoutCacheVersion, book.title)
      if (savedLayout) {
        await openWithoutLoadingOverlay(() =>
          handleTextSubmit("", {
            populateLandingDraft: false,
            contentId: book.id,
            contentTitle: book.title,
            initialPageRatio,
            isBook: true,
            privateCacheEpubId: book.id,
            savedLayout,
          }),
        )
        return
      }

      // Same reasoning as handleDiscoverStartReading: flip the loading overlay on before the
      // getUser/getUserEpubText fetches below rather than after, so a slow connection doesn't
      // leave a tapped card looking unresponsive for however long those calls take.
      setLoadingOverlayKind("translate")
      setAppState("loading")
      const loadingStartedAtMs = Date.now()

      // Fetch a fresh user rather than trusting the `user` this callback closed over: this can
      // fire moments after a first-ever upload created a brand-new anonymous session (see
      // library page's handleFileSelected), before the auth context's own state has caught up.
      const {
        data: { user: freshUser },
      } = await supabase.auth.getUser()
      const saved = await getUserEpubText(freshUser, book.id)
      const sourceText = saved?.text.trim() ?? ""
      if (!sourceText) {
        setAppState("landing")
        setError("Couldn't load this book. It may have been removed.")
        return
      }
      // Unlike a pasted/Discover submission, a book's own length is never checked against
      // charsPerSubmission here (see `isBook` on handleTextSubmit) -- a free user can
      // open any book regardless of its total length, and instead gets stopped by the page cap
      // once they've read as far as the free plan allows (see `goToArticlePage`).
      await handleTextSubmit(sourceText, {
        populateLandingDraft: false,
        contentId: book.id,
        contentTitle: book.title,
        initialPageRatio,
        isBook: true,
        privateCacheEpubId: book.id,
        loadingStartedAtMs,
        layoutCacheVersion,
      })
    },
    [handleTextSubmit, findSavedBookLayout, openWithoutLoadingOverlay],
  )

  // An upload written in another language than the one being learned asks to switch first
  // (see OtherLanguageBookDialog) rather than opening it in the wrong language mode.
  const [otherLanguageBook, setOtherLanguageBook] = useState<
    (LibraryEpub & { language: LearningLanguage }) | null
  >(null)
  const handleOpenLibraryBook = useCallback(
    async (book: LibraryEpub, card?: HTMLElement) => {
      if (isOtherLanguageBook(book, getStoredLanguageLearningPreferences().learning)) {
        setOtherLanguageBook(book as LibraryEpub & { language: LearningLanguage })
        return
      }
      const open = () => handleLibraryStartReading(book)
      await (card ? openFromCard(cardOpeningFrom(card, book.title, getResumePage(user, book.id)), open) : open())
    },
    [handleLibraryStartReading, openFromCard, user],
  )
  const switchLanguageAndOpenBook = useCallback(() => {
    const book = otherLanguageBook
    if (!book) return
    setOtherLanguageBook(null)
    const { native } = getStoredLanguageLearningPreferences()
    chooseLanguageLearningPreferences(normalizeLanguageLearningPreferences({ learning: book.language, native }), user)
    void handleLibraryStartReading(book)
  }, [otherLanguageBook, handleLibraryStartReading, user])

  /**
   * Tears down the reading session. "previous" (the reader's own Back arrow) returns to wherever
   * reading was entered from; "home" (the sidebar's Home link / wordmark) stays on Home -- the URL
   * is already "/" while reading, so there's nowhere to navigate, and history-back would wrongly
   * land on Discover/Library when reading was opened from there.
   */
  const exitReading = useCallback((destination: "previous" | "home") => {
    setAppState("landing")
    setOpenedFromCard(false)
    setSourcePages([])
    cacheRef.current = new TranslationCache()
    pageTranslatorRef.current = null
    setArticlePageIndex(0)
    setActiveReadingContentId(null)
    setActiveReadingTitle(null)
    setActiveReadingIsBook(false)
    setActiveReadingIsUpload(false)
    setRecapNote(null)
    setReadReturn(null)
    setChapterEndPage(null)
    setEnterFrom(null)
    pageStartSentenceIndicesRef.current = []
    clampedResumeRef.current = null
    setPageTopFillPaddingPx([])
    setError("")
    setRateLimitMessage(null)
    setPlanLimitModal(null)
    rateLimitModalSuppressedRef.current = false
    setViewMode("article")
    bump()
    if (destination === "home") return
    // Return to wherever reading was actually entered from (Home, Discover, Library, ...)
    // rather than a fixed destination -- every entry into reading mode pushes a fresh history
    // entry for exactly this (see handleTextSubmit and handleDiscoverStartReading/
    // handleLibraryStartReading, which all funnel through it), so a real history-back always
    // lands on the right page. `history.state.idx` (react-router's own position counter) is 0
    // only when this tab has no earlier entry to return to -- e.g. reading was somehow entered
    // as the very first navigation of the session -- in which case Home is the only sane target.
    const historyIdx = (window.history.state as { idx?: number } | null)?.idx
    if (typeof historyIdx === "number" && historyIdx > 0) {
      navigate(-1)
    } else {
      navigate("/")
    }
  }, [bump, navigate])
  const handleBack = useCallback(() => exitReading("previous"), [exitReading])
  const handleExitReadingToHome = useCallback(() => exitReading("home"), [exitReading])

  const totalPages = sourcePages.length
  const chapterEndings = useMemo(() => findChapterEndings(sourcePages), [sourcePages])
  /** The ending of the chapter being read; undefined in the last one, or a book without chapters. */
  const currentEnding = useMemo(() => {
    for (const ending of chapterEndings.values()) {
      if (articlePageIndex >= ending.startPage && articlePageIndex <= ending.lastPage) return ending
    }
    return undefined
  }, [chapterEndings, articlePageIndex])
  const findCharacter = useCharacterCards(
    activeReadingContentId,
    sourcePages,
    articlePageIndex,
    activeReadingIsUpload,
  )

  /**
   * Free-plan reading-cap indicator (see `freeReadingPagesPerBook` in tiers.ts and the actual
   * gate in `goToArticlePage` below) -- purely derived from state already held for other reasons
   * (current page, page count, tier), no extra fetch. Null hides the indicator entirely: a paid
   * user, a book that already fits on one page (nothing to preview-gate), or anything that isn't
   * a book (see `activeReadingIsBook`).
   */
  const freeReadingPageCap = getTier("free").limits.freeReadingPagesPerBook
  const freeEbookPreview =
    isEffectivelyFreeUser && activeReadingIsBook && totalPages > 1 && freeReadingPageCap != null
      ? {
          pagesRemaining: Math.max(freeReadingPageCap - (articlePageIndex + 1), 0),
          pageCap: freeReadingPageCap,
        }
      : null

  /**
   * Persist "which page was I on" for Discover content as the reader moves through it, so
   * reopening the same item later (see the resume logic in `handleTextSubmit`) picks up where
   * they left off. Only runs for a Discover-originated session (`activeReadingContentId` set) —
   * a plain landing-page paste has no catalog id to key progress by.
   */
  useEffect(() => {
    if (appState !== "reading" || !activeReadingContentId) return
    // Looking back at an earlier mention isn't their place; keep the one they left.
    if (!isRealPlace) return
    const clamped = clampedResumeRef.current
    if (clamped && clamped.contentId === activeReadingContentId && clamped.pageIndex === articlePageIndex) {
      // Still on the page the free-plan cap put them on -- not their real place; leave the
      // saved position (and the leave-triggered recap, which is keyed to it) alone.
      latestReadingSnapshotRef.current = null
      return
    }
    clampedResumeRef.current = null
    // Sentence-index anchor for cross-device resume (see computePageStartSentenceIndices) --
    // undefined only if this page index is somehow out of range, which setReadingProgress /
    // pushReadingProgress both already treat as "no anchor, fall back to pageIndex."
    const sentenceIndex = pageStartSentenceIndicesRef.current[articlePageIndex]
    setReadingProgress(
      user,
      activeReadingContentId,
      articlePageIndex,
      totalPages,
      sentenceIndex,
      resumeLineFromSentences(sourcePages[articlePageIndex] ?? []),
    )
    saveResumePage(user, activeReadingContentId, sentenceIndex, {
      text: pageSourceText(sourcePages[articlePageIndex] ?? []),
      pageIndex: articlePageIndex,
      topFillPaddingPx: pageTopFillPaddingPx[articlePageIndex],
    })
    // Cross-device sync (debounced) on top of the localStorage write above -- see
    // reading-progress-sync.ts. No-ops for a null user.
    pushReadingProgress(user, activeReadingContentId, articlePageIndex, totalPages, sentenceIndex)
    // Keep the "as of the last page turn" snapshot fresh for the leave-triggered recap effect
    // below, which reads it from a ref rather than closing over these values directly -- that
    // effect only wants to fire once, on the actual leave, not on every page turn like this one.
    latestReadingSnapshotRef.current = {
      contentId: activeReadingContentId,
      pageIndex: articlePageIndex,
      pages: sourcePages,
      user,
      pageStartSentenceIndices: pageStartSentenceIndicesRef.current,
    }
  }, [appState, activeReadingContentId, articlePageIndex, totalPages, user, sourcePages, pageTopFillPaddingPx, isRealPlace])

  /**
   * "Where you left off" recap: right when the reader leaves a book, summarize the page
   * *before* wherever they're leaving off (their next resume point) with one cheap Gemini
   * Flash Lite call and cache it. Three separate ways to "leave" all read the *latest* position
   * from `latestReadingSnapshotRef` (kept current by the effect above) rather than closing over
   * page/content values from whenever this effect itself last ran, but split into two different
   * calls depending on whether the tab is actually tearing down as they fire:
   *  - a same-tab SPA navigation away (back arrow, switching books) — flips `appState` away
   *    from "reading", which this effect's own cleanup fires on. The app keeps running through
   *    this, so it uses the normal awaited `maybeSummarizePreviousPageOnLeave` (two-way fetch —
   *    call Gemini, wait for the reply, cache it locally *and* to the cloud);
   *  - `pagehide` (closing the tab/browser — the effect cleanup above never runs for this, since
   *    the whole page is torn down instead) and `visibilitychange` → hidden (belt-and-suspenders
   *    for cases `pagehide` doesn't reliably cover, notably some mobile Safari backgrounding;
   *    can also fire on a plain "switched app for a second, came right back") both use
   *    `sendPageRecapBeaconOnLeave` instead — a `navigator.sendBeacon` fire-and-forget call, not
   *    a normal fetch, because the tab really may be gone before a normal request would finish.
   *    See its docstring (src/lib/translate/page-recap.ts) for why that distinction matters: a
   *    plain fetch here — even with `keepalive` — silently loses the recap far more often than
   *    "the LLM call failed" would explain.
   * All three share `maybeSummarizePreviousPageOnLeave`'s in-flight/cache dedupe (the beacon
   * path falls back to it directly for a guest, and for anyone the beacon itself couldn't be
   * queued for), so a duplicate trigger for the same leave/position never pays for a second
   * call. Deliberately keyed only on `appState`, not on activePageIndex/activeReadingContentId:
   * those change on every page turn / book switch, and this must fire only on an actual leave,
   * not per page.
   */
  useEffect(() => {
    if (appState !== "reading") return
    const runRecapBeacon = () => {
      const snapshot = latestReadingSnapshotRef.current
      if (!snapshot) return
      sendPageRecapBeaconOnLeave({
        user: snapshot.user,
        contentId: snapshot.contentId,
        leavingAtPageIndex: snapshot.pageIndex,
        pages: snapshot.pages,
        pageStartSentenceIndices: snapshot.pageStartSentenceIndices,
      })
    }
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") runRecapBeacon()
    }
    window.addEventListener("pagehide", runRecapBeacon)
    document.addEventListener("visibilitychange", onVisibilityChange)
    return () => {
      window.removeEventListener("pagehide", runRecapBeacon)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      const snapshot = latestReadingSnapshotRef.current
      if (!snapshot) return
      void maybeSummarizePreviousPageOnLeave({
        user: snapshot.user,
        contentId: snapshot.contentId,
        leavingAtPageIndex: snapshot.pageIndex,
        pages: snapshot.pages,
        pageStartSentenceIndices: snapshot.pageStartSentenceIndices,
      })
    }
  }, [appState])

  /**
   * Article next-page prefetch: a few seconds after the current page becomes visible, start
   * translating the next one in the background so it's already in TranslationCache by the
   * time the user taps Next — no spinner wait. Reuses the exact same
   * `TranslationCache.loadPage` call goArticleNext makes on demand, so caching/dedup/retry
   * behavior is identical either way; this just kicks it off earlier. The delay is what keeps
   * someone flipping through several pages fast from firing a background call for every page
   * they pass through — the effect (and its pending timer) is torn down and rescheduled every
   * time `articlePageIndex` changes, so only a page the user actually lingers on gets prefetched.
   */
  useEffect(() => {
    if (appState !== "reading" || totalPages === 0) return
    const cache = cacheRef.current
    const nextIdx = articlePageIndex + 1
    if (nextIdx >= totalPages) return
    // Already cached, already errored, or already loading (e.g. a prior prefetch, or the
    // user already hit Next) — nothing to schedule.
    if (cache.getPage(nextIdx) != null) return
    if (cache.getError(nextIdx) != null) return
    if (cache.isLoading(nextIdx)) return

    const timer = window.setTimeout(() => {
      void cache
        .loadPage(nextIdx, pageSourceText(sourcePages[nextIdx]!), translatePageWithUsage)
        .then(bump)
        .catch(bump)
    }, ARTICLE_NEXT_PAGE_PREFETCH_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [appState, articlePageIndex, totalPages, sourcePages, bump, translatePageWithUsage])

  const retryArticlePage = useCallback(() => {
    if (totalPages === 0) return
    rateLimitModalSuppressedRef.current = false
    const i = articlePageIndex
    cacheRef.current.clearPage(i)
    bump()
    void cacheRef.current
      .loadPage(i, pageSourceText(sourcePages[i]!), translatePageWithUsage)
      .then(bump)
      .catch(bump)
  }, [articlePageIndex, sourcePages, totalPages, bump, translatePageWithUsage])

  useEffect(() => {
    const messages: string[] = []
    if (error) messages.push(error)
    /* Failed submit leaves landing + sourcePages + cache errors; reading uses same cache */
    if (totalPages > 0) {
      for (let i = 0; i < totalPages; i++) {
        const m = cacheRef.current.getError(i)
        if (m) messages.push(m)
      }
    }
    const stillHasRateLimit = messages.some(isRateLimitApiMessage)
    if (!stillHasRateLimit) {
      rateLimitModalSuppressedRef.current = false
      setRateLimitMessage(null)
      return
    }
    if (rateLimitModalSuppressedRef.current) return
    const rateMsg = messages.find(isRateLimitApiMessage)
    if (rateMsg) setRateLimitMessage(rateMsg)
  }, [error, appState, totalPages, renderTick, articlePageIndex])

  const dismissRateLimitModal = useCallback(() => {
    setRateLimitMessage(null)
    rateLimitModalSuppressedRef.current = true
  }, [])

  const dismissPlanLimitModal = useCallback(() => {
    setPlanLimitModal(null)
  }, [])

  /** Dev: dismiss rate-limit modal, clear throttled page errors, and retry loads. */
  const devBypassRateLimit = useCallback(() => {
    setRateLimitMessage(null)
    rateLimitModalSuppressedRef.current = true
    setError("")
    const c = cacheRef.current
    const pages = sourcePages
    if (pages.length > 0) {
      for (let i = 0; i < pages.length; i++) {
        const e = c.getError(i)
        if (e && isRateLimitApiMessage(e)) {
          c.clearPage(i)
          void c
            .loadPage(i, pageSourceText(pages[i]!), translatePageWithUsage)
            .then(bump)
            .catch(bump)
        }
      }
    }
    bump()
  }, [sourcePages, bump, translatePageWithUsage])

  const viewportMain =
    "min-h-app flex flex-col max-md:min-h-0 max-md:flex-1 max-md:overflow-hidden overflow-hidden"

  if (
    (authLoading || subscriptionLoading || !accountHomeReady || (!landingArtReady && location.pathname === "/")) &&
    location.pathname !== "/discover"
  ) {
    return (
      <main className="min-h-app bg-transparent flex items-center justify-center max-md:min-h-0 max-md:flex-1 max-md:overflow-hidden">
        <div className="boot-screen" role="status">
          <div className="boot-book" aria-hidden="true">
            <div className="boot-book-page boot-book-page--left" />
            <div className="boot-book-page boot-book-page--right" />
            <div className="boot-book-page boot-book-page--flip" />
            <div className="boot-book-page boot-book-page--flip" />
            <div className="boot-book-page boot-book-page--flip" />
          </div>
          <div className="boot-screen-bar w-24 h-[2px] rounded-full bg-border overflow-hidden" aria-hidden="true">
            <div className="boot-screen-bar-fill h-full w-full rounded-full bg-primary" />
          </div>
          <p className="boot-screen-label">{isSigningIn ? "Logging in…" : "Preparing your read…"}</p>
        </div>
      </main>
    )
  }

  const landingIndexElement = (
    // maxHeight (not just min-h-app's min-height) matches readingHome's <main> below --
    // without a definite height here, mobile's #root/.app-viewport chain only ever sets
    // min-height, so this <main> and everything under it (including LandingScreen's
    // hero/composer column) sizes to its own content instead of the viewport. That left
    // .landing-column's flex-1/min-h-0 shrink rules inert (nothing above them was ever
    // actually shorter than its content), so a tall Continue Reading row + composer could
    // push the composer's toolbar below the fold on a short phone with no way to shrink or
    // scroll to it. A definite height here gives the whole chain something real to shrink
    // against, so the hero can give up space first instead.
    <main className={`min-h-app bg-transparent ${viewportMain}`} style={{ maxHeight: "100dvh" }}>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <LandingScreen
          draftText={typeof landingDraft === "string" ? landingDraft : ""}
          onDraftChange={setLandingDraft}
          onSubmit={handleTextSubmit}
          isLoading={appState === "loading"}
          isOpening={cardOpening != null}
          theme={appTheme}
          displayName={displayName}
          onContinueReading={handleLandingDiscoverOpen}
          onContinueLibraryBook={handleOpenLibraryBook}
        />
      </div>
    </main>
  )

  let readingHome: React.ReactNode = null
  let readingPageLoading = false
  if (appState === "reading") {
    const cache = cacheRef.current
    const articleItems = cache.getPage(articlePageIndex)
    const readSentencesMerged = mergeReconciledPagesToSentences(
      articleItems ? [articleItems] : [],
      articlePageIndex,
    )
    const readSentences = readLayoutMobile
      ? subdivideReadStepsForMobile(readSentencesMerged, READ_MODE_CHARS_PER_STEP_MOBILE)
      : subdivideReadStepsForDesktop(readSentencesMerged)

    let readStepOffset = 0
    for (let p = 0; p < articlePageIndex; p++) {
      const priorItems = cache.getPage(p)
      if (priorItems == null) continue
      const priorMerged = mergeReconciledPagesToSentences([priorItems], p)
      const priorSteps = readLayoutMobile
        ? subdivideReadStepsForMobile(priorMerged, READ_MODE_CHARS_PER_STEP_MOBILE)
        : subdivideReadStepsForDesktop(priorMerged)
      readStepOffset += priorSteps.length
    }
    const articleErrRaw = cache.getError(articlePageIndex)
    const articleErr =
      articleErrRaw && !isRateLimitApiMessage(articleErrRaw) ? friendlyTranslationError(articleErrRaw) : null
    const articleLoading =
      cache.isLoading(articlePageIndex) && articleItems == null && articleErrRaw == null
    readingPageLoading = articleLoading

    const nextIdx = articlePageIndex + 1
    const nextPageOpen = articlePageIndex < totalPages - 1 && !articleLoading
    const nextPageLoading =
      articlePageIndex < totalPages - 1 &&
      cache.isLoading(nextIdx) &&
      cache.getPage(nextIdx) == null &&
      cache.getError(nextIdx) == null

    // Backing up onto a page that was never visited this session (e.g. resuming mid-document —
    // see the initial-page-index logic in handleTextSubmit — jumps straight to the saved page,
    // so nothing before it has been translated yet) needs the same on-demand load-then-advance
    // treatment as going forward, not just a bare index decrement.
    const prevIdx = articlePageIndex - 1
    const prevPageLoading =
      articlePageIndex > 0 &&
      cache.isLoading(prevIdx) &&
      cache.getPage(prevIdx) == null &&
      cache.getError(prevIdx) == null

    // Shared on-demand jump used by Previous, Next, and the "Page X" pager input (see
    // article-content.tsx): load the target page's translation if it isn't cached yet — same
    // pattern the resume-at-saved-page path already uses in handleTextSubmit — then advance.
    // Deliberately does not pre-load anything in between; a jump straight to page 40 costs
    // exactly one page translation, same as any other on-demand page load.
    const goToArticlePage = (target: number) => {
      if (target < 0 || target >= totalPages || target === articlePageIndex) return
      // Free plan: read the first N pages of any book, then prompt to upgrade instead of
      // paging further in — see `freeReadingPagesPerBook` in tiers.ts. `handleTextSubmit`
      // already clamps where a returning free user lands on open; this is what actually stops
      // paging past it (Previous, Next, and the "Page X" jump input all funnel through here).
      const freeReadingPageCap = getTier("free").limits.freeReadingPagesPerBook
      if (isEffectivelyFreeUser && freeReadingPageCap != null && target >= freeReadingPageCap) {
        setPlanLimitModal({
          title: "You've reached your free preview",
          message:
            `Free plan reading is limited to the first ${freeReadingPageCap} pages of any book. ` +
            "Upgrade to keep reading.",
        })
        return
      }
      if (cache.getPage(target) != null || cache.getError(target) != null) {
        setArticlePageIndex(target)
        return
      }
      bump()
      void cache
        .loadPage(target, pageSourceText(sourcePages[target]!), translatePageWithUsage)
        .then(() => {
          setArticlePageIndex(target)
          bump()
        })
        .catch(bump)
    }

    const goArticlePrev = () => {
      if (articlePageIndex <= 0) return
      goToArticlePage(articlePageIndex - 1)
    }

    const goArticleNext = () => {
      if (articlePageIndex >= totalPages - 1 || articleLoading) return
      if (currentEnding?.lastPage === articlePageIndex && !lookBack) {
        setChapterEndPage(articlePageIndex)
        return
      }
      setEnterFrom(null)
      goToArticlePage(articlePageIndex + 1)
    }

    const continueFromChapterEnd = () => {
      setEnterFrom(1)
      goToArticlePage(articlePageIndex + 1)
    }

    const backFromChapterEnd = () => {
      setEnterFrom(-1)
      setChapterEndPage(null)
      // Read mode mounts afresh: land on the page's last step, where the reader was.
      setReadEnterLastStepNonce((n) => n + 1)
    }

    const showingEnding = chapterEndPage === articlePageIndex ? currentEnding : undefined

    const goToArticlePageInput = (page1Based: number) => {
      goToArticlePage(page1Based - 1)
    }

    // A mention opens in Article mode, where the whole page and the name on it are in view.
    const openMention = (target: number, name: string, readStep: number | null = null) => {
      startLookBack(target, name, readStep)
      if (target === articlePageIndex) {
        if (readStep != null) setReadReturn({ pageIndex: articlePageIndex, step: readStep })
        setViewMode("article")
        return
      }
      const open = () => {
        const now = currentPageRef.current
        if (now.contentId !== activeReadingContentId || now.pageIndex !== articlePageIndex) return
        setViewMode("article")
        setArticlePageIndex(target)
        bump()
      }
      if (cache.getPage(target) != null || cache.getError(target) != null) return open()
      // A failed page still opens: it shows the error with a retry, and the way back.
      void cache
        .loadPage(target, pageSourceText(sourcePages[target]!), translatePageWithUsage)
        .then(open, open)
    }

    const returnToPlace = () => {
      if (!lookBack) return
      if (lookBack.readStep != null) {
        setReadReturn({ pageIndex: lookBack.from, step: lookBack.readStep })
        setViewMode("read")
      }
      goToArticlePage(lookBack.from)
    }

    const goReadPrevArticlePage = () => {
      if (articlePageIndex <= 0) return
      if (cache.getPage(prevIdx) != null || cache.getError(prevIdx) != null) {
        setReadEnterLastStepNonce((n) => n + 1)
        setArticlePageIndex((p) => p - 1)
        return
      }
      bump()
      void cache
        .loadPage(prevIdx, pageSourceText(sourcePages[prevIdx]!), translatePageWithUsage)
        .then(() => {
          setReadEnterLastStepNonce((n) => n + 1)
          setArticlePageIndex((p) => p - 1)
          bump()
        })
        .catch(bump)
    }

    const readNextPageErrorRaw =
      articlePageIndex < totalPages - 1 ? cache.getError(nextIdx) : undefined
    const readNextPageError =
      readNextPageErrorRaw && !isRateLimitApiMessage(readNextPageErrorRaw)
        ? readNextPageErrorRaw
        : null

    const retryReadNextPage = () => {
      if (nextIdx >= totalPages) return
      rateLimitModalSuppressedRef.current = false
      cache.clearPage(nextIdx)
      void cache
        .loadPage(nextIdx, pageSourceText(sourcePages[nextIdx]!), translatePageWithUsage)
        .then(bump)
        .catch(bump)
    }

    const hasSentences = readSentences.length > 0

    readingHome = (
      // fallback={null}, not a spinner: the reading chunk is preloaded the moment a
      // translation starts (see preloadReadingSurface below), so by the time this renders
      // it has been in cache for the whole length of the loading overlay. A spinner here
      // would only ever be a second loading indicator stacked on top of that one.
      <Suspense fallback={null}>
        <main
          className={`reading-page min-h-app bg-background ${viewportMain}`}
          style={{ maxHeight: "100dvh" }}
        >
          <div className="shrink-0">
            <ReadingHeader
              mode={viewMode}
              onModeChange={(mode) => {
                setEnterFrom(null)
                setViewMode(mode)
              }}
              onBack={handleBack}
              theme={readingTheme}
              onThemeChange={setReadingTheme}
              hoverTtsEnabled={hoverTtsEnabled}
              onHoverTtsChange={setHoverTtsEnabled}
              visible={toolbarVisible}
              freeEbookPreview={freeEbookPreview}
            />
          </div>
          <div
            data-testid="reading-surface"
            className={`flex min-h-0 flex-1 flex-col overflow-x-hidden max-md:overflow-hidden md:overflow-y-auto${openedFromCard ? "" : " animate-fade-in-up"}`}
            onClick={handleReadingSurfaceTap}
          >
            {showingEnding ? (
              <ChapterEnd
                ending={showingEnding}
                languageLabel={LEARNING_LANGUAGE_LABEL[getStoredLanguageLearningPreferences().learning]}
                bookTitle={activeReadingTitle}
                percentThrough={Math.round(((articlePageIndex + 1) / totalPages) * 100)}
                chapterText={sourcePages
                  .slice(showingEnding.startPage, showingEnding.lastPage + 1)
                  .map(pageSourceText)
                  .join(" ")}
                nextLoading={nextPageLoading}
                onContinue={continueFromChapterEnd}
                onBack={backFromChapterEnd}
              />
            ) : viewMode === "article" && totalPages > 0 ? (
              <div className="flex w-full min-h-0 flex-1 flex-col">
                <ArticleContent
                  items={articleItems}
                  loading={articleLoading}
                  errorMessage={articleErr ?? null}
                  errorDetail={articleErrRaw ?? null}
                  onRetry={articleErr ? retryArticlePage : undefined}
                  pageKey={articlePageIndex}
                  hoverTtsEnabled={hoverTtsEnabled}
                  findCharacter={findCharacter}
                  onOpenMention={openMention}
                  enterFrom={enterFrom}
                  highlightName={highlightName}
                  bookTitle={activeReadingTitle}
                  runningHeadHidden={toolbarVisible}
                  topFillPaddingPx={pageTopFillPaddingPx[articlePageIndex]}
                  pagination={
                    totalPages > 1
                      ? {
                          pageIndex: articlePageIndex,
                          pageCount: totalPages,
                          onPrevious: goArticlePrev,
                          onNext: goArticleNext,
                          onJumpToPage: goToArticlePageInput,
                          nextPageLoading,
                          nextPageOpen,
                          prevPageLoading,
                        }
                      : null
                  }
                />
              </div>
            ) : hasSentences ? (
              <div className="flex w-full min-h-0 flex-1 flex-col">
                <ReadMode
                  readingSessionKey={readingSessionId}
                  readPageKey={articlePageIndex}
                  readStepOffset={readStepOffset}
                  enterAtLastStepNonce={readEnterLastStepNonce}
                  lastConsumedEnterNonce={readLastConsumedEnterNonce}
                  onConsumeEnterLastStep={consumeReadEnterLastStep}
                  sentences={readSentences}
                  articlePageIndex={articlePageIndex}
                  totalPages={totalPages}
                  onRequestNextArticlePage={goArticleNext}
                  onRequestPrevArticlePage={goReadPrevArticlePage}
                  nextPageLoading={nextPageLoading}
                  nextPageOpen={nextPageOpen}
                  nextPageError={readNextPageError}
                  onRetryNextPage={readNextPageError ? retryReadNextPage : undefined}
                  prevPageLoading={prevPageLoading}
                  hoverTtsEnabled={hoverTtsEnabled}
                  findCharacter={findCharacter}
                  onOpenMention={openMention}
                  enterFrom={enterFrom}
                  initialStep={readReturn?.pageIndex === articlePageIndex ? readReturn.step : 0}
                />
              </div>
            ) : totalPages > 0 ? (
              <div className="flex w-full min-h-0 flex-1 flex-col">
                <ArticleContent
                  items={articleItems}
                  loading={articleLoading}
                  errorMessage={articleErr ?? null}
                  errorDetail={articleErrRaw ?? null}
                  onRetry={articleErr ? retryArticlePage : undefined}
                  pageKey={articlePageIndex}
                  hoverTtsEnabled={hoverTtsEnabled}
                  findCharacter={findCharacter}
                  onOpenMention={openMention}
                  enterFrom={enterFrom}
                  highlightName={highlightName}
                  bookTitle={activeReadingTitle}
                  runningHeadHidden={toolbarVisible}
                  topFillPaddingPx={pageTopFillPaddingPx[articlePageIndex]}
                  pagination={null}
                />
              </div>
            ) : null}
          </div>
          <FirstReadTip suppressed={!!recapNote || !!lookBack} />
          {lookBack && (
            // Its own boundary: loading the note must not blank out the page being read.
            <Suspense fallback={null}>
              <LookBackNote lookBack={lookBack} onReturn={returnToPlace} onStay={stayHere} />
            </Suspense>
          )}
        </main>
      </Suspense>
    )
  }

  const openingPageWords =
    cardOpening && appState === "reading" && sourcePages[articlePageIndex]
      ? {
          text: pageSourceText(sourcePages[articlePageIndex]),
          pageIndex: articlePageIndex,
          topFillPaddingPx: pageTopFillPaddingPx[articlePageIndex],
        }
      : null

  return (
    <>
      {appState === "loading" && <LoadingOverlay kind={loadingOverlayKind} />}
      {cardOpening && (
        <CardOpenEffect
          opening={cardOpening}
          pageWords={openingPageWords}
          holding={readingPageLoading}
          onGone={clearCardOpening}
        />
      )}
      {error && (
        // Global (not scoped to the landing route): a translation can now fail while
        // initiated from a non-landing screen (e.g. Discover) without having navigated away,
        // so this needs to surface no matter which screen is current.
        <AppErrorModal message={error} detail={errorDetail} onDismiss={() => setError("")} />
      )}
      {appState === "reading" && recapNote && (
        <Suspense fallback={null}>
          <PreviouslyNote summary={recapNote.summary} onDismiss={dismissRecapNote} />
        </Suspense>
      )}
      {!IS_LOCAL_DEV && subscriptionVerified && isLapsed && !popupDismissed && (
        <SubscriptionLapsedModal
          onDismiss={dismissLapsedModalAndGoHome}
          onDismissForUpgrade={dismissPopup}
        />
      )}
      <GuestSignupModal open={guestSignupOpen} onClose={() => setGuestSignupOpen(false)} />
      <OtherLanguageBookDialog
        book={otherLanguageBook}
        onSwitch={switchLanguageAndOpenBook}
        onCancel={() => setOtherLanguageBook(null)}
      />
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/upgrade" element={<UpgradePage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route
            element={
              <LandingShellLayout
                theme={appTheme}
                onThemeChange={setReadingTheme}
                displayName={displayName}
                sidebarDisabled={appState === "loading"}
                readingActive={appState === "reading"}
                onExitReading={handleExitReadingToHome}
              />
            }
          >
            <Route index element={appState === "reading" ? readingHome : landingIndexElement} />
            <Route
              path="discover"
              element={<DiscoverPage onStartReading={handleDiscoverStartReading} />}
            />
            <Route
              path="library"
              element={
                <LibraryPage
                  onStartReading={handleOpenLibraryBook}
                  onStartDiscoverReading={handleDiscoverStartReading}
                />
              }
            />
            <Route path="words" element={<WordsPage />} />
            <Route path="words/practice" element={<WordsPracticePage />} />
            <Route path="learn" element={<LearnPage />} />
            <Route path="learn/conjugation" element={<LearnConjugationPage />} />
            <Route path="learn/write" element={<LearnWritePage />} />
            <Route path="learn/lessons" element={<LearnLessonsPage />} />
            <Route path="learn/lessons/:lessonId" element={<LearnLessonPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      {(rateLimitMessage || planLimitModal) && (
        <RateLimitModal
          message={rateLimitMessage ?? planLimitModal!.message}
          onDismiss={
            rateLimitMessage
              ? dismissRateLimitModal
              : dismissPlanLimitModal
          }
          title={
            planLimitModal && !rateLimitMessage
              ? planLimitModal.title
              : undefined
          }
          showProviderHint={!planLimitModal || !!rateLimitMessage}
          extraFooter={
            planLimitModal && !rateLimitMessage && (
              <p className="mt-4 text-sm text-muted-foreground">
                <Link
                  to="/upgrade"
                  onClick={() => {
                    recordLandingEvent("limit_upgrade_tapped")
                    dismissPlanLimitModal()
                  }}
                  className="font-medium text-primary underline underline-offset-2 hover:opacity-90"
                >
                  View upgrade options
                </Link>
                <span className="mx-1.5 text-border">·</span>
                <Link
                  to="/settings?tab=billing"
                  onClick={dismissPlanLimitModal}
                  className="font-medium text-primary underline underline-offset-2 hover:opacity-90"
                >
                  Billing & usage
                </Link>
              </p>
            )
          }
          devBypass={
            IS_LOCAL_DEV && rateLimitMessage
              ? devBypassRateLimit
              : undefined
          }
        />
      )}
    </>
  )
}
