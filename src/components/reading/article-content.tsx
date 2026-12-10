"use client"

import {
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useMemo,
  useRef,
  type SetStateAction,
} from "react"
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react"
import { TextChunk } from "@/components/reading/text-chunk"
import { canShowDropCap } from "@/lib/reading/drop-cap"
import { markSectionHeadings } from "@/lib/reading/section-heading"
import {
  gapBetweenReconciledChunks,
  looksLikeLineBreakHeavySource,
  opensMidParagraph,
  PARAGRAPH_BREAK_MARKER,
  type ReconciledChapter,
  type ReconciledChunk,
  type ReconciledItem,
  type ReconciledText,
} from "@/lib/translate"
import {
  getChunkIdFromPointerClientXY,
  useChunkTouchExploration,
} from "@/hooks/use-chunk-touch-exploration"
import { useExplorationDoubleTapLiftSuppress } from "@/hooks/use-exploration-double-tap-suppress"
import { useMediaQuery } from "@/hooks/use-media-query"
import { sentenceAround, type SavedWordDraft } from "@/lib/saved-words"
import { useSavedWords } from "@/hooks/use-saved-words"
import { chunkTextForWordDisplay } from "@/lib/translate/chunk-text"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { READING_CONTENT_TOP_MOBILE_REM } from "@/lib/reading/reading-layout"
import { resolvePageJumpTarget } from "@/lib/reading/page-jump"
import { DetailsBoxLazy } from "@/components/reading/details-box-lazy"
import { useChunkDetails } from "@/hooks/use-chunk-details"
import { useLandingShellNewChat } from "@/components/landing/landing-shell-layout"
import { AppErrorModal } from "@/components/app-error-modal"
import { MobileReadingEdgeTurn } from "@/components/reading/mobile-reading-edge-turn"
import { useReadingPageEnterAnimation } from "@/hooks/use-reading-page-enter"
import {
  cancelHoverSpeech,
  speakHoverChunk,
  speechUnlockForTouchGesture,
} from "@/lib/reading/hover-tts"

export type ArticlePaginationState = {
  pageIndex: number
  pageCount: number
  onPrevious: () => void
  onNext: () => void
  /** Next page is in flight after user chose Next (spinner on control until advance). */
  nextPageLoading: boolean
  /** User can request the next page (current page ready; load runs on Next if not cached). */
  nextPageOpen: boolean
  /** Previous page is in flight after user chose Previous (uncached — e.g. paging back on resumed content). */
  prevPageLoading?: boolean
  /** Jump straight to a 1-based page number (see the "Page X" input below) — same on-demand load as Previous/Next. */
  onJumpToPage: (page1Based: number) => void
}

interface ArticleContentProps {
  items: ReconciledItem[] | null
  loading?: boolean
  errorMessage?: string | null
  onRetry?: () => void
  pagination?: ArticlePaginationState | null
  pageKey?: number
  /** When true, speak the Spanish chunk under the pointer (Web Speech API). */
  hoverTtsEnabled?: boolean
  /** Title of the book/piece being read (Discover item or Library book) — shown at the top of
   * the page in article mode. Null/omitted for a plain pasted-text reading, which has no title. */
  bookTitle?: string | null
  /** Mobile only: fade the running head out while the reading toolbar (which sits in the same
   * strip) is showing. Desktop keeps the title in flow below the toolbar, so it's unaffected. */
  runningHeadHidden?: boolean
  /** Desktop vertical-fill polish (see measurePageTopFillPaddingPx): extra top padding, in px,
   * for a page whose content doesn't fill the box — nudges it down a little instead of always
   * sitting flush against the top with a large empty gap below. 0/undefined on mobile and for a
   * page that already mostly fills the box. Purely cosmetic; never affects whether content fits
   * (pagination already guarantees that by construction). */
  topFillPaddingPx?: number
}

const CHUNK_HOVER_GAP_CLEAR_MS = 90

function articleChunkTextByNumericId(
  items: ReconciledItem[],
  id: number,
): string | null {
  let cid = 0
  for (const it of items) {
    if (it.type !== "chunk") continue
    if (cid === id) return it.chunk
    cid++
  }
  return null
}

type ArticleFlowItem = ReconciledText | ReconciledChunk

/** One rendered node inside a paragraph: same item, tagged with a stable React key (a "text" item
 * split at a {@link PARAGRAPH_BREAK_MARKER} yields more than one entry from the same source item). */
type ArticleParagraphEntry = { key: string; item: ArticleFlowItem }

type ArticleParagraphBlock =
  | { kind: "chapter"; key: string; item: ReconciledChapter }
  | { kind: "paragraph"; key: string; entries: ArticleParagraphEntry[] }

