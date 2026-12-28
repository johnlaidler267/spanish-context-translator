/**
 * How the phrase popup moves. Every phrase owns its own popup element (see TextChunk), so
 * "the popup glides to the next phrase" is an illusion made here: the popup that opens starts out
 * exactly where the one that just closed was, at that one's size, and eases into its own place.
 *
 * All of it is Web Animations on top of the popup's real styles: the popup's `left`/`top` stay
 * the truth and keep following the finger while a glide plays, and a browser without the API (or
 * a reader with reduced motion on) simply gets the popup in its final place.
 */

export interface PopupBox {
  left: number
  top: number
  width: number
  height: number
  /** Arrow center, measured from the popup's left edge. */
  arrowX: number
  placement: "above" | "below"
}

export interface PopupElements {
  popup: HTMLElement
  /** The painted card behind the text; resized on its own so the text never stretches. */
  card: HTMLElement
  arrow: HTMLElement
  body: HTMLElement
}

export const POPUP_ENTER_MS = 120
export const POPUP_GLIDE_MS = 140
/** A popup opening this soon after another one closed is a move, not a fresh open. */
export const POPUP_HANDOFF_MS = 120
const EASE_OUT = "cubic-bezier(0.2, 0.8, 0.2, 1)"

/** The most recent popup: where it is headed, and where it set out from if it is mid-glide. */
let last: {
  owner: object
  from: PopupBox | null
  to: PopupBox
  glide: Animation | null
  closedAt: number | null
} | null = null

export function blendPopupBox(from: PopupBox, to: PopupBox, progress: number): PopupBox {
  const mix = (a: number, b: number) => a + (b - a) * progress
  return {
    left: mix(from.left, to.left),
    top: mix(from.top, to.top),
    width: mix(from.width, to.width),
    height: mix(from.height, to.height),
    arrowX: mix(from.arrowX, to.arrowX),
    placement: to.placement,
  }
}

/** Where the previous popup looked to be, if it closed recently enough to glide from. */
function handoffBox(owner: object, now: number): PopupBox | null {
  if (!last || last.owner === owner) return null
  if (last.closedAt != null && now - last.closedAt > POPUP_HANDOFF_MS) return null
  // Sliding fast can leave one phrase mid-glide: carry on from where the card actually was.
  const progress = last.from ? last.glide?.effect?.getComputedTiming().progress : null
  return last.from && progress != null ? blendPopupBox(last.from, last.to, progress) : last.to
}

function prefersReducedMotion(): boolean {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/** Call once per opening, before the browser paints, with the popup already in its final place. */
export function popupOpened(owner: object, els: PopupElements, box: PopupBox): void {
  const from = handoffBox(owner, performance.now())
  last = { owner, from: null, to: box, glide: null, closedAt: null }
  if (typeof els.popup.animate !== "function" || prefersReducedMotion()) return

  if (!from) {
    // Grow out of the phrase: scale from the tip of the arrow, which points at it.
    const tip = els.arrow.offsetHeight / 2
    const origin = `${box.arrowX}px ${box.placement === "above" ? `calc(100% + ${tip}px)` : `-${tip}px`}`
    els.popup.animate(
      [
        { opacity: 0, transform: "scale(0.8)", transformOrigin: origin },
        { opacity: 1, transform: "none", transformOrigin: origin },
      ],
      { duration: POPUP_ENTER_MS, easing: EASE_OUT },
    )
    return
  }

  const timing = { duration: POPUP_GLIDE_MS, easing: EASE_OUT }
  last.from = from
  last.glide = els.popup.animate(
    [{ transform: `translate(${from.left - box.left}px, ${from.top - box.top}px)` }, { transform: "none" }],
    timing,
  )
  els.card.animate(
    [
      { width: `${from.width}px`, height: `${from.height}px` },
      { width: `${box.width}px`, height: `${box.height}px` },
    ],
    timing,
  )
  // `translate`, not `left`: the arrow's `left` keeps tracking the finger underneath.
  els.arrow.animate([{ translate: `${from.arrowX - box.arrowX}px 0` }, { translate: "0 0" }], timing)
  els.body.animate([{ opacity: 0 }, { opacity: 1 }], timing)
}

/** The open popup moved (it follows the finger): the next glide starts from here. */
export function popupMoved(owner: object, box: PopupBox): void {
  if (last?.owner === owner) last.to = box
}

export function popupClosed(owner: object): void {
  if (last?.owner === owner) last.closedAt = performance.now()
}
