"use client"

import { useEffect, useMemo, useState, type ReactNode } from "react"
import type { User } from "@supabase/supabase-js"
import { ResumeCards, ResumeCardsSkeleton } from "@/components/landing/resume-cards"
import { fetchDiscoverCatalog, readCachedDiscoverItems } from "@/lib/discover/discover-catalog"
import { buildContinueReadingItems } from "@/lib/discover/continue-reading"
import {
  hasContinueReadingCount,
  readContinueReadingCount,
  writeContinueReadingCount,
} from "@/lib/storage/continue-reading-count"
import {
  readCachedLibraryBooks,
  readCachedLibraryCovers,
  writeCachedLibraryBooks,
} from "@/lib/storage/epub-library-cache"
import type { LibraryEpub } from "@/lib/storage/epub-library"
import {
  MAX_CONTINUE_READING_ITEMS,
  MAX_MOBILE_CONTINUE_READING_ITEMS,
  fetchSessionLibraryCovers,
  fetchSessionLibraryListing,
  readSessionLibraryCovers,
  readSessionLibraryListing,
} from "@/lib/storage/continue-reading-library"
import { getRecentlyViewedProgress } from "@/lib/storage/reading-progress-storage"
import { ensureCloudReadingProgressPulled, hasPulledCloudReadingProgress } from "@/lib/storage/reading-progress-sync"
import { readSavedSentences } from "@/lib/storage/book-layout-cache"
import { resumeLineFromSentences } from "@/lib/reading/resume-line"
import { useViewport } from "@/contexts/viewport-context"
import { useLanguageLearningPreferences } from "@/hooks/use-language-learning-preferences"
import type { ContentItem } from "@/lib/discover/content-data"

// MAX_CONTINUE_READING_ITEMS (4) on desktop: the last book as one wide card, up to three more
// stacked beside it. MAX_MOBILE_CONTINUE_READING_ITEMS (2) on phones: the same wide card with one
// more under it. See .resume-cards in index.css. Both live in continue-reading-library.ts because its
// pre-mount warm-up needs them to know which covers to fetch.

/**
 * How many raw "recently viewed" entries to pull before matching them against the Discover
 * catalog / library listing and capping at MAX_CONTINUE_READING_ITEMS -- wider than the cap so
 * an entry for since-removed Discover content or a deleted library book (skipped by
 * buildContinueReadingItems) doesn't shrink the row below 4 when older, still-valid entries
 * exist further back.
 */
const RECENT_LOOKBACK_ITEMS = 25

/** Longest the row will hold its placeholders waiting for a source that may never answer. */
const SETTLE_TIMEOUT_MS = 2500

interface UseLandingContinueReadingOptions {
  user: User | null
  onContinue: (content: ContentItem, card: HTMLElement) => void
  /** Resumes a personal upload -- same onStartReading/handleLibraryStartReading pipeline used by
   *  the Library page's own cards (see src/App.tsx), so a book opened from here behaves
   *  identically to one opened from /library. */
  onOpenLibraryBook: (book: LibraryEpub, card: HTMLElement) => Promise<void> | void
  /**
   * Rendered instead when there's no reading history yet, or the Discover catalog hasn't
   * loaded (e.g. a brand-new session before the background prefetch lands) — the sample
   * excerpt this row normally sits in place of, passed in by landing-screen.tsx so this
   * component owns the empty/fallback decision instead of duplicating it in the caller.
   */
  fallback: ReactNode
  /** Mobile counterpart of `fallback`, rendered in the mobile row's slot above the composer. */
  mobileFallback?: ReactNode
}

/**
 * "Continue Reading" section — one data fetch, two renderings so mobile and desktop don't each
 * fire their own catalog/library/progress calls. Shows the reader's most recently-viewed content
 * with a rough "how far in" indicator. Sources from both the Discover catalog and the reader's
 * own uploaded library (src/lib/storage/epub-library.ts), interleaved by actual last-read
 * recency rather than always showing Discover items first -- see buildContinueReadingItems.
 *
 * Viewport detection happens in main.jsx (before React mounts) to determine which rendering to
 * use on first paint without flicker. This replaces the previous approach of rendering both
 * mobile and desktop rows in the DOM and hiding one with CSS.
 */
