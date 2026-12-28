"use client"

import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
  type MouseEvent,
  type MutableRefObject,
  type RefObject,
} from "react"
import { createPortal } from "react-dom"
import { splitChunkTextForUnderline } from "@/lib/translate/chunk-text"
import { popupClosed, popupMoved, popupOpened, type PopupBox } from "@/lib/reading/popup-motion"
import { cn } from "@/lib/utils"

interface ChunkData {
  /** Stable chunk id when provided (read/article); used for tooltip content keys */
  id?: number
  text: string
  meaning: string
  literal?: string
  grammar?: string
}

interface TextChunkProps {
  chunk: ChunkData
  /** Which chunk shows the popup (finger exploration wins over pinned) */
  popupChunkId: number | null
  /** Active chunk (tap/hover) — underline */
  isTouchHighlight: boolean
  /** Triple-tap (touch) / double-click pin — terracotta highlight + tooltip stays after lift */
  isPinned: boolean
  /** In the reader's saved words — a resting dotted underline so it stands out in the text. */
  isSaved?: boolean
  onActivate: () => void
  onDeactivate: () => void
  /** Pin / unpin on triple-tap (touch) or double-click (desktop) */
  onPinToggle?: () => void
  /** Desktop double-click: keep details UI, hide translation tooltip for this chunk. */
  onDoubleClickMenuOnly?: () => void
  /**
   * Called on single-click (desktop) or triple-tap (mobile) to open the
   * bottom details box for this chunk.
   */
  onRequestDetails?: () => void
  /**
   * Article body text is smaller — use a longer gap + stem so the tooltip clears the finger.
   * Read mode keeps a compact callout.
   */
  variant?: "article" | "read"
  /**
   * Touch device (coarse pointer): always place the tooltip above the word instead of the
   * space-aware above/below choice — below gets covered by the finger/hand still resting on
   * the word. The tooltip is kept short (see POPUP_MIN_HEIGHT / the trimmed padding below) so
   * it still fits above a word near the top of the screen instead of needing to flip.
   * Computed once by the parent (`matchMedia("(pointer: coarse)")`) and passed down rather
   * than queried per chunk — a page can render hundreds of these.
   */
  isCoarsePointer?: boolean
  /**
   * Read / article: parent runs line-rect hit testing on the surface — skip per-span
   * mouseenter/leave so overlapping inline boxes and portaled tooltips don’t mis-target hover.
   */
  delegatePointerHover?: boolean
  /**
   * When `delegatePointerHover` is set, parent passes viewport coords so the tooltip arrow
   * tracks the pointer while the popup is open.
   */
  followPointerClient?: { x: number; y: number } | null
  /**
   * Touch drag: latest viewport point without parent setState (initial layout + scroll reflow).
   */
  followPointerRef?: RefObject<{ x: number; y: number } | null>
  /**
   * Parent calls this from native touch handlers so placement runs in the same turn as touchmove
   * (desktop uses state → useLayoutEffect; rAF-only follow felt a frame late on phones).
   */
  followPointerPlaceRef?: MutableRefObject<((x: number, y: number) => void) | null>
  /**
   * Mobile delegated hover: first explore lift per chunk must not seed the tap chain; parent sets
   * this in capture before `touchend` reaches the span.
   */
  suppressDoubleTapAfterExplorationLiftRef?: MutableRefObject<number | null>
}

interface PopupCoords {
  anchorTop: number
  anchorBottom: number
  /** Viewport Y: top edge of the tooltip box */
  tooltipTop: number
  /** Viewport X: left edge of the tooltip box */
  tooltipLeft: number
  /** Tooltip-local X: horizontal center of the arrow (points at word center) */
  arrowCenterX: number
  placement: "above" | "below"
  /**
   * Widest the card may grow (px). Words near the top of the screen get the roomier cap so a
   * long meaning wraps onto fewer lines — a shorter card is what lets it clear the word it
   * describes instead of being pushed down onto it. Derived from the anchor line's Y only
   * (never from the card's own measured size), so widening can't feed back into re-placement.
   */
  maxWidth: number
  /** Card size this placement was worked out for (an estimate until the card is measured). */
  width: number
  height: number
}

