import { useLayoutEffect, useRef, type RefObject } from "react"

export type TurnDirection = 1 | -1

const TURN_MS = 320
const TURN_SHIFT_PX = 28
/** Read mode changes page first and settles on that page's first or last step a moment later. */
const SETTLE_MS = 120

/**
 * The new page comes in from the side it was turned from: the right going forward, the left going
 * back. Nothing plays on first mount unless `enterFrom` says the page was turned to (e.g. from a
 * chapter ending, which replaces the page while it shows).
 *
 * Uses element.animate rather than a CSS class so a quick second turn restarts it, and so it can't
 * leave a transform behind on the text.
 */
export function usePageTurnMotion(
  ref: RefObject<HTMLElement | null>,
  page: number,
  step = 0,
  enterFrom: TurnDirection | null = null,
) {
  const last = useRef<{ page: number; step: number; turnedAt: number; direction: TurnDirection } | null>(null)

  useLayoutEffect(() => {
    const prev = last.current
    if (prev && prev.page === page && prev.step === step) return
    const now = performance.now()
    if (!prev && enterFrom == null) {
      last.current = { page, step, turnedAt: -Infinity, direction: 1 }
      return
    }
    let direction: TurnDirection
    let turnedAt = -Infinity
    if (!prev) {
      direction = enterFrom!
      turnedAt = now
    } else if (prev.page !== page) {
      direction = page > prev.page ? 1 : -1
      turnedAt = now
    } else if (now - prev.turnedAt < SETTLE_MS) {
      direction = prev.direction
      turnedAt = prev.turnedAt
    } else {
      direction = step > prev.step ? 1 : -1
    }
    last.current = { page, step, turnedAt, direction }

    const el = ref.current
    if (!el?.animate) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.animate(
      calm
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [{ opacity: 0, transform: `translateX(${direction * TURN_SHIFT_PX}px)` }, { opacity: 1, transform: "none" }],
      { duration: calm ? 160 : TURN_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    )
  }, [ref, page, step, enterFrom])
}
