import { looksLikeSectionHeading } from "@/lib/reading/section-heading"
import { PARAGRAPH_BREAK_MARKER } from "@/lib/translate/page-split"

/**
 * Where a book's chapters start, worked out from its text alone: imported books carry no chapter
 * list, only titles sitting in short paragraphs of their own.
 *
 * Stricter than {@link looksLikeSectionHeading}, which only has to decide how a line is styled. A
 * mistake here starts a new page and congratulates the reader mid-scene, so a line counts only if
 * it is numbered, names itself ("Capítulo 3", "Segunda parte", "Epílogo") or is set in capitals.
 * Books whose titles are ordinary lines ("Tres héroes") simply get no chapters.
 */

const ROMAN = "(?=[IVXLC])(?:XC|XL|L?X{0,3})(?:IX|IV|V?I{0,3})"
/** "II", "XIV." alone. Never "L" or "C": those are the letter headings of a word list. */
const ROMAN_ALONE_RE = new RegExp(`^(?![LC]\\.?$)${ROMAN}\\.?$`)
const ROMAN_TITLE_RE = new RegExp(`^${ROMAN}[.:]?\\s*[.—–-]?\\s+\\S`)
const NUMBER_ALONE_RE = /^\d{1,3}\.?$/
const ORDINAL =
  "(?:primer[oa]?|segund[oa]|tercer[oa]?|cuart[oa]|quint[oa]|sext[oa]|s[eé]ptim[oa]|octav[oa]|noven[oa]|d[eé]cim[oa]|" +
  "premi[eè]re?|deuxi[eè]me|seconde?|troisi[eè]me|quatri[eè]me|cinqui[eè]me|first|second|third|fourth|fifth)"
const NAMED_RE = new RegExp(
  `^(?:(?:cap[ií]tulo|chapitre|chapter|canto|chant|libro|livre|book|parte|partie|part|acto|acte)\\s+(?:${ORDINAL}|\\d{1,3}|[IVXLC]+|un[oa]?|dos|tres|one|two|three)(?![\\p{L}\\p{N}])` +
    `|${ORDINAL}\\s+(?:parte|partie|part)$` +
    `|(?:pr[oó]logo|prologue|ep[ií]logo|[eé]pilogue|epilogue)$)`,
  "iu",
)
const THE_END_RE = /^(?:fin|the end)$/i

export function isChapterTitle(text: string): boolean {
  const t = text.trim()
  if (!t || t.length > 60 || t.includes("\n") || THE_END_RE.test(t)) return false
  if (ROMAN_ALONE_RE.test(t) || NUMBER_ALONE_RE.test(t)) return true
  const capitals = t === t.toUpperCase()
  // A numbered title in capitals may end in a question or a period ("VIII. ¿QUIÉN ES?").
  if (capitals && ROMAN_TITLE_RE.test(t)) return true
  if (!looksLikeSectionHeading(t)) return false
  return NAMED_RE.test(t) || (capitals && (t.match(/\p{L}/gu)?.length ?? 0) >= 3)
}

/** "3" and "II" read as nothing on their own, away from the page they headed. */
function displayTitle(title: string): string {
  const t = title.trim()
  return NUMBER_ALONE_RE.test(t) || ROMAN_ALONE_RE.test(t) ? `Chapter ${t.replace(/\.$/, "")}` : t
}

export type ChapterStart = {
  /** Index of the piece (see `buildSentencePages`) the chapter's title starts at. */
  piece: number
  title: string | null
  /** Words of text from here to the next chapter, titles left out. */
  words: number
  /** Its opening sentence. */
  firstLine: string
}

/** Text shorter than this between two titles (a contents page, a run of tiny sections) isn't a chapter. */
const MIN_CHAPTER_WORDS = 150
/** Bare numbers closer together than this are printed page numbers, not chapters. */
const MIN_NUMBERED_CHAPTER_WORDS = 450

export function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length
}

function median(values: number[]): number {
  if (values.length === 0) return 0
  return [...values].sort((a, b) => a - b)[values.length >> 1]!
}

