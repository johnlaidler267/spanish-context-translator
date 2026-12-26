import { looksLikeSectionHeading } from "@/lib/reading/section-heading"
import { PARAGRAPH_BREAK_MARKER } from "@/lib/translate/page-split"

/** Keep adding sentences until the line has at least this much to say ("Ya lo sé." alone doesn't). */
const MIN_CHARS = 60
/** Roughly what the card's three lines hold; the CSS clamp handles the exact fit. */
const MAX_CHARS = 200

/** Same pace the Discover catalog's own reading times use (see publishDiscoverResource). */
const WORDS_PER_MINUTE = 200
/** An upload only records its character count; Spanish and French prose average about this per word. */
const CHARS_PER_WORD = 6

/**
 * The line shown on the landing page's main Continue Reading card: the first whole sentence or two
 * on the page the reader stopped on. Skips a chapter title, and the tail of a sentence that began
 * on the previous page, since neither reads as a sentence on its own.
 */
export function resumeLineFromSentences(sentences: string[]): string {
  const clean = (s: string) => s.replaceAll(PARAGRAPH_BREAK_MARKER, "").replace(/\s+/g, " ").trim()
  let pieces = sentences.map((raw) => ({ raw, text: clean(raw) })).filter((p) => p.text !== "")
  if (pieces.length > 1 && /^[\p{Ll},;:)]/u.test(pieces[0]!.text)) pieces = pieces.slice(1)
  while (pieces.length > 1 && !pieces[0]!.raw.trim().includes("\n") && looksLikeSectionHeading(pieces[0]!.text)) {
    pieces = pieces.slice(1)
  }

  let line = ""
  for (const { text } of pieces) {
    if (line.length >= MIN_CHARS) break
    if (line && line.length + 1 + text.length > MAX_CHARS) break
    line = line ? `${line} ${text}` : text
  }
  if (line.length <= MAX_CHARS) return line
  const cut = line.slice(0, MAX_CHARS)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 1)).replace(/[\s,;:]+$/u, "")}…`
}

/** Minutes from the top of the current page to the end, or null when the page count isn't known. */
export function minutesLeft(
  position: { pageIndex: number; totalPages?: number },
  length: { words: number } | { chars: number },
): number | null {
  const { pageIndex, totalPages } = position
  const words = "words" in length ? length.words : length.chars / CHARS_PER_WORD
  if (!totalPages || totalPages <= 0 || !(words > 0)) return null
  const fraction = Math.min(1, Math.max(0, (totalPages - pageIndex) / totalPages))
  return Math.max(1, Math.round((words * fraction) / WORDS_PER_MINUTE))
}

export function formatTimeLeft(minutes: number): string {
  return minutes < 60 ? `${minutes} min left` : `${Math.round(minutes / 60)} hr left`
}
