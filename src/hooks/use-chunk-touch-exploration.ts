"use client"

import { useState, useLayoutEffect, useRef, type Dispatch, type SetStateAction } from "react"

function parseChunkIdFromElement(el: Element | null | undefined): number | null {
  if (!el) return null
  const hit = el.closest("[data-chunk-id]") as HTMLElement | null
  if (!hit) return null
  const raw = hit.getAttribute("data-chunk-id")
  if (raw == null) return null
  const id = Number(raw)
  return Number.isFinite(id) ? id : null
}

function chunkIdFromCaretNode(node: Node | null): number | null {
  if (!node) return null
  const el =
    node.nodeType === Node.TEXT_NODE
      ? node.parentElement
      : node instanceof Element
        ? node
        : null
  return parseChunkIdFromElement(el)
}

/** Word under touch / pointer — used for thumb exploration on mobile */
export function getChunkIdFromPoint(clientX: number, clientY: number): number | null {
  const el = document.elementFromPoint(clientX, clientY) as HTMLElement | null
  return parseChunkIdFromElement(el)
}

/**
 * Hit-test using each chunk’s line boxes (getClientRects). Picks the smallest rect
 * that contains the point so overlapping inline spans (-mx) prefer the tighter glyph box.
 */
function getChunkIdFromLineRectsInRoot(
  clientX: number,
  clientY: number,
  root: Element,
): number | null {
  let bestId: number | null = null
  let bestArea = Infinity
  const chunks = root.querySelectorAll<HTMLElement>("[data-chunk-id]")
  for (let c = 0; c < chunks.length; c++) {
    const el = chunks[c]!
    const list = el.getClientRects()
    for (let i = 0; i < list.length; i++) {
      const r = list[i]!
      if (r.width <= 0 && r.height <= 0) continue
      if (
        clientX >= r.left &&
        clientX <= r.right &&
        clientY >= r.top &&
        clientY <= r.bottom
      ) {
        const area = r.width * r.height
        if (area < bestArea) {
          bestArea = area
          const raw = el.getAttribute("data-chunk-id")
          const id = raw != null ? Number(raw) : NaN
          if (Number.isFinite(id)) bestId = id
        }
      }
    }
  }
  return bestId
}

function getChunkIdFromCaretUnderRoot(
  clientX: number,
  clientY: number,
  root: Element,
): number | null {
  try {
    const doc = document as Document & {
      caretRangeFromPoint?(x: number, y: number): Range | null
      caretPositionFromPoint?(x: number, y: number): CaretPosition | null
    }
    if (typeof doc.caretRangeFromPoint === "function") {
      const range = doc.caretRangeFromPoint(clientX, clientY)
      if (range) {
        const id = chunkIdFromCaretNode(range.startContainer)
        if (id != null) {
          const node = range.startContainer
          const el =
            node.nodeType === Node.TEXT_NODE
              ? node.parentElement
              : node instanceof Element
                ? node
                : null
          if (el && root.contains(el)) return id
        }
      }
    }
    if (typeof doc.caretPositionFromPoint === "function") {
      const pos = doc.caretPositionFromPoint(clientX, clientY)
      if (pos?.offsetNode) {
        const id = chunkIdFromCaretNode(pos.offsetNode)
        if (id != null) {
          const node = pos.offsetNode
          const el =
            node.nodeType === Node.TEXT_NODE
              ? node.parentElement
              : node instanceof Element
                ? node
                : null
          if (el && root.contains(el)) return id
        }
      }
    }
  } catch {
    /* strict mode / unsupported */
  }
  return null
}

/** First chunk under point in topmost paint order, restricted to descendants of root. */
function getChunkIdFromElementStackInRoot(
  clientX: number,
  clientY: number,
  root: Element,
): number | null {
  const stack = document.elementsFromPoint(clientX, clientY)
  for (let i = 0; i < stack.length; i++) {
    const node = stack[i]!
    if (!(node instanceof Element)) continue
    if (!root.contains(node)) continue
    const id = parseChunkIdFromElement(node)
    if (id != null) return id
  }
  return null
}

/**
 * Desktop read mode: when `root` is the sentence surface, uses line-rect hit testing
 * (matches painted glyphs) and ignores portaled UI above the text. Without `root`,
 * falls back to caret + elementFromPoint (legacy).
 */