export function useLandingContinueReading({
  user,
  onContinue,
  onOpenLibraryBook,
  fallback,
  mobileFallback = null,
}: UseLandingContinueReadingOptions): { mobileRow: ReactNode; desktopRow: ReactNode; isFirstVisit: boolean } {
  const { isMobile } = useViewport()
  const { learning } = useLanguageLearningPreferences()
  const [catalog, setCatalog] = useState<ContentItem[]>(() => readCachedDiscoverItems() ?? [])
  // This session's in-memory listing (continue-reading-library.ts) wins over the localStorage
  // copy: it came from the network moments ago -- usually the pre-mount warm-up in main.jsx,
  // which runs while the loading bar is still up. It's listed without covers (they're what
  // made the listing slow); those arrive separately into `covers`, for just the shown books.
  const [sessionLibrary] = useState(() => readSessionLibraryListing(user))
  const [libraryBooks, setLibraryBooks] = useState<LibraryEpub[]>(
    () => sessionLibrary ?? readCachedLibraryBooks(user) ?? [],
  )
  /** Known covers by book id (null = the book has none): the ones last visit cached, plus
   *  whatever this session has fetched. A shown book missing from here gets fetched below. */
  const [covers, setCovers] = useState<ReadonlyMap<string, string | null>>(() => {
    const known = readCachedLibraryCovers(user)
    for (const [id, cover] of readSessionLibraryCovers(user)) known.set(id, cover)
    return known
  })
  // The row can't know how many cards it will have until both sources have answered, so until
  // then it reserves however many it held last time (see continue-reading-count.ts). Either
  // half starts settled when its cache was warm enough to seed the state above.
  const [libraryLoaded, setLibraryLoaded] = useState(
    () => sessionLibrary !== null || readCachedLibraryBooks(user) !== null,
  )
  /** Distinct from `libraryLoaded`, which a warm cache satisfies — only the network refreshes the cache. */
  const [libraryLoadedFromNetwork, setLibraryLoadedFromNetwork] = useState(sessionLibrary !== null)
  const [catalogLoaded, setCatalogLoaded] = useState(() => readCachedDiscoverItems() !== null)
  /**
   * Both sources answered from cache before first paint, so what the row computes now is a
   * complete answer rather than a partial one — the thing the settle gate below exists to
   * avoid showing. It may still be one sync behind, but cloud progress is merged *into*
   * localStorage (see mergeCloudProgress), so local history already carries everything the
   * cloud knew at the last visit; a pending pull can only add reading done elsewhere since.
   * That's real data arriving, not the row churning through half-built states.
   */
  const [warmStart] = useState(
    () =>
      (sessionLibrary !== null || readCachedLibraryBooks(user) !== null) &&
      readCachedDiscoverItems() !== null,
  )
  // Keyed on the user id rather than read once: the session is normally restored from
  // localStorage before first paint, but when it isn't, a one-shot read here would have
  // reserved the guest bucket's count for a signed-in reader.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const reservedCount = useMemo(() => readContinueReadingCount(user), [user?.id])
  /** A real account this device has never shown a home page for: "no books here" means "not
   *  known yet", not "new reader", until every source has answered. */
  const unknownAccount = useMemo(
    () => user != null && user.is_anonymous !== true && !hasContinueReadingCount(user),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user?.id],
  )
  // Bumped once cloud-synced progress (see reading-progress-sync.ts) has been merged into the
  // localStorage cache below, so this row also reflects progress made on another device
  // instead of only whatever this browser already knew about.
  const [syncVersion, setSyncVersion] = useState(0)

  useEffect(() => {
    let cancelled = false
    // Same fetchDiscoverCatalog() Discover's own page and App.tsx's background prefetch call
    // (see discover-catalog.ts) — shares the in-flight/localStorage cache rather than firing
    // a separate request, and keeps this row's covers/titles fresh once it resolves.
    void fetchDiscoverCatalog().then((result) => {
      if (cancelled) return
      if ("items" in result) setCatalog(result.items)
      // Settled either way — a failed catalog fetch must still release the placeholder,
      // or a reader whose row is all library books would sit on skeletons forever.
      setCatalogLoaded(true)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    // Joins the pre-mount warm-up's request if it's still in flight (see main.jsx).
    void fetchSessionLibraryListing(user).then((books) => {
      if (cancelled) return
      setLibraryBooks(books)
      setLibraryLoaded(true)
      setLibraryLoadedFromNetwork(true)
    })
    return () => {
      cancelled = true
    }
  }, [user])

  const [progressSynced, setProgressSynced] = useState(() => hasPulledCloudReadingProgress(user))

  useEffect(() => {
    let cancelled = false
    void ensureCloudReadingProgressPulled(user).then(() => {
      if (cancelled) return
      setSyncVersion((n) => n + 1)
      setProgressSynced(true)
    })
    return () => {
      cancelled = true
    }
  }, [user])

  // All three sources swallow their own errors, so they settle even offline — but a request
  // that never returns at all (a stalled mobile connection) would otherwise leave the row on
  // placeholders indefinitely. Past this point, show whatever has arrived: stale beats stuck.
  const [settleTimedOut, setSettleTimedOut] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setSettleTimedOut(true), SETTLE_TIMEOUT_MS)
    return () => clearTimeout(id)
  }, [])

  const booksWithCovers = useMemo(
    () => libraryBooks.map((book) => ({ ...book, coverImage: covers.get(book.id) ?? book.coverImage })),
    [libraryBooks, covers],
  )

  const items = useMemo(() => {
    if (catalog.length === 0 && booksWithCovers.length === 0) return []
    const recent = getRecentlyViewedProgress(user, RECENT_LOOKBACK_ITEMS)
    return buildContinueReadingItems(recent, catalog, booksWithCovers, MAX_CONTINUE_READING_ITEMS, learning)
    // `syncVersion` isn't read above -- it's a deliberate recompute trigger so this memo
    // reruns once cloud-synced progress has landed in localStorage (see the effect above).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [catalog, booksWithCovers, user, syncVersion, learning])

  // Covers for the library books this viewport actually shows and we don't have yet -- the
  // warm-up has usually fetched them already, in which case this joins or reuses its request.
  const visibleCount = isMobile ? MAX_MOBILE_CONTINUE_READING_ITEMS : MAX_CONTINUE_READING_ITEMS
  const missingCoverIds = items
    .slice(0, visibleCount)
    .flatMap((item) => (item.kind === "library" && !covers.has(item.book.id) ? [item.book.id] : []))
  const missingCoverKey = missingCoverIds.join(",")
  useEffect(() => {
    if (!missingCoverKey) return
    let cancelled = false
    void fetchSessionLibraryCovers(user, missingCoverKey.split(",")).then((fetched) => {
      if (cancelled) return
      setCovers((prev) => new Map([...prev, ...fetched]))
    })
    return () => {
      cancelled = true
    }
  }, [missingCoverKey, user])

  // Progress saved before the stopping sentence was recorded: recover it from the book's saved
  // page layout, if this browser has one.
  const lead = items[0]
  const leadId = lead ? (lead.kind === "discover" ? lead.content.id : lead.book.id) : null
  const lookupIndex = lead && !lead.resumeLine ? lead.sentenceIndex : null
  const lookupKey = user && leadId && lookupIndex != null ? `${user.id}:${leadId}:${lookupIndex}` : null
  const [recovered, setRecovered] = useState<{ key: string; line: string } | null>(null)
  useEffect(() => {
    if (!lookupKey || !user || !leadId || lookupIndex == null) return
    let cancelled = false
    void readSavedSentences(user.id, leadId, lookupIndex, 4).then((sentences) => {
      if (!cancelled) setRecovered({ key: lookupKey, line: resumeLineFromSentences(sentences) })
    })
    return () => {
      cancelled = true
    }
  }, [lookupKey, user, leadId, lookupIndex])
  const savedLine = recovered && recovered.key === lookupKey ? recovered.line : null

  // Every source has answered. Until they all have, the row must not render what it has so
  // far: the three disagree about both membership and order while they land, and mobile shows
  // only two cards, so each partial answer visibly swapped a book out — catalog cache alone,
  // then the library listing displacing it, then cloud progress reordering the result.
  // Covers count too on a cold start, so a card doesn't land with its placeholder art and then
  // swap in the real cover a beat later. Not on a warm start: the cache normally carries the
  // row's covers, and when it couldn't (a full localStorage), a card showing placeholder art
  // for a moment beats holding the whole row on skeletons for the network.
  const ready =
    warmStart ||
    (libraryLoaded && catalogLoaded && progressSynced && missingCoverIds.length === 0) ||
    settleTimedOut
  // Latched: once shown, a book arriving later (e.g. from cloud progress) whose cover isn't in
  // yet must not flip the whole row back to placeholders.
  const [everReady, setEverReady] = useState(false)
  if (ready && !everReady) setEverReady(true)
  const resolved = ready || everReady

  const allAnswered = libraryLoaded && catalogLoaded && progressSynced

  // Record what the next visit should reserve. In an effect, not in render: this writes to
  // localStorage, and render runs twice under StrictMode. An empty row only counts once every
  // source has answered: a timed-out 0 would make the next visit greet a reader as brand new.
  useEffect(() => {
    if (resolved && (items.length > 0 || allAnswered)) writeContinueReadingCount(user, items.length)
  }, [resolved, allAnswered, items.length, user])

  // Cache the listing only once the network has answered — seeding it from its own cache would
  // pin a deleted book forever. Covers ride along only for the books on the row, which is all
  // first paint needs and keeps a 450k data URL per book out of a ~5MB budget.
  useEffect(() => {
    if (!libraryLoadedFromNetwork) return
    const shownIds = new Set(
      items.flatMap((item) => (item.kind === "library" ? [item.book.id] : [])),
    )
    writeCachedLibraryBooks(user, libraryBooks, covers, shownIds)
  }, [libraryLoadedFromNetwork, libraryBooks, covers, items, user])

  // Nothing read yet (or, before the sources answer, nothing remembered from a last visit): the
  // landing page shows a first-visit layout (a demo) instead of the reader's workspace.
  // The demo is also what a signed-out visitor sees, so for an account new to this device it has
  // to wait for a real answer: showing it on a guess looked like the sign-in hadn't worked.
  const isFirstVisit =
    items.length === 0 && (unknownAccount ? allAnswered : resolved || reservedCount === 0)

  // Still answering: hold placeholders rather than show a partial, unstable answer. With no
  // remembered count there is nothing to promise, so a first-ever visit falls through to the
  // fallback below rather than flashing placeholders at a reader who may have no history.
  if (!resolved && reservedCount === 0) return { ...(isMobile ? { mobileRow: mobileFallback, desktopRow: null } : { mobileRow: null, desktopRow: fallback }), isFirstVisit }

  const wrap = (cards: ReactNode, busy = false) =>
    isMobile
      ? {
          isFirstVisit,
          // No "Continue reading" label on mobile: it stacked a second line of small caps right
          // under the greeting, and these are the reader's own books, recognized on sight.
          // Caller renders this as a sibling of the composer form, inside their shared flex wrapper
          // (see landing-screen.tsx) -- order-1 puts it above the composer (order-3).
          mobileRow: (
            <div className="continue-reading-mobile w-full order-1" aria-busy={busy || undefined}>
              {cards}
            </div>
          ),
          desktopRow: null,
        }
      : {
          isFirstVisit,
          mobileRow: null,
          // Desktop: sits where the sample excerpt normally does, below the composer.
          desktopRow: (
            <div className="continue-reading w-full order-3 md:order-3 mt-0 md:mt-1" aria-busy={busy || undefined}>
              <p className="sample-excerpt-label text-center">Continue reading</p>
              {cards}
            </div>
          ),
        }

  if (!resolved) return wrap(<ResumeCardsSkeleton count={Math.min(reservedCount, visibleCount)} />, true)

  if (items.length === 0) return { ...(isMobile ? { mobileRow: mobileFallback, desktopRow: null } : { mobileRow: null, desktopRow: fallback }), isFirstVisit }

  return wrap(
    <ResumeCards
      items={items.slice(0, visibleCount)}
      resumeLine={items[0]!.resumeLine ?? savedLine}
      onContinue={onContinue}
      onOpenLibraryBook={onOpenLibraryBook}
    />,
  )
}
