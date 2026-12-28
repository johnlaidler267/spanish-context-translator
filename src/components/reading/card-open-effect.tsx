"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { SIDEBAR_COLLAPSED_PX } from "@/components/landing/landing-sidebar"

/** How long the tapped card takes to grow to the size of the reading page. */
const GROW_MS = 340
/** The sheet starts clearing here, once the eased growth has all but arrived. */
const CLEAR_FROM_MS = 240
const CLEAR_MS = 160

export type CardOpening = {
  /** Where the tapped card was. */
  card: DOMRect
  /** The area the reading page will fill (beside the sidebar on desktop, everything on a phone). */
  page: DOMRect
  /** The open has finished, whether or not it got as far as the reading page. */
  done: boolean
}

export function cardOpeningFrom(card: HTMLElement): CardOpening {
  const main = (card.closest("main") ?? document.documentElement).getBoundingClientRect()
  // The desktop sidebar is only wide while the mouse is over it. Coming straight from it to a
  // card, it's still closing, so aim for where the page will be once it has.
  const left = Math.min(main.left, SIDEBAR_COLLAPSED_PX)
  const page = new DOMRect(left, main.top, main.right - left, main.height)
  return { card: card.getBoundingClientRect(), page, done: false }
}

/**
 * The landing page's opening effect: a blank sheet of the reading page's own paper grows out of
 * the tapped card while the piece loads, then clears to show the text. It never holds the open
 * up: the reader mounts underneath whenever it's ready. If the open is refused or fails, the
 * sheet clears back to the landing page. With "reduce motion" on, it only fades.
 *
 * Only transform and opacity move, so it stays smooth while the main thread lays out the pages.
 * It sits under the loading overlay (z-60), which still comes up on a slow connection.
 */
export function CardOpenEffect({ opening, onGone }: { opening: CardOpening; onGone: () => void }) {
  const { card, page, done } = opening
  const sheetRef = useRef<HTMLDivElement>(null)
  const startedAt = useRef(0)

  useLayoutEffect(() => {
    const sheet = sheetRef.current
    if (!sheet) return
    startedAt.current = performance.now()
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const animations = [
      sheet.animate([{ opacity: 0 }, { opacity: 1 }], { duration: still ? CLEAR_MS : 90, easing: "ease-out" }),
    ]
    if (!still) {
      const from =
        `translate(${card.left - page.left}px, ${card.top - page.top}px) ` +
        `scale(${card.width / page.width}, ${card.height / page.height})`
      animations.push(
        sheet.animate([{ transform: from }, { transform: "translate(0px, 0px) scale(1, 1)" }], {
          duration: GROW_MS,
          easing: "cubic-bezier(0.35, 0.4, 0.1, 1)",
        }),
      )
    }
    return () => animations.forEach((a) => a.cancel())
  }, [card, page])

  const onGoneRef = useRef(onGone)
  useEffect(() => {
    onGoneRef.current = onGone
  }, [onGone])

  useEffect(() => {
    const sheet = sheetRef.current
    if (!done || !sheet) return
    const clear = sheet.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay: Math.max(0, CLEAR_FROM_MS - (performance.now() - startedAt.current)),
      duration: CLEAR_MS,
      easing: "ease-out",
      fill: "forwards",
    })
    clear.onfinish = () => onGoneRef.current()
    return () => clear.cancel()
  }, [done])

  return createPortal(
    <div
      ref={sheetRef}
      aria-hidden
      data-testid="card-open-effect"
      className="card-open-effect"
      style={{ left: page.left, top: page.top, width: page.width, height: page.height }}
    />,
    document.body,
  )
}