export function getChunkIdFromPointerClientXY(
  clientX: number,
  clientY: number,
  root?: Element | null,
): number | null {
  if (root) {
    const byRect = getChunkIdFromLineRectsInRoot(clientX, clientY, root)
    if (byRect != null) return byRect
    const byCaret = getChunkIdFromCaretUnderRoot(clientX, clientY, root)
    if (byCaret != null) return byCaret
    return getChunkIdFromElementStackInRoot(clientX, clientY, root)
  }
  try {
    const doc = document as Document & {
      caretRangeFromPoint?(x: number, y: number): Range | null
      caretPositionFromPoint?(x: number, y: number): CaretPosition | null
    }
    if (typeof doc.caretRangeFromPoint === "function") {
      const range = doc.caretRangeFromPoint(clientX, clientY)
      if (range) {
        const id = chunkIdFromCaretNode(range.startContainer)
        if (id != null) return id
      }
    }
    if (typeof doc.caretPositionFromPoint === "function") {
      const pos = doc.caretPositionFromPoint(clientX, clientY)
      if (pos?.offsetNode) {
        const id = chunkIdFromCaretNode(pos.offsetNode)
        if (id != null) return id
      }
    }
  } catch {
    /* strict mode / unsupported */
  }
  return getChunkIdFromPoint(clientX, clientY)
}

/**
 * How long the last word stays active once the finger is over nothing (a comma, the space between
 * two words). Long enough to cross to the next word without its popup closing and reopening.
 */
export const TOUCH_GAP_CLEAR_MS = 90

export type TouchPointerClient = { x: number; y: number }

/**
 * Touch down = show tooltip for word under thumb; drag = follow word under finger;
 * lift = hide. (Press-and-explore — not tap-to-toggle per word.)
 */