const POPUP_MIN_WIDTH = 112
const POPUP_MAX_WIDTH = 240
/**
 * Anchor lines within this many px of the viewport top are short on room above, so the card
 * there is capped by the viewport instead of POPUP_MAX_WIDTH: horizontal space is free (the
 * screen is far wider than 240px) while vertical space above the word is the scarce thing, so
 * trading width for fewer wrapped lines is pure gain. `width: max-content` still applies, so a
 * short meaning stays narrow — only a card that would otherwise wrap actually widens.
 *
 * 150px ≈ the point below which a normal-width card stops reliably fitting above the word, so
 * a word lower than this keeps the usual reading width.
 */
const TIGHT_TOP_ZONE_PX = 150
/** Ceiling for that widened cap — keeps a tablet's top-of-screen card from spanning the screen. */
const POPUP_MAX_WIDTH_TIGHT_TOP = 360
/** Kept short (not just a rough estimate — see the trimmed padding/spacing further down) so
 *  a mobile tooltip, which always places itself above the word, still fits above one near the
 *  top of the screen instead of needing to flip below and risk a resting thumb covering it. */
const POPUP_MIN_HEIGHT = 96
const POPUP_MAX_HEIGHT = 360
/** Keep arrow diamond inside tooltip; min distance from edge to arrow center (px) */
const ARROW_EDGE_INSET = 12
const VIEWPORT_EDGE_PADDING = 8
/**
 * Touch tooltips may sit closer to the viewport's top edge than the general 8px inset. They
 * always place above the word, so for a word on the first line every pixel reclaimed here is a
 * pixel of clearance over that word — and the finger is on the word, well clear of the edge.
 */
const TOUCH_VIEWPORT_TOP_PADDING = 2
/**
 * Floor for the above-placement gap. The gap is finger clearance, but it is spent out of the
 * same budget as the card itself: paying the full gap for a word near the top left no room for
 * the card, which then clamped to the viewport edge and landed *on* the word — where the thumb
 * that opened it covers it. Shrinking to this floor first keeps the card off the word.
 */
const MIN_GAP_ABOVE = 4

/** Vertical gap from word to tooltip (article: farther so finger doesn’t cover the card) */
const GAP_FROM_WORD: Record<"article" | "read", number> = { read: 10, article: 36 }
/** Diamond “arrow” size (px); article uses a larger tip + gap so the callout clears the finger */
const ARROW_BOX: Record<"article" | "read", number> = { read: 10, article: 15 }
/** Mobile: taps in a chain must fall within this gap (ms) to count toward opening details. */
const TAP_CHAIN_GAP_MS = 550
const TAPS_TO_OPEN_DETAILS_MOBILE = 2
/** A click this soon after a touch on the chunk is that touch's synthetic click, not a mouse click. */
const CLICK_AFTER_TOUCH_MS = 1000

function estimateTooltipHeight(chunk: ChunkData): number {
  // Rough estimate for placement only; tooltip content remains auto-sized by the browser.
  const chars = `${chunk.meaning ?? ""} ${chunk.literal ?? ""} ${chunk.grammar ?? ""}`.trim().length
  const est = POPUP_MIN_HEIGHT + Math.ceil(chars / 36) * 14
  return Math.max(POPUP_MIN_HEIGHT, Math.min(POPUP_MAX_HEIGHT, est))
}

function estimateTooltipWidth(chunk: ChunkData): number {
  const meaning = chunk.meaning?.trim() ?? ""
  const detail = `${chunk.literal ?? ""} ${chunk.grammar ?? ""}`.trim()
  const longest = Math.max(meaning.length, detail.length * 0.8)
  const est = 76 + longest * 7.4
  return Math.max(POPUP_MIN_WIDTH, Math.min(POPUP_MAX_WIDTH, Math.ceil(est)))
}

/**
 * Inline wrapped chunks: union bounding box top = first line, but the reader is often on the last line.
 * Returns full union for placement math, and the last non-empty line box for anchor + arrow X.
 */
function getChunkLineRects(el: HTMLElement): { union: DOMRect; anchorLine: DOMRect } {
  const list = el.getClientRects()
  if (list.length === 0) {
    const r = el.getBoundingClientRect()
    return { union: r, anchorLine: r }
  }
  let minL = Infinity
  let minT = Infinity
  let maxR = -Infinity
  let maxB = -Infinity
  for (let i = 0; i < list.length; i++) {
    const r = list[i]
    if (r.width <= 0 && r.height <= 0) continue
    minL = Math.min(minL, r.left)
    minT = Math.min(minT, r.top)
    maxR = Math.max(maxR, r.right)
    maxB = Math.max(maxB, r.bottom)
  }
  if (minL === Infinity) {
    const r = el.getBoundingClientRect()
    return { union: r, anchorLine: r }
  }
  const union = new DOMRect(minL, minT, maxR - minL, maxB - minT)
  let anchorLine = list[list.length - 1]
  for (let i = list.length - 1; i >= 0; i--) {
    const r = list[i]
    if (r.width > 0 || r.height > 0) {
      anchorLine = r
      break
    }
  }
  return { union, anchorLine }
}

