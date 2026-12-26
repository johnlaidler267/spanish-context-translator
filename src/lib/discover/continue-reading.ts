import type { ContentItem } from "@/lib/discover/content-data"
import { itemsForLearningLanguage } from "@/lib/discover/discover-catalog"
import type { LearningLanguage } from "@/lib/storage/language-learning-preferences"
import { libraryBooksForLearningLanguage, type LibraryEpub } from "@/lib/storage/epub-library"
import { minutesLeft } from "@/lib/reading/resume-line"
import type { RecentlyViewedEntry } from "@/lib/storage/reading-progress-storage"

/** Same rounding/clamp as reading-progress-storage.ts's `getReadingProgressPercent` -- kept in
 *  sync here since this module works off `RecentlyViewedEntry`s directly rather than re-reading
 *  localStorage per id. */
function percentFor(entry: RecentlyViewedEntry): number | null {
  if (!entry.totalPages || entry.totalPages <= 0) return null
  return Math.min(100, Math.max(1, Math.round(((entry.pageIndex + 1) / entry.totalPages) * 100)))
}

/** Loose "is this the same book" key -- case, whitespace and curly-vs-straight apostrophes
 *  differ between an EPUB's own metadata and a hand-typed Discover publish form. */
function bookKey(title: string, author: string | null): string {
  const norm = (s: string) =>
    s.normalize("NFC").replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim().toLowerCase()
  return `${norm(title)}\u0000${norm(author ?? "")}`
}

/** One row of the landing page's Continue Reading section -- either a Discover catalog item or
 *  one of the reader's own uploaded books, tagged so the caller knows which card/resume handler
 *  to use for it. */
export type ContinueReadingItem =
  | ({ kind: "discover"; content: ContentItem } & ContinueReadingPosition)
  | ({ kind: "library"; book: LibraryEpub } & ContinueReadingPosition)

interface ContinueReadingPosition {
  percent: number | null
  /** Rough minutes to the end; null when the page count was never recorded. */
  minutesLeft: number | null
  /** The sentence they stopped on, when this browser knows it. */
  resumeLine: string | null
  sentenceIndex: number | null
}

/**
 * Merges "recently viewed" progress entries (which cover Discover items and personal-library
 * books alike -- both are just `content_id`s in the same `reading_progress` store, see
 * reading-progress-storage.ts) against the current Discover catalog and library listing, and
 * returns up to `limit` rows in the same order as `recent` -- i.e. by actual last-read recency,
 * not grouped by source.
 *
 * `recent` should be fetched with a lookback larger than `limit`: an entry whose content has
 * since been removed from the Discover catalog or deleted from the library is silently skipped
 * rather than counted against the cap, so passing exactly `limit` raw entries can under-fill the
 * result even when older, still-valid entries exist further back.
 *
 * The same book can also live under several ids -- an EPUB uploaded twice gets two
 * `user_epubs` rows, and a library book published to Discover gets a third -- each with its
 * own progress entry. Only the most recently read copy is shown (matched by title + author),
 * so the row doesn't fill up with repeats of one book.
 *
 * Both sources are limited to the language the reader is currently learning, so switching to
 * French hides Spanish books (their progress is untouched -- switching back shows them again).
 * An upload whose language isn't known is shown in every language.
 */
export function buildContinueReadingItems(
  recent: RecentlyViewedEntry[],
  catalog: ContentItem[],
  libraryBooks: LibraryEpub[],
  limit: number,
  learning: LearningLanguage,
): ContinueReadingItem[] {
  const byId = new Map(itemsForLearningLanguage(catalog, learning).map((item) => [item.id, item]))
  const libraryById = new Map(
    libraryBooksForLearningLanguage(libraryBooks, learning).map((book) => [book.id, book]),
  )
  const result: ContinueReadingItem[] = []
  const seenBooks = new Set<string>()

  for (const entry of recent) {
    if (result.length >= limit) break
    const content = byId.get(entry.contentId)
    const book = content ? undefined : libraryById.get(entry.contentId)
    if (!content && !book) continue
    const key = content ? bookKey(content.title, content.author) : bookKey(book!.title, book!.author)
    if (seenBooks.has(key)) continue
    seenBooks.add(key)
    const position = {
      percent: percentFor(entry),
      minutesLeft: minutesLeft(entry, content ? { words: content.wordCount } : { chars: book!.charCount }),
      resumeLine: entry.resumeLine ?? null,
      sentenceIndex: entry.sentenceIndex ?? null,
    }
    result.push(
      content ? { kind: "discover", content, ...position } : { kind: "library", book: book!, ...position },
    )
  }

  return result
}
