import { useCallback, useEffect, useState } from "react"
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
) => CharacterCard | null

/** Character cards for the open book (null-returning for books that have none). */
export function useCharacterCards(
  contentId: string | null,
  pages: string[][],
  pageIndex: number,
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

  return useCallback(
    (chunk, before, after) => {
      if (!loaded || loaded.contentId !== contentId) return null
      // Cards are written in English only.
      if (getStoredLanguageLearningPreferences().native !== "english") return null
      const earlierPages = pages.slice(0, pageIndex).map(pageSourceText).join(" ")
      return findCharacterCard(loaded.book, chunk, `${earlierPages} ${before}`, after)
    },
    [loaded, contentId, pages, pageIndex],
  )
}
