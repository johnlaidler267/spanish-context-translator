import { isChapterTitle } from "@/lib/reading/chapters"

/** A shorter opening may not fill the two lines the big letter stands on. */
const MIN_CHARS_AFTER_TITLE = 100

/**
 * Whether a paragraph's opening text can carry the article drop cap.
 *
 * CSS `::first-letter` pulls opening punctuation like ¿ ¡ « “ along with the letter, which reads
 * fine. But a dialogue dash (—, –, -) isn't "opening punctuation" to the browser, so a paragraph
 * starting "—¿Quiénes…" floats the dash alone at 3x size — a big orange bar with the real text
 * pushed beside it. Only show the drop cap when a letter follows any opening punctuation.
 */
export function canShowDropCap(text: string): boolean {
  return /^\s*[¿¡«“‘"'(\[]*\p{L}/u.test(text)
}

/**
 * Which of a prose page's blocks gets the drop cap, or -1: the first paragraph of the book, or of
 * a chapter whose title opens the page. ArticleContent and the page-fit probe both ask here, so
 * what is measured is what renders.
 */
export function dropCapBlock(blocks: { text: string; isHeading: boolean }[], isFirstPage: boolean): number {
  const first = blocks.findIndex((b) => !b.isHeading)
  if (first < 0) return -1
  const text = blocks[first]!.text
  if (!canShowDropCap(text)) return -1
  if (blocks.slice(0, first).some((b) => isChapterTitle(b.text))) return text.length >= MIN_CHARS_AFTER_TITLE ? first : -1
  return isFirstPage ? first : -1
}
