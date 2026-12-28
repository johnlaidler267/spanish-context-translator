import { useCallback, useEffect, useRef, useState } from "react"
import {
  findAutoCharacterCard,
  scanForPeople,
  type AutoCharacterCard,
  type Mention,
} from "@/lib/characters/auto-characters"
import {
  findCharacterCard,
  loadCharacterBook,
  type CharacterBook,
  type CharacterCard,
} from "@/lib/characters/character-cards"
import { getStoredLanguageLearningPreferences } from "@/lib/storage/language-learning-preferences"
import { pageSourceText } from "@/lib/translate/page-split"

/** Looks up a tapped chunk on the current page; the page text either side places it in the book. */
export type FindCharacter = (
  chunk: string,
  pageTextBefore: string,
  pageTextAfter: string,
) => CharacterCard | AutoCharacterCard | null

type PeopleScan = {
  contentId: string
  steps: ReturnType<typeof scanForPeople>
  people: Set<string> | null
}

const joinPages = (pages: string[][]) => pages.map(pageSourceText).join(" ")

/**
 * Splits a page's source text around the tapped chunk. The rendered text either side drops some
 * spaces between chunks, which would run words together in a quote, so only its letters are used
 * to find the place. Falls back to the rendered text if the two don't line up.
 */
export function splitPageAt(pageText: string, before: string, chunk: string, after: string) {
  const isSpace = (c: string) => /[\s\u2063]/.test(c)
  const upTo = (from: number, letters: string): number => {
    let at = from
    for (const c of letters) {
      if (isSpace(c)) continue
      while (at < pageText.length && isSpace(pageText[at]!)) at++
      if (!pageText.startsWith(c, at)) return -1
      at += c.length
    }
    return at
  }
  const start = upTo(0, before)
  const end = start === -1 ? -1 : upTo(start, chunk)
  if (end === -1) return { before, after }
  const chunkStart = start + /^[\s\u2063]*/.exec(pageText.slice(start))![0].length
  return { before: pageText.slice(0, chunkStart), after: pageText.slice(end) }
}

/** Adds the page each mention is on. `mentions` are in book order, placed in `joinPages(pages)`. */
export function placeOnPages(mentions: Mention[], pages: string[][]): Mention[] {
  let page = 0
  let pageEnd = pageSourceText(pages[0] ?? []).length
  return mentions.map((m) => {
    while (m.at > pageEnd && page < pages.length - 1) {
      page++
      pageEnd += 1 + pageSourceText(pages[page]!).length
    }
    return { ...m, page }
  })
}

/** Let the opened page settle before going through the book for names. */
const SCAN_START_DELAY_MS = 1500

function stepScan(scan: PeopleScan) {
  const step = scan.steps.next()
  if (step.done) scan.people = step.value
}

/**
 * Character cards for the open book: hand-written ones where they exist, automatic ones for a
 * Library upload (`isUpload`), and always null for anything else.
 */
export function useCharacterCards(
  contentId: string | null,
  pages: string[][],
  pageIndex: number,
  isUpload = false,
): FindCharacter {
  const [loaded, setLoaded] = useState<{ contentId: string; book: CharacterBook } | null>(null)

  useEffect(() => {
    let stale = false
    loadCharacterBook(contentId)
      ?.then((book) => {
        if (!stale && contentId) setLoaded({ contentId, book })
      })
      // Without the cards a name just opens the normal explanation.
      .catch((err) => console.error("[useCharacterCards]", err))
    return () => {
      stale = true
    }
  }, [contentId])

  // Who the people in an uploaded book are: worked out once per open book, a slice at a time.
  const scanRef = useRef<PeopleScan | null>(null)
  const getScan = useCallback((): PeopleScan | null => {
    if (!isUpload || !contentId || pages.length === 0) return null
    if (scanRef.current?.contentId !== contentId) {
      scanRef.current = { contentId, steps: scanForPeople(joinPages(pages)), people: null }
    }
    return scanRef.current
  }, [isUpload, contentId, pages])

  useEffect(() => {
    if (!isUpload) return
    let timer = setTimeout(function next() {
      const scan = getScan()
      if (!scan || scan.people) return
      stepScan(scan)
      timer = setTimeout(next, 0)
    }, SCAN_START_DELAY_MS)
    return () => clearTimeout(timer)
  }, [isUpload, getScan])

  return useCallback(
    (chunk, before, after) => {
      // Cards are in English, about a book in another language.
      const { native, learning } = getStoredLanguageLearningPreferences()
      if (native !== "english" || learning === "english") return null

      const earlierPages = () => joinPages(pages.slice(0, pageIndex))
      if (loaded && loaded.contentId === contentId) {
        return findCharacterCard(loaded.book, chunk, `${earlierPages()} ${before}`, after)
      }
      if (!/\p{Lu}/u.test(chunk)) return null
      const scan = getScan()
      if (!scan) return null
      while (!scan.people) stepScan(scan) // tapped before the background pass finished
      const page = splitPageAt(pageSourceText(pages[pageIndex] ?? []), before, chunk, after)
      const earlier = pageIndex > 0 ? `${earlierPages()} ` : ""
      const card = findAutoCharacterCard(scan.people, chunk, earlier + page.before, page.after)
      return card && { ...card, timeline: placeOnPages(card.timeline, pages) }
    },
    [loaded, contentId, pages, pageIndex, getScan],
  )
}