/**
 * Line box that contains the pointer (wrapped chunks), else the line closest vertically to `clientY`.
 */
function lineRectForPointer(el: HTMLElement, clientX: number, clientY: number): { union: DOMRect; anchorLine: DOMRect } {
  const base = getChunkLineRects(el)
  const list = el.getClientRects()
  let best: DOMRect | null = null
  let bestDist = Infinity
  for (let i = 0; i < list.length; i++) {
    const r = list[i]
    if (r.width <= 0 && r.height <= 0) continue
    if (clientY >= r.top && clientY <= r.bottom && clientX >= r.left && clientX <= r.right) {
      return { union: base.union, anchorLine: r }
    }
    const midY = (r.top + r.bottom) / 2
    const d = Math.abs(clientY - midY)
    if (d < bestDist) {
      bestDist = d
      best = r
    }
  }
  return { union: base.union, anchorLine: best ?? base.anchorLine }
}

/** True if chunk is only punctuation/symbols — should sit flush after the previous word in read mode */
export function isPunctuationOnly(text: string): boolean {
  const t = text.trim()
  if (!t) return false
  return /^[^\w\u00C0-\u024F]+$/.test(t)
}

/** Inter-word gap rows from read merge (`text` is only whitespace) — no tooltip / hit target */
function isWhitespaceOnlyChunkText(text: string): boolean {
  return !/[^\s]/u.test(text)
}