/**
 * Group a page's flat `items` into paragraph blocks so prose can render a visible paragraph break
 * (a new indented line, matching the drop-cap/indent convention below) instead of running every
 * paragraph together — see the "Prose loses paragraph breaks" board card.
 *
 * A "text" gap item carries {@link PARAGRAPH_BREAK_MARKER} exactly where `splitSourceIntoSentences`
 * put it (see page-split.ts): nothing else in the pipeline inserts that character, so splitting on
 * it is splitting exactly where the source had a paragraph break. Never called for verse/lyrics —
 * those never get the marker in the first place (splitSourceIntoSentences returns them as one
 * untouched segment) and keep their own line-break rendering below.
 */
function groupItemsIntoParagraphBlocks(items: ReconciledItem[]): ArticleParagraphBlock[] {
  const blocks: ArticleParagraphBlock[] = []
  let current: ArticleParagraphEntry[] = []

  const flushParagraph = () => {
    if (current.length === 0) return
    blocks.push({ kind: "paragraph", key: `para-${blocks.length}`, entries: current })
    current = []
  }

  items.forEach((item, i) => {
    if (item.type === "chapter") {
      flushParagraph()
      blocks.push({ kind: "chapter", key: `chap-${i}`, item })
      return
    }
    if (item.type === "text" && item.text.includes(PARAGRAPH_BREAK_MARKER)) {
      const parts = item.text.split(PARAGRAPH_BREAK_MARKER)
      parts.forEach((part, pi) => {
        if (pi > 0) flushParagraph()
        if (part) current.push({ key: `item-${i}-${pi}`, item: { type: "text", text: part } })
      })
      return
    }
    current.push({ key: `item-${i}`, item })
  })
  flushParagraph()
  return blocks
}