export function useChunkTouchExploration(
  setActiveChunkId: Dispatch<SetStateAction<number | null>>,
  dep0: unknown,
  dep1?: unknown,
  options?: {
    /** Viewport coords for tooltip arrow while dragging (same role as mouse on desktop). */
    onTouchPointerClient?: (pt: TouchPointerClient | null) => void
    /**
     * Fires synchronously from touch handlers when the explored chunk id changes (or touch ends with null).
     * Use for WebKit TTS, which must run inside the user-gesture stack — not in a later React effect.
     */
    onExploreChunkId?: (id: number | null) => void
    /** First line of touchstart — e.g. iOS speech unlock (`speak("")` in gesture). */
    onTouchExplorationStart?: () => void
    /**
     * Right before the explored chunk id changes during touchmove/touchstart (same coords path).
     * iOS WebKit often needs a fresh empty utterance in this tick so the following `speak` isn’t dropped.
     */
    onBeforeTouchChunkIdChange?: () => void
    /**
     * Capture-phase `touchend` / `touchcancel` on the surface, before chunk handlers: chunk id
     * under the finger when a drag-to-explore gesture ends, or `null` when the touch never moved
     * past tap jitter (a still tap) or nothing was under it. Used so lifting a real explore-drag
     * does not itself count toward the tap chain on mobile — a still tap always counts.
     */
    onExplorationLiftChunk?: (chunkId: number | null) => void
  },
) {
  const ref = useRef<HTMLDivElement>(null)
  const touchExploringRef = useRef(false)
  const lastEmittedIdRef = useRef<number | null>(null)
  const pendingPointRef = useRef<{ x: number; y: number } | null>(null)
  /** touchstart point + whether the finger actually moved past tap jitter — a still
   * tap-down/tap-up must count toward TextChunk's tap chain like any other tap; only
   * a real drag-to-explore gesture should have its lift excluded (see onExplorationLiftChunk). */
  const touchStartPointRef = useRef<{ x: number; y: number } | null>(null)
  const didDragRef = useRef(false)
  const [touchExploring, setTouchExploring] = useState(false)
  const onTouchPointerRef = useRef(options?.onTouchPointerClient)
  const onExploreChunkIdRef = useRef(options?.onExploreChunkId)
  const onTouchExplorationStartRef = useRef(options?.onTouchExplorationStart)
  const onBeforeTouchChunkIdChangeRef = useRef(options?.onBeforeTouchChunkIdChange)
  const onExplorationLiftChunkRef = useRef(options?.onExplorationLiftChunk)
  // Latest callbacks for the listeners below, updated after commit rather than during render.
  // Declared before the listener effect so its handlers never see a stale callback.
  useLayoutEffect(() => {
    onTouchPointerRef.current = options?.onTouchPointerClient
    onExploreChunkIdRef.current = options?.onExploreChunkId
    onTouchExplorationStartRef.current = options?.onTouchExplorationStart
    onBeforeTouchChunkIdChangeRef.current = options?.onBeforeTouchChunkIdChange
    onExplorationLiftChunkRef.current = options?.onExplorationLiftChunk
  })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    let gapTimer: number | null = null
    const cancelGapClear = () => {
      if (gapTimer != null) window.clearTimeout(gapTimer)
      gapTimer = null
    }

    const runHitTest = () => {
      const p = pendingPointRef.current
      if (!p || !touchExploringRef.current) return
      const id = getChunkIdFromPointerClientXY(p.x, p.y, el)
      if (id == null && lastEmittedIdRef.current != null) {
        gapTimer ??= window.setTimeout(() => {
          gapTimer = null
          lastEmittedIdRef.current = null
          setActiveChunkId(null)
          onExploreChunkIdRef.current?.(null)
        }, TOUCH_GAP_CLEAR_MS)
        return
      }
      cancelGapClear()
      if (id === lastEmittedIdRef.current) return
      onBeforeTouchChunkIdChangeRef.current?.()
      lastEmittedIdRef.current = id
      setActiveChunkId(id)
      onExploreChunkIdRef.current?.(id)
    }

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      cancelGapClear()
      const t = e.touches[0]
      onTouchExplorationStartRef.current?.()
      touchExploringRef.current = true
      setTouchExploring(true)
      touchStartPointRef.current = { x: t.clientX, y: t.clientY }
      didDragRef.current = false
      pendingPointRef.current = { x: t.clientX, y: t.clientY }
      onTouchPointerRef.current?.({ x: t.clientX, y: t.clientY })
      const id = getChunkIdFromPointerClientXY(t.clientX, t.clientY, el)
      lastEmittedIdRef.current = id
      setActiveChunkId(id)
      onExploreChunkIdRef.current?.(id)
    }

    /** Real device jitter during a still tap can still fire touchmove by a few px — only
     * treat it as a drag-to-explore gesture past this distance (device-independent px). */
    const TAP_MOVE_SLOP_PX = 8

    const onTouchMove = (e: TouchEvent) => {
      if (!touchExploringRef.current || e.touches.length !== 1) return
      e.preventDefault()
      const tt = e.touches[0]
      const p = { x: tt.clientX, y: tt.clientY }
      const start = touchStartPointRef.current
      if (start && Math.hypot(p.x - start.x, p.y - start.y) > TAP_MOVE_SLOP_PX) {
        didDragRef.current = true
      }
      pendingPointRef.current = p
      onTouchPointerRef.current?.(p)
      runHitTest()
    }

    const endTouchExploration = () => {
      if (!touchExploringRef.current) return
      cancelGapClear()
      touchExploringRef.current = false
      setTouchExploring(false)
      onTouchPointerRef.current?.(null)
      lastEmittedIdRef.current = null
      setActiveChunkId(null)
      onExploreChunkIdRef.current?.(null)
      pendingPointRef.current = null
      touchStartPointRef.current = null
    }

    const onTouchEndCapture = () => {
      if (!touchExploringRef.current) return
      // A still tap-down/tap-up (no real drag) is a normal tap, not exploration — let it
      // count toward TextChunk's tap chain instead of being excluded as a "first explore".
      const liftChunkId = didDragRef.current ? lastEmittedIdRef.current : null
      onExplorationLiftChunkRef.current?.(liftChunkId)
      endTouchExploration()
    }

    /**
     * Backstop for a touch that ends without reaching the surface as touchend/touchcancel:
     * in an iOS home-screen web app a press-and-hold is taken over by the system long-press
     * gesture, and the surface never hears the lift — leaving the word highlighted with its
     * tooltip stuck open. Any of these on the window means the finger is no longer exploring.
     * Bubble phase (not capture) so a normal lift still runs onTouchEndCapture first.
     */
    const onStrayEnd = () => endTouchExploration()
    const onVisibility = () => {
      if (document.visibilityState !== "visible") endTouchExploration()
    }
    const STRAY_END_EVENTS = [
      "touchend",
      "touchcancel",
      "pointerup",
      "pointercancel",
      "click",
      "contextmenu",
      "blur",
    ] as const

    el.addEventListener("touchstart", onTouchStart, { passive: true })
    el.addEventListener("touchmove", onTouchMove, { passive: false })
    el.addEventListener("touchend", onTouchEndCapture, { capture: true })
    el.addEventListener("touchcancel", onTouchEndCapture, { capture: true })
    for (const type of STRAY_END_EVENTS) window.addEventListener(type, onStrayEnd)
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      cancelGapClear()
      el.removeEventListener("touchstart", onTouchStart)
      el.removeEventListener("touchmove", onTouchMove)
      el.removeEventListener("touchend", onTouchEndCapture, { capture: true })
      el.removeEventListener("touchcancel", onTouchEndCapture, { capture: true })
      for (const type of STRAY_END_EVENTS) window.removeEventListener(type, onStrayEnd)
      document.removeEventListener("visibilitychange", onVisibility)
      touchExploringRef.current = false
      onTouchPointerRef.current?.(null)
      setTouchExploring(false)
    }
  }, [setActiveChunkId, dep0, dep1])

  useLayoutEffect(() => {
    if (touchExploring) {
      document.body.classList.add("read-mode-touch-exploring")
    } else {
      document.body.classList.remove("read-mode-touch-exploring")
    }
    return () => {
      document.body.classList.remove("read-mode-touch-exploring")
    }
  }, [touchExploring])

  return { ref, touchExploring }
}