export function TextChunk({
  chunk,
  popupChunkId,
  isTouchHighlight,
  isPinned,
  isSaved = false,
  onActivate,
  onDeactivate,
  onPinToggle,
  onDoubleClickMenuOnly,
  onRequestDetails,
  variant = "read",
  isCoarsePointer = false,
  delegatePointerHover = false,
  followPointerClient = null,
  followPointerRef,
  followPointerPlaceRef,
  suppressDoubleTapAfterExplorationLiftRef,
}: TextChunkProps) {
  // NB: punctuation-only / whitespace-only chunks render a bare <span> below
  // (no tooltip, no interaction) instead of returning early here — every
  // hook in this component must run unconditionally on every render
  // (Rules of Hooks). A chunk's punctuation/whitespace-only-ness is derived
  // from its own text and doesn't change across renders for a given chunk,
  // but two *different* chunks reconciled into the same list position must
  // still see the same hook sequence, so the early exit is deferred until
  // after every hook call below.
  const isPunctuationOnlyChunk = isPunctuationOnly(chunk.text)
  const isWhitespaceOnlyChunk = isWhitespaceOnlyChunkText(chunk.text)

  const isPopupOpen = popupChunkId === chunk.id
  const [coords, setCoords] = useState<PopupCoords | null>(null)
  const chunkRef = useRef<HTMLSpanElement>(null)
  // Closed: forget the placement, so reopening never starts from where the popup used to be.
  if (!isPopupOpen && coords !== null) setCoords(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const arrowRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  /** This opening's entrance (or glide from the previous phrase) has been played. */
  const motionPlayedRef = useRef(false)
  /** Consecutive tap count + time of last tap (mobile triple-tap → details). */
  const tapChainRef = useRef<{ n: number; t: number }>({ n: 0, t: 0 })
  const tapResetTimerRef = useRef<number | null>(null)
  const suppressClickAfterTouchGestureUntilRef = useRef(0)
  /** Touch in progress on this chunk, and when the last one ended — see the click guard below. */
  const touchActiveRef = useRef(false)
  const lastTouchEndAtRef = useRef(0)
  /** Last viewport pointer while this chunk’s tooltip is open — reflow scroll/resize */
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null)
  const pointerRafRef = useRef<number | null>(null)
  const pointerPendingRef = useRef<{ x: number; y: number } | null>(null)
  const measuredTooltipSizeRef = useRef<{ width: number; height: number } | null>(null)

  // Plain numbers (not the per-render `chunk` object) so placeTooltip only changes when the
  // tooltip's content does.
  const estimatedTooltipWidth = estimateTooltipWidth(chunk)
  const estimatedTooltipHeight = estimateTooltipHeight(chunk)
  const placeTooltip = useCallback(
    (pointerX?: number | null, pointerY?: number | null) => {
      if (!chunkRef.current) return
      const el = chunkRef.current
      const usePointer = pointerX != null && pointerY != null
      if (usePointer) {
        lastPointerRef.current = { x: pointerX, y: pointerY }
      }

      const { union, anchorLine } = usePointer
        ? lineRectForPointer(el, pointerX, pointerY)
        : getChunkLineRects(el)

      const padding = 16
      const vw = window.innerWidth
      const vh = window.innerHeight
      const tooltipWidth =
        measuredTooltipSizeRef.current?.width ?? estimatedTooltipWidth
      const tooltipHeightEst =
        measuredTooltipSizeRef.current?.height ?? estimatedTooltipHeight
      const gap = GAP_FROM_WORD[variant]
      const idealGapAbove = variant === "read" ? Math.max(4, gap - 2) : gap
      const edgeClearance = 16 + gap
      const topEdgePadding = isCoarsePointer ? TOUCH_VIEWPORT_TOP_PADDING : VIEWPORT_EDGE_PADDING

      const anchorX = usePointer
        ? Math.max(anchorLine.left, Math.min(anchorLine.right, pointerX))
        : anchorLine.left + anchorLine.width * 0.48

      let tooltipLeft = anchorX - tooltipWidth / 2
      tooltipLeft = Math.max(padding, Math.min(tooltipLeft, vw - padding - tooltipWidth))

      const rawArrowCenter = anchorX - tooltipLeft
      const arrowCenterX = Math.max(
        ARROW_EDGE_INSET,
        Math.min(tooltipWidth - ARROW_EDGE_INSET, rawArrowCenter),
      )

      const spaceAbove = union.top
      const spaceBelow = window.innerHeight - union.bottom
      // Touch (coarse pointer): always above the word — a tooltip below gets covered by the
      // finger/hand that's still resting on the word that opened it, even near the top of the
      // screen where there's little room above. Fitting there is what the card's small footprint
      // (trimmed padding/spacing below), the reclaimed top inset, the shrinking gap and the
      // roomier top-zone width cap are all for; the viewport-edge clamp a few lines down is the
      // last-resort backstop for a card so tall none of that is enough. Desktop hover keeps the
      // space-aware placement (flips below only when there's no room above).
      const placement = isCoarsePointer
        ? "above"
        : spaceAbove < tooltipHeightEst + edgeClearance &&
            spaceBelow >= tooltipHeightEst + edgeClearance
          ? "below"
          : "above"

      // Spend leftover space on the gap, don't reserve the gap up front. A fixed gap for a word
      // near the top pushed the card past the viewport edge, where the clamp below dropped it
      // back down on top of that word — under the thumb still resting there. Shrinking the gap
      // toward MIN_GAP_ABOVE gives the card the room it needs to stay clear of the word.
      const roomAbove = anchorLine.top - topEdgePadding - tooltipHeightEst
      const gapForAbove = Math.max(MIN_GAP_ABOVE, Math.min(idealGapAbove, roomAbove))

      const tooltipTopUnclamped =
        placement === "above"
          ? anchorLine.top - gapForAbove - tooltipHeightEst
          : anchorLine.bottom + gap
      const tooltipTop = Math.max(
        topEdgePadding,
        Math.min(tooltipTopUnclamped, vh - VIEWPORT_EDGE_PADDING - tooltipHeightEst),
      )

      const next: PopupCoords = {
        anchorTop: anchorLine.top,
        anchorBottom: anchorLine.bottom,
        tooltipTop,
        tooltipLeft,
        arrowCenterX,
        placement,
        maxWidth:
          isCoarsePointer && anchorLine.top < TIGHT_TOP_ZONE_PX
            ? Math.max(POPUP_MAX_WIDTH, Math.min(POPUP_MAX_WIDTH_TIGHT_TOP, vw - padding * 2))
            : POPUP_MAX_WIDTH,
        width: tooltipWidth,
        height: tooltipHeightEst,
      }
      setCoords((prev) => {
        if (
          prev &&
          prev.placement === next.placement &&
          prev.tooltipLeft === next.tooltipLeft &&
          prev.tooltipTop === next.tooltipTop &&
          prev.anchorTop === next.anchorTop &&
          prev.anchorBottom === next.anchorBottom &&
          prev.maxWidth === next.maxWidth &&
          prev.width === next.width &&
          prev.height === next.height &&
          prev.arrowCenterX === next.arrowCenterX
        ) {
          return prev
        }
        return next
      })
    },
    [variant, isCoarsePointer, estimatedTooltipWidth, estimatedTooltipHeight],
  )

  const flushPendingPointer = useCallback(() => {
    pointerRafRef.current = null
    const p = pointerPendingRef.current
    if (!p) return
    placeTooltip(p.x, p.y)
  }, [placeTooltip])

  const schedulePlaceFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      pointerPendingRef.current = { x: clientX, y: clientY }
      if (pointerRafRef.current != null) return
      pointerRafRef.current = requestAnimationFrame(flushPendingPointer)
    },
    [flushPendingPointer],
  )

  useLayoutEffect(() => {
    if (!isPopupOpen) {
      lastPointerRef.current = null
      pointerPendingRef.current = null
      if (pointerRafRef.current != null) {
        cancelAnimationFrame(pointerRafRef.current)
        pointerRafRef.current = null
      }
      return
    }
    if (delegatePointerHover && followPointerClient) {
      placeTooltip(followPointerClient.x, followPointerClient.y)
    } else if (delegatePointerHover && followPointerRef) {
      const p = followPointerRef.current
      if (p) placeTooltip(p.x, p.y)
      else placeTooltip(null, null)
    } else if (!delegatePointerHover) {
      const p = lastPointerRef.current
      placeTooltip(p?.x ?? null, p?.y ?? null)
    } else {
      placeTooltip(null, null)
    }
  }, [
    isPopupOpen,
    delegatePointerHover,
    followPointerClient,
    followPointerRef,
    placeTooltip,
  ])

  useLayoutEffect(() => {
    if (!isPopupOpen || !tooltipRef.current) return
    // offsetWidth/Height, not getBoundingClientRect: the latter reads small mid-entrance (scaled).
    const next = { width: tooltipRef.current.offsetWidth, height: tooltipRef.current.offsetHeight }
    if (next.width <= 0 || next.height <= 0) return
    if (
      measuredTooltipSizeRef.current?.width === next.width &&
      measuredTooltipSizeRef.current?.height === next.height
    ) {
      return
    }
    measuredTooltipSizeRef.current = next
    if (delegatePointerHover && followPointerClient) {
      placeTooltip(followPointerClient.x, followPointerClient.y)
      return
    }
    if (delegatePointerHover && followPointerRef?.current) {
      const p = followPointerRef.current
      if (p) placeTooltip(p.x, p.y)
      else placeTooltip(null, null)
      return
    }
    const p = lastPointerRef.current
    placeTooltip(p?.x ?? null, p?.y ?? null)
  }, [
    isPopupOpen,
    coords?.placement,
    coords?.tooltipTop,
    chunk.meaning,
    chunk.literal,
    chunk.grammar,
    delegatePointerHover,
    followPointerClient,
    followPointerRef,
    placeTooltip,
  ])

  // Motion. Opening takes a couple of passes before the first paint (estimate, measure, place), so
  // wait for the placement that matches the card's real size: that is where it has to end up.
  // Declared after the measuring effect above, which is what asks for that placement.
  useLayoutEffect(() => {
    if (!isPopupOpen) return
    motionPlayedRef.current = false
    return () => popupClosed(chunkRef)
  }, [isPopupOpen])
  useLayoutEffect(() => {
    const popup = tooltipRef.current
    if (!isPopupOpen || !coords || !popup || !cardRef.current || !arrowRef.current || !bodyRef.current) return
    if (popup.offsetWidth !== coords.width || popup.offsetHeight !== coords.height) return
    const box: PopupBox = {
      left: coords.tooltipLeft,
      top: coords.tooltipTop,
      width: coords.width,
      height: coords.height,
      arrowX: coords.arrowCenterX,
      placement: coords.placement,
    }
    if (motionPlayedRef.current) {
      popupMoved(chunkRef, box)
      return
    }
    motionPlayedRef.current = true
    popupOpened(
      chunkRef,
      { popup, card: cardRef.current, arrow: arrowRef.current, body: bodyRef.current },
      box,
    )
  }, [isPopupOpen, coords])

  useLayoutEffect(() => {
    if (!followPointerPlaceRef) return
    if (!isPopupOpen || !delegatePointerHover) {
      followPointerPlaceRef.current = null
      return
    }
    followPointerPlaceRef.current = (x: number, y: number) => {
      placeTooltip(x, y)
    }
    return () => {
      followPointerPlaceRef.current = null
    }
  }, [isPopupOpen, delegatePointerHover, followPointerPlaceRef, placeTooltip])

  useEffect(() => {
    if (!isPopupOpen) return
    const onReflow = () => {
      const p = lastPointerRef.current
      placeTooltip(p?.x ?? null, p?.y ?? null)
    }
    window.addEventListener("scroll", onReflow, { passive: true })
    window.addEventListener("resize", onReflow)
    return () => {
      window.removeEventListener("scroll", onReflow)
      window.removeEventListener("resize", onReflow)
    }
  }, [isPopupOpen, placeTooltip])

  useEffect(() => {
    return () => {
      if (tapResetTimerRef.current != null) window.clearTimeout(tapResetTimerRef.current)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (pointerRafRef.current != null) cancelAnimationFrame(pointerRafRef.current)
    }
  }, [])

  const handleChunkMouseMove = useCallback(
    (e: MouseEvent<HTMLSpanElement>) => {
      if (!isPopupOpen || delegatePointerHover) return
      schedulePlaceFromPointer(e.clientX, e.clientY)
    },
    [isPopupOpen, delegatePointerHover, schedulePlaceFromPointer],
  )

  const handleTouchEnd = useCallback(
    // Used both as a React onTouchEnd prop and as a raw addEventListener
    // callback (below) — React's SyntheticEvent and the native DOM
    // TouchEvent are structurally incompatible types, but this only ever
    // calls preventDefault(), which both provide.
    (e: { preventDefault: () => void }) => {
      e.preventDefault()
      const sid = chunk.id
      const suppressLift = suppressDoubleTapAfterExplorationLiftRef
      if (suppressLift && sid != null && suppressLift.current === sid) {
        suppressLift.current = null
        return
      }
      const now = Date.now()
      const prev = tapChainRef.current
      const n =
        prev.n === 0 || now - prev.t > TAP_CHAIN_GAP_MS ? 1 : prev.n + 1
      tapChainRef.current = { n, t: now }

      if (n >= TAPS_TO_OPEN_DETAILS_MOBILE) {
        suppressClickAfterTouchGestureUntilRef.current = now + 650
        onPinToggle?.()
        onRequestDetails?.()
        tapChainRef.current = { n: 0, t: 0 }
        if (tapResetTimerRef.current != null) {
          window.clearTimeout(tapResetTimerRef.current)
          tapResetTimerRef.current = null
        }
      } else {
        if (tapResetTimerRef.current != null) window.clearTimeout(tapResetTimerRef.current)
        tapResetTimerRef.current = window.setTimeout(() => {
          tapChainRef.current = { n: 0, t: 0 }
          tapResetTimerRef.current = null
        }, TAP_CHAIN_GAP_MS + 80)
      }
    },
    [chunk.id, onPinToggle, onRequestDetails, suppressDoubleTapAfterExplorationLiftRef],
  )

  /** Non-passive `touchend` so `preventDefault` suppresses the synthetic click after triple-tap. */
  useLayoutEffect(() => {
    if (!delegatePointerHover || !chunkRef.current) return
    const el = chunkRef.current
    el.addEventListener("touchend", handleTouchEnd, { passive: false })
    return () => {
      el.removeEventListener("touchend", handleTouchEnd)
    }
  }, [delegatePointerHover, handleTouchEnd])

  /**
   * On touch, details open only via the double-tap chain; `onClick` is for mouse. Our touchend
   * `preventDefault` normally kills the synthetic click, but iOS home-screen web apps turn a long
   * press into a `touchcancel` + click (nothing to select/preview), which would open details
   * from a single press-and-hold. Track touches so any click tied to one is ignored.
   */
  useLayoutEffect(() => {
    const el = chunkRef.current
    if (!el) return
    const onStart = () => {
      touchActiveRef.current = true
    }
    const onEnd = () => {
      touchActiveRef.current = false
      lastTouchEndAtRef.current = Date.now()
    }
    el.addEventListener("touchstart", onStart, { passive: true })
    el.addEventListener("touchend", onEnd, { passive: true })
    el.addEventListener("touchcancel", onEnd, { passive: true })
    return () => {
      el.removeEventListener("touchstart", onStart)
      el.removeEventListener("touchend", onEnd)
      el.removeEventListener("touchcancel", onEnd)
    }
  }, [])

  const arrowSize = ARROW_BOX[variant]

  const { prefix, underline, suffix } = splitChunkTextForUnderline(chunk.text)
  const underlineText = underline.length > 0 ? underline : chunk.text
  const normalizedMeaning = chunk.meaning.trim().toLocaleLowerCase()
  const normalizedLiteral = chunk.literal?.trim().toLocaleLowerCase() ?? ""
  const showLiteral = normalizedLiteral.length > 0 && normalizedLiteral !== normalizedMeaning

  /**
   * Inner padding so the title/body never sit under the rotated diamond (half sits inside the card).
   * Finger clearance vs the word uses `gap` only — no separate stem (stem + % positioning broke on “below”).
   */
  // Reserve only a small inset for the arrow so top whitespace stays tight.
  const tailInset = Math.round(arrowSize * 0.45) + 2
  // Trimmed from 9: mobile tooltips always sit above the word (never flip below), so keeping
  // this card's own footprint small is what lets it still fit above a word near the top of the
  // screen — see POPUP_MIN_HEIGHT and the literal/grammar section spacing below.
  const pad = 7
  const padX = 11

  // Every hook above has now run unconditionally; safe to exit early.
  if (isPunctuationOnlyChunk) {
    return <span>{chunk.text.trim()}</span>
  }
  if (isWhitespaceOnlyChunk) {
    return <span>{chunk.text}</span>
  }

  const popup = isPopupOpen && coords && (
    <div
      ref={tooltipRef}
      data-popup
      style={{
        position: "fixed",
        top: coords.tooltipTop,
        left: coords.tooltipLeft,
        width: "max-content",
        minWidth: POPUP_MIN_WIDTH,
        maxWidth: `min(${coords.maxWidth}px, calc(100vw - 32px))`,
        boxSizing: "border-box",
        transform: "none",
        zIndex: 9999,
        /* Portaled above text — pass pointer through so hit-testing stays on the article/read surface */
        pointerEvents: "none",
        /* Holds the place of the card's border, which is drawn by the card layer below */
        border: "1px solid transparent",
        padding:
          coords.placement === "below"
            ? `${pad + tailInset}px ${padX}px ${pad}px ${padX}px`
            : `${pad}px ${padX}px ${pad + tailInset}px ${padX}px`,
        overflow: "visible",
      }}
    >
      {/* The painted card is its own layer so a glide can resize it without stretching the text. */}
      <div
        ref={cardRef}
        aria-hidden
        style={{
          position: "absolute",
          top: -1,
          left: -1,
          width: "calc(100% + 2px)",
          height: "calc(100% + 2px)",
          boxSizing: "border-box",
          backgroundColor: "#f4efe9",
          border: "1px solid rgba(201, 122, 90, 0.28)",
          borderRadius: "4px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15), 0 1px 4px rgba(0,0,0,0.08)",
        }}
      >
        {/* Single diamond straddling the card edge — center on border so it meets the gap to the word cleanly */}
        <div
          ref={arrowRef}
          style={{
            position: "absolute",
            width: arrowSize,
            height: arrowSize,
            left: coords.arrowCenterX,
            backgroundColor: "#f4efe9",
            // All four border sides are set unconditionally by the
            // placement-conditional spread below (both branches cover all
            // four), so no default is needed here.
            transform:
              coords.placement === "above"
                ? "translateX(-50%) translateY(50%) rotate(45deg)"
                : "translateX(-50%) translateY(-50%) rotate(45deg)",
            ...(coords.placement === "above"
              ? {
                  bottom: 0,
                  borderLeft: "none",
                  borderTop: "none",
                  borderRight: "1px solid rgba(201,122,90,0.28)",
                  borderBottom: "1px solid rgba(201,122,90,0.28)",
                }
              : {
                  top: 0,
                  borderRight: "none",
                  borderBottom: "none",
                  borderLeft: "1px solid rgba(201,122,90,0.28)",
                  borderTop: "1px solid rgba(201,122,90,0.28)",
                }),
          }}
        />
      </div>

      <div
        ref={bodyRef}
        key={chunk.id != null ? `c${chunk.id}-${chunk.meaning}` : `${chunk.text}-${chunk.meaning}`}
        style={{
          position: "relative",
          maxWidth: coords.maxWidth - padX * 2,
          overflowWrap: "anywhere",
          wordBreak: "break-word",
        }}
      >
        <p style={{ fontSize: "1.14rem", fontFamily: "var(--font-reading)", fontWeight: 600, color: "#3a332e", lineHeight: 1.22, margin: 0 }}>
          {chunk.meaning}
        </p>

        {/* Spacing here is deliberately tight, and `lineHeight` is set rather than inherited: these
            rows are what makes a two-section card tall, and card height is the whole budget for
            clearing a word on the first line of a mobile page (see placeTooltip). */}
        {(showLiteral || chunk.grammar) && (
          <div style={{ marginTop: 5, paddingTop: 5, borderTop: "1px solid rgba(201,122,90,0.16)" }}>
            {showLiteral && (
              <p style={{ margin: chunk.grammar ? "0 0 3px" : 0, fontSize: "0.875rem", lineHeight: 1.32, color: "#3a332e" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#6a6258" }}>Literal</span>
                <span style={{ margin: "0 5px", color: "#c97a5a", opacity: 0.55 }}>·</span>
                {chunk.literal}
              </p>
            )}
            {chunk.grammar && (
              <p style={{ margin: 0, fontSize: "0.875rem", lineHeight: 1.32, fontStyle: "italic", color: "#3a332e" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontStyle: "normal", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "#6a6258" }}>Note</span>
                <span style={{ margin: "0 5px", color: "#c97a5a", opacity: 0.55 }}>·</span>
                {chunk.grammar}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <span style={{ position: "relative", display: "inline" }}>
      <span
        ref={chunkRef}
        data-chunk
        // The phrase is the language being learned: browser auto-translate (Chrome on a Spanish
        // phone) would otherwise swap it for the reader's own language, and rewriting text nodes
        // React owns can crash the page. The tooltip stays translatable.
        translate="no"
        data-chunk-id={chunk.id}
        onClick={() => {
          if (Date.now() < suppressClickAfterTouchGestureUntilRef.current) return
          if (touchActiveRef.current) {
            // The touch never reported its end (iOS long press) — this click is its end.
            touchActiveRef.current = false
            lastTouchEndAtRef.current = Date.now()
            return
          }
          if (Date.now() - lastTouchEndAtRef.current < CLICK_AFTER_TOUCH_MS) return
          onActivate()
          onRequestDetails?.()
        }}
        onMouseEnter={delegatePointerHover ? undefined : onActivate}
        onMouseLeave={delegatePointerHover ? undefined : onDeactivate}
        onMouseMove={delegatePointerHover ? undefined : handleChunkMouseMove}
        onTouchEnd={delegatePointerHover ? undefined : handleTouchEnd}
        onDoubleClick={(e) => {
          e.preventDefault()
          onDoubleClickMenuOnly?.()
          onPinToggle?.()
        }}
        className="inline cursor-pointer"
      >
        {prefix ? <span>{prefix}</span> : null}
        <span
          className={cn(
            /* Keep underline in the tree so decoration-color can fade (snap-off feels harsh) */
            "rounded-sm px-0.5 -mx-0.5 underline underline-offset-2 decoration-[3px] text-foreground",
            /* On at once -- the reader's own touch is what it answers -- and only the way off fades */
            "transition-[text-decoration-color,background-color] ease-out",
            isPinned || isTouchHighlight ? "duration-0" : "duration-300",
            /* Subtle tint whenever this chunk is active (tapped-open details, hover/explore, or
               pinned) — same condition that drives the underline color below, so the highlight
               tracks it exactly, in addition to (not instead of) the underline. */
            isPinned || isTouchHighlight ? "bg-primary/10" : "bg-transparent",
            isPinned
              ? "decoration-[#c97a5a]/75"
              : isTouchHighlight
                ? "decoration-[#c97a5a]/60"
                : isSaved
                  ? "decoration-dotted decoration-[#c97a5a]/90"
                  : "decoration-transparent",
          )}
          data-saved-word={isSaved || undefined}
        >
          {underlineText}
        </span>
        {suffix ? <span>{suffix}</span> : null}
      </span>

      {typeof document !== "undefined" && popup && createPortal(popup, document.body)}
    </span>
  )
}