/**
 * The chapters of a book given as its flat run of page pieces. The first entry is always piece 0,
 * with no title when the book opens straight into its text. A book with no chapters gives just that.
 */
export function findChapterStarts(pieces: readonly string[], ignoreBareNumbers = false): ChapterStart[] {
  const chapters: ChapterStart[] = [{ piece: 0, title: null, words: 0, firstLine: "" }]
  let pending = null as { piece: number; title: string } | null
  let numbered = 0

  for (let i = 0; i < pieces.length; ) {
    let end = i + 1
    while (end < pieces.length && !pieces[end]!.startsWith(PARAGRAPH_BREAK_MARKER)) end++
    const text = pieces.slice(i, end).join(" ").replaceAll(PARAGRAPH_BREAK_MARKER, "").trim()
    const bareNumber = NUMBER_ALONE_RE.test(text)
    // A paragraph at the very end introduces nothing, whatever it looks like.
    if (end < pieces.length && isChapterTitle(text) && !(bareNumber && ignoreBareNumbers)) {
      // "SEGUNDA PARTE" then "16": one chapter, starting at the first and named by the last.
      pending = { piece: pending?.piece ?? i, title: displayTitle(text) }
      if (bareNumber) numbered++
    } else if (text && !(pending && looksLikeSectionHeading(text)) && !(bareNumber && ignoreBareNumbers)) {
      let current = chapters[chapters.length - 1]!
      if (pending) {
        if (current.words >= MIN_CHAPTER_WORDS) {
          current = { piece: pending.piece, title: pending.title, words: 0, firstLine: "" }
          chapters.push(current)
        } else if (current.words === 0) {
          current.title = pending.title
        }
        pending = null
      }
      if (!current.firstLine) current.firstLine = pieces[i]!.replaceAll(PARAGRAPH_BREAK_MARKER, "").trim()
      current.words += countWords(text)
    }
    i = end
  }

  if (!ignoreBareNumbers && numbered > 2) {
    const gaps = chapters.filter((c) => /^Chapter \d/.test(c.title ?? "")).map((c) => c.words)
    if (median(gaps) < MIN_NUMBERED_CHAPTER_WORDS) return findChapterStarts(pieces, true)
  }
  return chapters
}

/** A closing screen every page or two would be a nuisance (Platero y yo), so short-chaptered books get none. */
const MIN_MEDIAN_WORDS_FOR_ENDING = 400
const MIN_WORDS_FOR_ENDING = 250

export type ChapterEnding = {
  /** 0-based page the chapter starts on. */
  startPage: number
  /** 0-based last page of the chapter: the ending shows when the reader turns past it. */
  lastPage: number
  title: string | null
  words: number
  next: { title: string | null; firstLine: string }
}

/** The chapter endings of a paged book, by last page. The book's own last page isn't one. */
export function findChapterEndings(pages: readonly (readonly string[])[]): Map<number, ChapterEnding> {
  const endings = new Map<number, ChapterEnding>()
  const chapters = findChapterStarts(pages.flat())
  if (chapters.length < 2 || median(chapters.map((c) => c.words)) < MIN_MEDIAN_WORDS_FOR_ENDING) return endings

  const pageStartingAt = new Map<number, number>()
  let piece = 0
  pages.forEach((page, i) => {
    pageStartingAt.set(piece, i)
    piece += page.length
  })
  for (let c = 0; c + 1 < chapters.length; c++) {
    const { title, words, piece: startPiece } = chapters[c]!
    const next = chapters[c + 1]!
    const startPage = pageStartingAt.get(startPiece)
    const nextPage = pageStartingAt.get(next.piece)
    if (startPage == null || nextPage == null || words < MIN_WORDS_FOR_ENDING) continue
    endings.set(nextPage - 1, {
      startPage,
      lastPage: nextPage - 1,
      title,
      words,
      next: { title: next.title, firstLine: next.firstLine },
    })
  }
  return endings
}
