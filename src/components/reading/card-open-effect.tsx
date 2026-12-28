"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { SIDEBAR_COLLAPSED_PX } from "@/components/landing/landing-sidebar"
import { PageWords } from "@/components/reading/page-words"

/** How long the tapped card takes to grow to the size of the reading page. */
const GROW_MS = 340
const EASING = "cubic-bezier(0.35, 0.4, 0.1, 1)"
/** The reader takes over from here at the earliest, once the eased growth has all but arrived. */
const CLEAR_FROM_MS = 260
const CLEAR_MS = 160
/** Longest the words stand in for a page whose translation is still on its way. */
const MAX_HOLD_MS = 1500
/** Where the first line sits inside the card before it moves to its place on the page. */
const WORDS_INSET_PX = { x: 14, y: 10 }

export type PageWordsContent = { text: string; pageIndex: number; topFillPaddingPx?: number }

export type CardOpening = {
  /** Where the tapped card was. */
  card: DOMRect
  /** The area the reading page will fill (beside the sidebar on desktop, everything on a phone). */
  page: DOMRect
  title: string
  /** The first page's opening, when it's known at the tap (a piece not started yet). */
  words: PageWordsContent | null
  /** A copy of the card, shown on the sheet until there are words to show. */
  face: HTMLElement | null
  /** The open has finished, whether or not it got as far as the reading page. */
  done: boolean
}

export function cardOpeningFrom(card: HTMLElement, title: string, words: PageWordsContent | null): CardOpening {
  const main = (card.closest("main") ?? document.documentElement).getBoundingClientRect()
  // The desktop sidebar is only wide while the mouse is over it. Coming straight from it to a
  // card, it's still closing, so aim for where the page will be once it has.
  const left = Math.min(main.left, SIDEBAR_COLLAPSED_PX)
  const page = new DOMRect(left, main.top, main.right - left, main.height)
  return {
    card: card.getBoundingClientRect(),
    page,
    title,
    words,
    face: words ? null : (card.cloneNode(true) as HTMLElement),
    done: false,
  }
}

/**
 * The landing page's opening effect: the tapped card grows into the reading page with its first
 * lines already on it, moving to exactly where the reader will set them, then the reader takes
 * over. It never holds the open up: the reader mounts underneath whenever it's ready. If the open
 * is refused or fails, the sheet clears back to the landing page. With "reduce motion" on, it
 * only fades.
 *
 * Only transform and opacity move, so it stays smooth while the main thread lays out the pages.
 * The paper scales, but words can't without distorting, so they're cropped to the same growing
 * box by two page-sized clips that slide: one cuts the left and top edges, the other the right
 * and bottom. It sits under the loading overlay (z-60), which still comes up on a slow connection.
 */
export function CardOpenEffect({
  opening,
  pageWords,
  holding,
  onGone,
}: {
  opening: CardOpening
  /** The page the reader is opening on, once known; replaces the guess made at the tap. */
  pageWords: PageWordsContent | null
  /** The reader is up but its page is still being translated. */
  holding: boolean
  onGone: () => void
}) {
  const { card, page, face, done } = opening
  const words = pageWords ?? opening.words
  const rootRef = useRef<HTMLDivElement>(null)
  const paperRef = useRef<HTMLDivElement>(null)
  const leftTopRef = useRef<HTMLDivElement>(null)
  const rightBottomRef = useRef<HTMLDivElement>(null)
  const wordsRef = useRef<HTMLDivElement>(null)
  const faceRef = useRef<HTMLDivElement>(null)
  const startedAt = useRef(0)

  useLayoutEffect(() => {
    const root = rootRef.current!
    startedAt.current = performance.now()
    // Measured before anything moves, so this is where the first line will end up.
    const firstLine = wordsRef.current!.querySelector("[data-page-words]")?.getBoundingClientRect()
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const animations = [
      root.animate([{ opacity: 0 }, { opacity: 1 }], { duration: still ? CLEAR_MS : 60, easing: "ease-out" }),
    ]
    if (!still) {
      const left = card.left - page.left
      const top = card.top - page.top
      const right = page.right - card.right
      const bottom = page.bottom - card.bottom
      const settle = (el: HTMLElement, from: string, to = "translate(0px, 0px)") =>
        animations.push(el.animate([{ transform: from }, { transform: to }], { duration: GROW_MS, easing: EASING }))

      settle(
        paperRef.current!,
        `translate(${left}px, ${top}px) scale(${card.width / page.width}, ${card.height / page.height})`,
        "translate(0px, 0px) scale(1, 1)",
      )
      settle(leftTopRef.current!, `translate(${left}px, ${top}px)`)
      settle(rightBottomRef.current!, `translate(${-left - right}px, ${-top - bottom}px)`)
      // Inside both clips, so undo the second one's slide first.
      settle(faceRef.current!, `translate(${left + right}px, ${top + bottom}px)`)
      if (firstLine) {
        const x = left + WORDS_INSET_PX.x - (firstLine.left - page.left)
        const y = top + WORDS_INSET_PX.y - (firstLine.top - page.top)
        settle(wordsRef.current!, `translate(${x + right}px, ${y + bottom}px)`)
      } else {
        // Nothing to start from yet: the words appear in place when they arrive.
        settle(wordsRef.current!, `translate(${right}px, ${bottom}px)`)
      }
    }
    return () => animations.forEach((a) => a.cancel())
  }, [card, page])

  useLayoutEffect(() => {
    if (face) faceRef.current?.replaceChildren(face)
  }, [face])

  const onGoneRef = useRef(onGone)
  useEffect(() => {
    onGoneRef.current = onGone
  }, [onGone])

  useEffect(() => {
    if (!done) return
    let clear: Animation | null = null
    const wait = Math.max(holding ? MAX_HOLD_MS : 0, CLEAR_FROM_MS - (performance.now() - startedAt.current))
    const timer = window.setTimeout(() => {
      clear = rootRef.current!.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: CLEAR_MS,
        easing: "ease-out",
        fill: "forwards",
      })
      clear.onfinish = () => onGoneRef.current()
    }, wait)
    return () => {
      window.clearTimeout(timer)
      clear?.cancel()
    }
  }, [done, holding])

  return createPortal(
    <div
      ref={rootRef}
      aria-hidden
      inert
      data-testid="card-open-effect"
      className="card-open-effect"
      style={{ left: page.left, top: page.top, width: page.width, height: page.height }}
    >
      <div ref={paperRef} data-testid="card-open-paper" className="card-open-effect__paper" />
      <div ref={leftTopRef} className="card-open-effect__clip">
        <div ref={rightBottomRef} className="card-open-effect__clip">
          <div ref={wordsRef} className="card-open-effect__words">
            {words && (
              <PageWords
                text={words.text}
                isFirstPage={words.pageIndex === 0}
                title={opening.title}
                topFillPaddingPx={words.topFillPaddingPx}
              />
            )}
          </div>
          <div
            ref={faceRef}
            className="card-open-effect__face"
            style={{ width: card.width, height: card.height, opacity: words ? 0 : 1 }}
          />
        </div>
      </div>
    </div>,
    document.body,
  )
}