export function ArticleContent({
  items,
  loading = false,
  errorMessage = null,
  onRetry,
  pagination = null,
  pageKey = 0,
  hoverTtsEnabled = false,
  bookTitle = null,
  runningHeadHidden = false,
  topFillPaddingPx = 0,
}: ArticleContentProps) {
  const [errorModalDismissed, setErrorModalDismissed] = useState(false)
  // Reset during render (not in an effect) when the page or error changes, so a new error is
  // never painted for a frame as already-dismissed.
  const [dismissResetKey, setDismissResetKey] = useState({ pageKey, errorMessage })
  if (dismissResetKey.pageKey !== pageKey || dismissResetKey.errorMessage !== errorMessage) {
    setDismissResetKey({ pageKey, errorMessage })
    setErrorModalDismissed(false)
  }

  /** "Page X" pager label doubles as a jump-to-page input — see the footer below. */
  const [pageJumpEditing, setPageJumpEditing] = useState(false)
  const [pageJumpValue, setPageJumpValue] = useState("")
  const pageJumpInputRef = useRef<HTMLInputElement>(null)
  // Leaving edit mode whenever the page actually changes covers both a successful jump and
  // Previous/Next while editing — always land back on the plain "Page X" label.
  const [pageJumpResetKey, setPageJumpResetKey] = useState(pageKey)
  if (pageJumpResetKey !== pageKey) {
    setPageJumpResetKey(pageKey)
    setPageJumpEditing(false)
  }
  useEffect(() => {
    if (!pageJumpEditing) return
    pageJumpInputRef.current?.focus()
    pageJumpInputRef.current?.select()
  }, [pageJumpEditing])
  const commitPageJump = useCallback(() => {
    setPageJumpEditing(false)
    if (!pagination) return
    const target = resolvePageJumpTarget(pageJumpValue, pagination.pageCount)
    if (target != null && target !== pagination.pageIndex + 1) pagination.onJumpToPage(target)
  }, [pageJumpValue, pagination])

  const [exploringChunkId, setExploringChunkId] = useState<number | null>(null)
  const [pinnedChunkId, setPinnedChunkId] = useState<number | null>(null)
  const [menuOnlyChunkId, setMenuOnlyChunkId] = useState<number | null>(null)
  /** What the details sheet's Save button stores for the word being looked at. */
  const [detailsSaveDraft, setDetailsSaveDraft] = useState<SavedWordDraft | null>(null)
  const { isSaved: isWordSaved } = useSavedWords()
  const chunkDetails = useChunkDetails()
  const { sidebarInsetPx } = useLandingShellNewChat()
  const [tooltipPointer, setTooltipPointer] = useState<{ x: number; y: number } | null>(null)
  const tooltipFollowRef = useRef<{ x: number; y: number } | null>(null)
  const followTooltipPlaceRef = useRef<((x: number, y: number) => void) | null>(null)
  const exploringLeaveTimerRef = useRef<number | null>(null)
  const pointerHoverRafRef = useRef<number | null>(null)
  const pointerPendingRef = useRef<{ x: number; y: number } | null>(null)
  const pointerLastIdRef = useRef<number | null>(null)
  const hoverTtsEnabledRef = useRef(hoverTtsEnabled)
  const itemsRef = useRef(items)
  // Latest values for event handlers, updated after commit rather than during render.
  useLayoutEffect(() => {
    hoverTtsEnabledRef.current = hoverTtsEnabled
    itemsRef.current = items
  })
  const hoverTtsLastSpokenIdRef = useRef<number | null>(null)
  const { suppressDoubleTapAfterExplorationLiftRef, onExplorationLiftChunk } =
    useExplorationDoubleTapLiftSuppress(pageKey)

  const cancelExploringLeaveTimer = useCallback(() => {
    if (exploringLeaveTimerRef.current != null) {
      window.clearTimeout(exploringLeaveTimerRef.current)
      exploringLeaveTimerRef.current = null
    }
  }, [])

  const commitExploringChunkId = useCallback(
    (action: SetStateAction<number | null>) => {
      cancelExploringLeaveTimer()
      setExploringChunkId(action)
    },
    [cancelExploringLeaveTimer],
  )

  const scheduleExploringLeave = useCallback(() => {
    cancelExploringLeaveTimer()
    exploringLeaveTimerRef.current = window.setTimeout(() => {
      exploringLeaveTimerRef.current = null
      setExploringChunkId(null)
    }, CHUNK_HOVER_GAP_CLEAR_MS)
  }, [cancelExploringLeaveTimer])

  useEffect(() => () => cancelExploringLeaveTimer(), [cancelExploringLeaveTimer])

  /** Touch exploration speaks the chunk under the finger (reads only refs, so it never changes). */
  const speakExploreChunkIdForTouch = useCallback(
    (id: number | null) => {
      if (!hoverTtsEnabledRef.current) return
      if (id == null) {
        hoverTtsLastSpokenIdRef.current = null
        cancelHoverSpeech()
        return
      }
      if (id === hoverTtsLastSpokenIdRef.current) return
      hoverTtsLastSpokenIdRef.current = id
      const data = itemsRef.current
      if (!data) return
      const text = articleChunkTextByNumericId(data, id)
      if (text) speakHoverChunk(text)
    },
    [],
  )

  /** Touch device: word tooltips always open above the word (see TextChunk). */
  const isCoarsePointer = useMediaQuery("(pointer: coarse)")

  const { ref: touchSurfaceRef, touchExploring } = useChunkTouchExploration(
    commitExploringChunkId,
    items,
    pageKey,
    {
      onTouchPointerClient: (pt) => {
        tooltipFollowRef.current = pt
        if (pt) followTooltipPlaceRef.current?.(pt.x, pt.y)
      },
      onExploreChunkId: speakExploreChunkIdForTouch,
      onTouchExplorationStart: () => {
        if (chunkDetails.activeChunk != null) {
          chunkDetails.close()
          setPinnedChunkId(null)
          setMenuOnlyChunkId(null)
        }
        if (!hoverTtsEnabledRef.current) return
        speechUnlockForTouchGesture()
      },
      onBeforeTouchChunkIdChange: () => {
        if (!hoverTtsEnabledRef.current) return
        speechUnlockForTouchGesture()
      },
      onExplorationLiftChunk,
    },
  )

  useLayoutEffect(() => {
    const el = touchSurfaceRef.current
    if (!el) return

    const syncHoverTtsFromPointer = (clientX: number, clientY: number) => {
      if (!hoverTtsEnabledRef.current) return
      const data = itemsRef.current
      if (!data) return
      const nid = getChunkIdFromPointerClientXY(clientX, clientY, el)
      if (nid != null) {
        if (nid === hoverTtsLastSpokenIdRef.current) return
        hoverTtsLastSpokenIdRef.current = nid
        const text = articleChunkTextByNumericId(data, nid)
        if (text) speakHoverChunk(text)
      } else {
        hoverTtsLastSpokenIdRef.current = null
        cancelHoverSpeech()
      }
    }

    const applyHit = (clientX: number, clientY: number) => {
      const id = getChunkIdFromPointerClientXY(clientX, clientY, el)

      if (id != null) {
        cancelExploringLeaveTimer()
        if (id === pointerLastIdRef.current) return
        pointerLastIdRef.current = id
        setExploringChunkId((prev) => (prev === id ? prev : id))
        return
      }

      if (pointerLastIdRef.current == null) return
      if (exploringLeaveTimerRef.current != null) return
      exploringLeaveTimerRef.current = window.setTimeout(() => {
        exploringLeaveTimerRef.current = null
        pointerLastIdRef.current = null
        setExploringChunkId(null)
      }, CHUNK_HOVER_GAP_CLEAR_MS)
    }

    const flushHitTest = () => {
      pointerHoverRafRef.current = null
      const p = pointerPendingRef.current
      if (!p) return
      applyHit(p.x, p.y)
      setTooltipPointer({ x: p.x, y: p.y })
    }

    const onMouseEnter = (e: MouseEvent) => {
      pointerPendingRef.current = { x: e.clientX, y: e.clientY }
      setTooltipPointer({ x: e.clientX, y: e.clientY })
      syncHoverTtsFromPointer(e.clientX, e.clientY)
      applyHit(e.clientX, e.clientY)
    }

    const onMouseMove = (e: MouseEvent) => {
      pointerPendingRef.current = { x: e.clientX, y: e.clientY }
      setTooltipPointer({ x: e.clientX, y: e.clientY })
      syncHoverTtsFromPointer(e.clientX, e.clientY)
      if (pointerHoverRafRef.current != null) return
      pointerHoverRafRef.current = requestAnimationFrame(flushHitTest)
    }

    const onMouseLeave = (e: MouseEvent) => {
      const rt = e.relatedTarget
      // Moving onto the tooltip keeps it open. Moving onto the details sheet must not: the
      // last-hovered word (often one the sheet now covers) would keep its tooltip painted on top.
      if (rt instanceof Element && rt.closest("[data-popup]")) return
      cancelExploringLeaveTimer()
      pointerPendingRef.current = null
      pointerLastIdRef.current = null
      hoverTtsLastSpokenIdRef.current = null
      if (hoverTtsEnabledRef.current) cancelHoverSpeech()
      setTooltipPointer(null)
      if (pointerHoverRafRef.current != null) {
        cancelAnimationFrame(pointerHoverRafRef.current)
        pointerHoverRafRef.current = null
      }
      setExploringChunkId(null)
    }

    el.addEventListener("mouseenter", onMouseEnter, { passive: true })
    el.addEventListener("mousemove", onMouseMove, { passive: true })
    el.addEventListener("mouseleave", onMouseLeave)
    return () => {
      el.removeEventListener("mouseenter", onMouseEnter)
      el.removeEventListener("mousemove", onMouseMove)
      el.removeEventListener("mouseleave", onMouseLeave)
      if (pointerHoverRafRef.current != null) {
        cancelAnimationFrame(pointerHoverRafRef.current)
        pointerHoverRafRef.current = null
      }
      pointerPendingRef.current = null
      pointerLastIdRef.current = null
      cancelExploringLeaveTimer()
    }
  }, [pageKey, cancelExploringLeaveTimer, touchSurfaceRef])

  // Details box state (used below for effectivePopupId — keep highlight + tooltip while sheet is open)

  /** When the grammar sheet is open, keep the same chunk “active” even if hover exploration cleared. */
  const detailsAnchoredChunkId = useMemo(() => {
    const key = chunkDetails.activeChunk?.trim()
    if (!key || !items) return null
    let cid = 0
    for (const it of items) {
      if (it.type !== "chunk") continue
      if (it.chunk === chunkDetails.activeChunk) return cid
      cid++
    }
    return null
  }, [chunkDetails.activeChunk, items])

  const effectivePopupId = useMemo(() => {
    const base =
      exploringChunkId != null
        ? exploringChunkId
        : pinnedChunkId != null
          ? pinnedChunkId
          : detailsAnchoredChunkId
    if (menuOnlyChunkId != null && base === menuOnlyChunkId) return null
    return base ?? null
  }, [exploringChunkId, pinnedChunkId, detailsAnchoredChunkId, menuOnlyChunkId])

  useEffect(() => {
    if (!hoverTtsEnabled) {
      hoverTtsLastSpokenIdRef.current = null
      cancelHoverSpeech()
    }
  }, [hoverTtsEnabled])

  const { pageEnterStyle } = useReadingPageEnterAnimation(pageKey)

  /** Replacing `key={pageKey}` remount — keep scroll at top per page without remounting (WebKit skips enter anim on fresh nodes). */
  useLayoutEffect(() => {
    const el = touchSurfaceRef.current
    if (el) el.scrollTop = 0
  }, [pageKey, touchSurfaceRef])

  /** Reconstruct full page text for LLM sentence context (also drives verse-style rendering below) */
  const pageText = useMemo(() => {
    if (!items) return ""
    return items
      .map(item => item.type === "text" ? item.text : item.type === "chapter" ? item.label : item.chunk)
      .join("")
  }, [items])

  /**
   * Lyrics/poems: preserve the line breaks the pipeline already keeps in the text (see
   * page-split.ts) instead of letting the browser collapse them, and drop the novel-style
   * paragraph indent, which doesn't suit verse.
   */
  const isVerseLike = useMemo(() => looksLikeLineBreakHeavySource(pageText), [pageText])

  /** Prose only (see {@link groupItemsIntoParagraphBlocks}) — verse keeps the flat, single-block
   * render below untouched. */
  const paragraphBlocks = useMemo(
    () => (!items || isVerseLike ? null : groupItemsIntoParagraphBlocks(items)),
    [items, isVerseLike],
  )

  /**
   * Drop cap: only the very first page (no pagination = the only page), and only for prose —
   * verse already gets its own treatment above, and a drop cap fights the "Page 1 of N" framing
   * on later pages. Skipped when the page opens with a chapter heading (see below): the heading
   * already signals "a new section starts here", and floating the initial next to it looks off.
   */
  const isFirstPage = !pagination || pagination.pageIndex === 0
  const showDropCapBase =
    !loading && !errorMessage && isFirstPage && !isVerseLike && items != null && items[0]?.type !== "chapter"

  /** A later page that opens mid-paragraph (the previous page's paragraph carrying over) gets no
   * first-line indent on that opening paragraph — an indent there reads as a new paragraph. */
  const firstParagraphContinues =
    !isFirstPage && !isVerseLike && items != null && items[0]?.type !== "chapter" &&
    opensMidParagraph(pageText)

  /** Which prose paragraph blocks are section titles ("UNA ESTACION DE AMOR", "Primavera"), so they
   * render as headings instead of indented body paragraphs (see looksLikeSectionHeading). */
  const sectionHeadingBlocks = useMemo(() => {
    if (!paragraphBlocks) return new Set<number>()
    const paraIdx: number[] = []
    const paraTexts: string[] = []
    paragraphBlocks.forEach((block, bi) => {
      if (block.kind !== "paragraph") return
      paraIdx.push(bi)
      paraTexts.push(
        block.entries.map((e) => (e.item.type === "text" ? e.item.text : e.item.chunk)).join(""),
      )
    })
    const continues = paragraphBlocks[0]?.kind === "paragraph" && firstParagraphContinues
    const marks = markSectionHeadings(paraTexts, continues)
    return new Set(paraIdx.filter((_, k) => marks[k]))
  }, [paragraphBlocks, firstParagraphContinues])

  /** Page 1's drop cap goes on the first real paragraph, after any opening section titles. */
  const dropCapBlockIndex = useMemo(() => {
    if (!showDropCapBase || !paragraphBlocks) return -1
    for (let bi = 0; bi < paragraphBlocks.length; bi++) {
      const block = paragraphBlocks[bi]!
      if (block.kind !== "paragraph") return -1
      if (sectionHeadingBlocks.has(bi)) continue
      const text = block.entries.map((e) => (e.item.type === "text" ? e.item.text : e.item.chunk)).join("")
      return canShowDropCap(text) ? bi : -1
    }
    return -1
  }, [showDropCapBase, paragraphBlocks, sectionHeadingBlocks])

  const handleGlobalClick = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement
    if (target.closest("[data-app-error-modal]")) return
    // A click whose target React already swapped out mid-click (e.g. the Save button's icon
    // flipping) is detached by the time it bubbles here, so `closest` can't see the details box.
    if (!target.isConnected) return
    if (
      !target.closest("[data-chunk]") &&
      !target.closest("[data-popup]") &&
      !target.closest("[data-details-box]")
    ) {
      cancelExploringLeaveTimer()
      setTooltipPointer(null)
      setExploringChunkId(null)
      setPinnedChunkId(null)
      setMenuOnlyChunkId(null)
      chunkDetails.close()
    }
  }, [chunkDetails, cancelExploringLeaveTimer])

  const handleDetailsClose = useCallback(() => {
    setMenuOnlyChunkId(null)
    chunkDetails.close()
  }, [chunkDetails])

  useEffect(() => {
    document.addEventListener("click", handleGlobalClick)
    return () => document.removeEventListener("click", handleGlobalClick)
  }, [handleGlobalClick])

  let chunkId = 0

  const showTranslationErrorModal =
    Boolean(errorMessage && !loading && !errorModalDismissed)

  return (
    <>
    <div
      className={cn(
        "w-full mx-auto px-6 md:px-8 md:pt-24 pb-10 md:pb-16",
        pagination && pagination.pageCount > 1
          ? "max-md:pb-[max(5.5rem,env(safe-area-inset-bottom,0px)+4.5rem)]"
          : "max-md:pb-[max(2.5rem,env(safe-area-inset-bottom,0px)+1.5rem)]",
        "max-md:pt-[calc(env(safe-area-inset-top,0px)+var(--reading-content-top))]",
        // `relative` is the positioning context for the mobile running head below, which sits
        // inside that padding rather than in flow above the text.
        "relative flex w-full flex-1 flex-col min-h-0 max-md:overflow-hidden",
        "md:min-h-[calc(100dvh-7.25rem)]",
      )}
      style={{
        maxWidth: "700px",
        ["--reading-content-top" as string]: `${READING_CONTENT_TOP_MOBILE_REM}rem`,
      }}
    >
      {bookTitle && (
        /*
          Mobile: the title is pulled out of flow and pinned near the top of the reserved band,
          instead of sitting in the middle of it.

          The band exists because a touch tooltip always places above the word it describes, so a
          word on the first line needs room overhead (see READING_CONTENT_TOP_MOBILE_REM). With the
          title in flow, the space landed *above* it and the title got a 16px margin below — so it
          floated in a void and the whole thing read as broken spacing rather than a margin. Print
          sets a running head near the top edge with the air beneath it; this does the same, and
          because the title no longer occupies flow, the band's height is exactly
          --reading-content-top -- which is also what reading-page-measure.ts assumes, so the text
          block doesn't move and the page-height probe gets *more* accurate, not less.
        */
        <p
          className={cn(
            "text-center md:font-sans md:text-base md:font-bold md:text-muted-foreground",
            // Mobile: a book running head in the page's own Garamond — spaced caps in the folio's
            // colour, so it pairs with the serif "Page X of Y" at the bottom instead of being the
            // one bold sans line on the page. One line; a long title truncates rather than wraps.
            "max-md:font-reading max-md:text-[0.8125rem] max-md:font-medium max-md:uppercase",
            "max-md:tracking-[0.16em] max-md:text-reading-folio max-md:truncate",
            "max-md:absolute max-md:inset-x-6 max-md:top-[calc(env(safe-area-inset-top,0px)+1.25rem)] max-md:mb-0",
            // Mobile: the reading toolbar occupies this same strip while it's showing, so the
            // running head steps aside for it (and comes back when the toolbar idles out) rather
            // than peeking out from behind the control rail.
            "transition-opacity duration-[280ms] ease-out motion-reduce:transition-none",
            runningHeadHidden && "max-md:pointer-events-none max-md:opacity-0",
            // Short centred rule under the running head — the book-typography way of closing a
            // head, and quieter than a full-measure rule, which drew a line across the page and
            // then left a visible void under it. Out of flow with the title, so it can't move the
            // text block.
            "max-md:after:content-[''] max-md:after:mx-auto max-md:after:mt-2 max-md:after:block",
            "max-md:after:h-px max-md:after:w-10 max-md:after:bg-[rgba(201,122,90,0.30)]",
            "dark:max-md:after:bg-reading-warm/[0.25]",
            "md:mb-6",
          )}
        >
          {bookTitle}
        </p>
      )}
      <article
        ref={touchSurfaceRef}
        style={{
          ...pageEnterStyle,
          // Desktop vertical-fill polish only (see measurePageTopFillPaddingPx) — always 0 on
          // mobile, so this never touches the mobile top offset (--reading-content-top above).
          ...(topFillPaddingPx > 0 ? { paddingTop: `${topFillPaddingPx}px` } : null),
        }}
        className={cn(
          "font-reading text-[1.6875rem] md:text-[1.725rem] leading-[1.75] md:leading-[1.85] text-foreground selection:bg-primary/20",
          // Verse (lyrics/poems): respect the line breaks the pipeline already preserves in the
          // text instead of letting the browser collapse them into spaces, and skip the
          // novel-style first-line indent — it reads as a paragraph mistake on a poem. Prose's
          // indent/drop-cap classes live per-paragraph below (see paragraphBlocks) now that a
          // page can hold more than one paragraph.
          isVerseLike && "whitespace-pre-line",
          // No scrolling, ever: pagination (see reflowPagesForRealFit) already guarantees a
          // page's content fits this box by construction, so overflow-hidden here is a defensive
          // backstop, not the correctness mechanism — it used to be `overflow-y-auto` on mobile,
          // which let a cut-off sentence's remainder scroll out of reach instead of ever being
          // shown, the root cause of real content silently going missing when a page turned.
          "min-h-0 flex-1 md:mb-8 overflow-hidden",
          // No iOS long-press callout: it can swallow the lift of a press-and-hold explore.
          "[-webkit-touch-callout:none]",
          touchExploring && "touch-none select-none",
        )}
      >
        {loading && (
          <div className="py-8 indent-0 font-reading text-[1.6875rem] leading-[1.75] text-foreground md:text-[1.725rem] md:leading-[1.85]">
            <span className="translating-page-gradient">Translating this page…</span>
          </div>
        )}
        {!loading && !errorMessage && items && (() => {
          // Shared per-item renderer for both the flat verse path and the paragraph-grouped
          // prose path below — `prev` only ever needs to be the immediately preceding node
          // *as rendered* (used solely to decide whether two adjacent chunks need a synthetic
          // space between them; a paragraph break always has a "text" gap item on one side, so
          // a paragraph group's own local previous entry is exactly equivalent to looking at the
          // full flat `items` array here).
          const renderFlowItem = (item: ArticleFlowItem, key: string, prev: ReconciledItem | null) => {
            if (item.type === "text") {
              return <span key={key} translate="no">{item.text}</span>
            }
            const gap = prev?.type === "chunk" ? gapBetweenReconciledChunks(prev, item) : ""
            const id = chunkId++
            const chunkData = {
              id,
              text: item.chunk,
              meaning: item.meaning,
              literal: item.literal,
              grammar: item.note,
            }
            return (
              <span key={key}>
                {gap ? <span aria-hidden="true">{gap}</span> : null}
                <TextChunk
                  variant="article"
                  isCoarsePointer={isCoarsePointer}
                  chunk={chunkData}
                  popupChunkId={effectivePopupId}
                  delegatePointerHover
                  suppressDoubleTapAfterExplorationLiftRef={suppressDoubleTapAfterExplorationLiftRef}
                  followPointerRef={
                    touchExploring && effectivePopupId === id
                      ? tooltipFollowRef
                      : undefined
                  }
                  followPointerPlaceRef={
                    touchExploring && effectivePopupId === id
                      ? followTooltipPlaceRef
                      : undefined
                  }
                  followPointerClient={
                    !touchExploring &&
                    effectivePopupId === id &&
                    tooltipPointer != null
                      ? tooltipPointer
                      : null
                  }
                  isTouchHighlight={
                    exploringChunkId === id ||
                    (chunkDetails.activeChunk != null && chunkDetails.activeChunk === item.chunk)
                  }
                  isPinned={pinnedChunkId === id}
                  isSaved={isWordSaved(chunkTextForWordDisplay(item.chunk))}
                  onActivate={() => commitExploringChunkId(id)}
                  onDeactivate={() => {
                    if (pinnedChunkId !== id) scheduleExploringLeave()
                  }}
                  onPinToggle={() => setPinnedChunkId(prev => (prev === id ? null : id))}
                  onRequestDetails={() => {
                    if (chunkDetails.activeChunk != null) {
                      chunkDetails.close()
                      setMenuOnlyChunkId(null)
                      return
                    }
                    commitExploringChunkId(null)
                    setPinnedChunkId(null)
                    setMenuOnlyChunkId(id)
                    setDetailsSaveDraft({
                      word: chunkTextForWordDisplay(item.chunk),
                      meaning: item.meaning,
                      literal: item.literal,
                      sentence: sentenceAround(pageText, item.chunk),
                      sourceTitle: bookTitle,
                    })
                    // Just the sentence around the word, not the whole page: a page is thousands of
                    // characters per tap, which ate into the details model's per-minute token limit
                    // (lookups then failed) and diluted the explanation.
                    chunkDetails.fetchDetails(item.chunk, sentenceAround(pageText, item.chunk))
                  }}
                  onDoubleClickMenuOnly={() => {
                    setExploringChunkId(null)
                    setPinnedChunkId(null)
                    setMenuOnlyChunkId(id)
                  }}
                />
              </span>
            )
          }

          const renderChapterHeading = (key: string, item: ReconciledChapter) => (
            // Chapter markers aren't translated chunks — render the label plainly rather than
            // feeding them to TextChunk (which expects chunk/meaning/literal/note and would
            // otherwise crash or render as an interactive item with undefined content).
            <div key={key} className="chapter-heading" role="heading" aria-level={2}>
              <span className="chapter-heading__rule" aria-hidden />
              <span className="chapter-heading__label">{item.label}</span>
              <span className="chapter-heading__rule" aria-hidden />
            </div>
          )

          if (isVerseLike || !paragraphBlocks) {
            // Verse/lyrics: unchanged flat single-block render (no paragraph grouping — see
            // groupItemsIntoParagraphBlocks's doc comment for why it's never applied here).
            return items.map((item, i) => {
              if (item.type === "chapter") return renderChapterHeading(String(i), item)
              return renderFlowItem(item, String(i), i > 0 ? items[i - 1]! : null)
            })
          }

          // Prose: one <p> per paragraph so a mid-page paragraph break is a real new indented
          // line, not just running text — see groupItemsIntoParagraphBlocks.
          return paragraphBlocks.map((block, bi) => {
            if (block.kind === "chapter") return renderChapterHeading(block.key, block.item)
            const isDropCapParagraph = bi === dropCapBlockIndex
            if (sectionHeadingBlocks.has(bi)) {
              return (
                <p key={block.key} className="section-heading" role="heading" aria-level={3}>
                  {block.entries.map((entry, ei) =>
                    renderFlowItem(entry.item, entry.key, ei > 0 ? block.entries[ei - 1]!.item : null),
                  )}
                </p>
              )
            }
            return (
              <p
                key={block.key}
                className={
                  isDropCapParagraph
                    ? "article-drop-cap"
                    : bi === 0 && firstParagraphContinues
                      ? undefined
                      : "indent-5 md:indent-7"
                }
              >
                {block.entries.map((entry, ei) =>
                  renderFlowItem(entry.item, entry.key, ei > 0 ? block.entries[ei - 1]!.item : null),
                )}
              </p>
            )
          })
        })()}
      </article>

      {pagination && pagination.pageCount > 1 && (
        <footer className={cn(
          "flex items-center justify-between gap-4",
          // Desktop: in-flow, pushed to bottom by mt-auto
          "mt-auto shrink-0 pt-1",
          // Mobile: fixed to screen bottom, always visible — floats directly over the
          // reading background (no bar/border/shadow); each button carries its own pill
          // background, so it stays legible without one.
          "max-md:fixed max-md:bottom-0 max-md:left-0 max-md:right-0 max-md:z-30",
          "max-md:mt-0",
          "max-md:px-6 max-md:pt-3.5 max-md:pb-[max(1.1rem,env(safe-area-inset-bottom,0px)+0.45rem)]",
        )}>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={cn(
              "h-11 w-11 shrink-0 rounded-full",
              "max-md:h-10 max-md:w-10 max-md:rounded-[0.8rem] max-md:border max-md:border-[rgba(201,122,90,0.16)]",
              "max-md:bg-reading-pager/[0.72] max-md:text-reading-pager-ink",
              "max-md:hover:bg-reading-warm/[0.08] max-md:hover:text-reading-pager-ink-hover",
              "dark:max-md:border-reading-warm/[0.14] dark:max-md:bg-white/[0.04]",
              "dark:max-md:hover:bg-reading-warm/10",
            )}
            disabled={pagination.pageIndex <= 0}
            onClick={pagination.onPrevious}
            aria-label="Previous page"
            data-page-nav
          >
            {pagination.prevPageLoading ? (
              <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
            ) : (
              <ChevronLeft className="h-6 w-6" />
            )}
          </Button>
          <div className="flex flex-col items-center gap-1.5 max-md:gap-1">
            {/* Decorative — the "Page X of Y" text below already conveys this accessibly. */}
            <span className="reading-progress-track" aria-hidden>
              <span
                className="reading-progress-fill"
                style={{ width: `${((pagination.pageIndex + 1) / pagination.pageCount) * 100}%` }}
              />
            </span>
            <span className="text-sm font-sans text-muted-foreground tabular-nums max-md:font-serif max-md:text-ui-lg max-md:text-reading-folio">
              <span className="max-md:text-reading-folio-label max-md:italic">Page</span>{" "}
              {pageJumpEditing ? (
                <input
                  ref={pageJumpInputRef}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={pageJumpValue}
                  onChange={(e) => setPageJumpValue(e.target.value.replace(/[^0-9]/g, ""))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      commitPageJump()
                    } else if (e.key === "Escape") {
                      e.preventDefault()
                      setPageJumpEditing(false)
                    }
                  }}
                  onBlur={commitPageJump}
                  aria-label={`Go to page, 1 to ${pagination.pageCount}`}
                  className="w-9 rounded border border-border bg-transparent text-center tabular-nums text-foreground outline-none focus-visible:border-primary"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPageJumpValue(String(pagination.pageIndex + 1))
                    setPageJumpEditing(true)
                  }}
                  aria-label={`Go to page, currently page ${pagination.pageIndex + 1} of ${pagination.pageCount}`}
                  className="rounded px-0.5 tabular-nums hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {pagination.pageIndex + 1}
                </button>
              )}{" "}
              <span className="max-md:text-reading-folio-dim">of</span>{" "}
              {pagination.pageCount}
            </span>
          </div>
          <div className="relative shrink-0">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={cn(
                "h-11 w-11 rounded-full",
                "max-md:h-10 max-md:w-10 max-md:rounded-[0.8rem] max-md:border max-md:border-[rgba(201,122,90,0.16)]",
                "max-md:bg-reading-pager/[0.72] max-md:text-reading-pager-ink",
                "max-md:hover:bg-reading-warm/[0.08] max-md:hover:text-reading-pager-ink-hover",
                "dark:max-md:border-reading-warm/[0.14] dark:max-md:bg-white/[0.04]",
                "dark:max-md:hover:bg-reading-warm/10",
              )}
              disabled={
                pagination.pageIndex >= pagination.pageCount - 1 || !pagination.nextPageOpen
              }
              onClick={pagination.onNext}
              aria-label="Next page"
              data-page-nav
            >
              {pagination.nextPageLoading ? (
                <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />
              ) : (
                <ChevronRight className="h-6 w-6" />
              )}
            </Button>
          </div>
        </footer>
      )}

      {pagination && pagination.pageCount > 1 && (
        <MobileReadingEdgeTurn
          enabled
          canGoPrevious={pagination.pageIndex > 0}
          canGoNext={
            pagination.pageIndex < pagination.pageCount - 1 && pagination.nextPageOpen
          }
          onPrevious={pagination.onPrevious}
          onNext={pagination.onNext}
        />
      )}

      <DetailsBoxLazy
        activeChunk={chunkDetails.activeChunk}
        detail={chunkDetails.detail}
        loading={chunkDetails.loading}
        error={chunkDetails.error}
        onClose={handleDetailsClose}
        sidebarInsetPx={sidebarInsetPx}
        saveDraft={chunkDetails.activeChunk ? detailsSaveDraft : null}
      />
    </div>
    {showTranslationErrorModal && (
      <AppErrorModal
        title="Translation failed"
        message={errorMessage!}
        onDismiss={() => setErrorModalDismissed(true)}
        onRetry={() => {
          setErrorModalDismissed(true)
          onRetry?.()
        }}
        retryLabel="Retry translation"
      />
    )}
    </>
  )
}
