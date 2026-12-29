/**
 * Checking a written sentence against the book's, phrase by phrase, without AI.
 *
 * It never says "wrong": a sentence has many good translations and this only knows the book's
 * wording plus a few listed alternatives. What it can't match goes to the AI check
 * (write-ai-check.ts), with the difference shown in the meantime.
 */
import { quoteOf, wordingsOf, type WritePhrase, type WriteSentence } from "@/lib/learn/write-sentences"

/** A word and whether to point at it. */
export type MarkedWord = { text: string; mark: boolean }

/** Where the reader's right wording isn't the book's: "linda" for "bonita". `book` is "" for a word it leaves out. */
export type Swap = { yours: string; book: string }

/** A typo: what was typed and the word it was meant to be. */
export type Slip = { words: string; fix: string }

export type WriteCheck = {
  /** same: the book's words. variant: a listed alternative. reordered: same words, other order. */
  kind: "same" | "variant" | "reordered" | "differs"
  /** The words are right but some accents are missing or misplaced. */
  accents: boolean
  /** The right spelling of words that were a keystroke off. */
  misspelled: string[]
  yours: MarkedWord[]
  book: MarkedWord[]
  /** Right wording that isn't the book's, in phrases that were found. */
  swaps: Swap[]
  /** Phrases that weren't found in the answer. */
  missed: WritePhrase[]
}

export function wordsOf(s: string): string[] {
  return s
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
}

/** Without accents. */
export const plain = (w: string) => w.normalize("NFD").replace(/\p{M}/gu, "")
const bag = (ws: string[]) => ws.map(plain).sort().join(" ")

/**
 * A slip of the keyboard: one letter dropped, added or swapped with its neighbor ("felz").
 * Deliberately narrow, because in Spanish one letter is often the grammar. A different last letter
 * (llego/llega, cansado/cansada), a missing stem change (empeza/empieza) or a replaced letter
 * (llega/lleva) is not a slip.
 */
export function isSlip(typed: string, want: string): boolean {
  const [a, b] = [plain(typed), plain(want)]
  if (b.length < 5 || a === b || a[0] !== b[0] || a.at(-1) !== b.at(-1)) return false
  if (a.length === b.length) {
    const i = [...a].findIndex((c, k) => c !== b[k])
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)
  }
  const [short, long] = a.length < b.length ? [a, b] : [b, a]
  if (long.length - short.length !== 1) return false
  const unstem = (w: string) => w.replace(/ie/g, "e").replace(/ue/g, "o")
  if (unstem(a) === unstem(b)) return false
  return [...long].some((_, k) => long.slice(0, k) + long.slice(k + 1) === short)
}

/** Two wordings without the words they start and end with in common. */
function swapOf(yours: string[], book: string[]): Swap {
  let start = 0
  while (start < Math.min(yours.length, book.length) && yours[start] === book[start]) start++
  let end = 0
  while (end < Math.min(yours.length, book.length) - start && yours.at(-1 - end) === book.at(-1 - end)) end++
  const middle = (ws: string[]) => ws.slice(start, ws.length - end).join(" ")
  return { yours: middle(yours), book: middle(book) }
}

/** Whether two spellings are at most one letter apart: one changed, dropped, added, or swapped with its neighbor. */
export function isOneLetterOff(typed: string, want: string): boolean {
  const [a, b] = [typed, want].map((s) => plain(wordsOf(s).join("")))
  if (Math.abs(a.length - b.length) > 1) return false
  let start = 0
  while (start < Math.min(a.length, b.length) && a[start] === b[start]) start++
  let end = 0
  while (end < Math.min(a.length, b.length) - start && a.at(-1 - end) === b.at(-1 - end)) end++
  const [x, y] = [a, b].map((s) => s.slice(start, s.length - end))
  return (x.length <= 1 && y.length <= 1) || (x.length === 2 && y.length === 2 && x[0] === y[1] && x[1] === y[0])
}

/** The book's word where the reader wrote this one, if the pointed-at words pair up one to one. */
export function bookWordFor(check: WriteCheck, word: string): string | null {
  const marked = (ws: MarkedWord[]) => ws.filter((w) => w.mark).map((w) => wordsOf(w.text).join(""))
  const [yours, book] = [marked(check.yours), marked(check.book)]
  return yours.length === book.length ? (book[yours.indexOf(wordsOf(word).join(""))] ?? null) : null
}

/**
 * For an answer the AI accepted: the words that were being pointed at, as one swap. Misspelled ones
 * are compared as the word they were meant to be, so what's left is only a choice between real words.
 */
export function swapFromMarks(check: WriteCheck, slips: Slip[] = []): Swap | null {
  const marked = (ws: MarkedWord[]) => ws.filter((w) => w.mark).flatMap((w) => wordsOf(w.text))
  const meant = (w: string) => wordsOf(slips.find((s) => plain(wordsOf(s.words).join("")) === plain(w))?.fix ?? w)
  const [yours, book] = [marked(check.yours).flatMap(meant), marked(check.book)]
  const without = (ws: string[], others: string[]) => ws.filter((w) => !others.some((o) => plain(o) === plain(w))).join(" ")
  const swap = { yours: without(yours, book), book: without(book, yours) }
  return swap.yours && swap.book ? swap : null
}

type Found = { at: number; want: string[]; alt: boolean }

/** Where a phrase starts in the answer. The earliest spot wins; there, the longest wording does. */
function findPhrase(phrase: WritePhrase, words: string[], from: number, same: (want: string, got: string) => boolean): Found | null {
  let best: Found | null = null
  for (const [i, wording] of wordingsOf(phrase).entries()) {
    const want = wordsOf(wording)
    for (let at = from; at + want.length <= words.length; at++) {
      if (!want.every((w, k) => same(w, words[at + k]))) continue
      if (!best || at < best.at || (at === best.at && want.length > best.want.length)) best = { at, want, alt: i > 0 }
      break
    }
  }
  return best
}

export function checkWriting(sentence: WriteSentence, typed: string): WriteCheck {
  const shown = typed.trim().split(/\s+/).filter((w) => wordsOf(w).length > 0)
  const words = shown.map((w) => wordsOf(w).join(""))
  const matched = words.map(() => false)
  const missed: WritePhrase[] = []
  const swaps: Swap[] = []
  let from = 0
  const misspelled: string[] = []
  let accents = false
  let variant = false

  for (const phrase of sentence.phrases) {
    const found =
      findPhrase(phrase, words, from, (want, got) => plain(want) === plain(got)) ??
      findPhrase(phrase, words, from, (want, got) => plain(want) === plain(got) || isSlip(got, want))
    if (!found) {
      missed.push(phrase)
      continue
    }
    found.want.forEach((w, k) => {
      matched[found.at + k] = true
      const got = words[found.at + k]
      if (plain(got) !== plain(w)) misspelled.push(w)
      else if (got !== w) accents = true
    })
    if (found.alt) {
      variant = true
      swaps.push(swapOf(found.want, wordsOf(phrase.es)))
    }
    from = found.at + found.want.length
  }

  const quote = quoteOf(sentence)
  const right = missed.length === 0 && matched.every(Boolean)
  const reordered = !right && bag(words) === bag(wordsOf(quote))
  const kind = right ? (variant ? "variant" : "same") : reordered ? "reordered" : "differs"

  const typedWords = new Set(words.map(plain))
  const missedWords = new Set(missed.flatMap((p) => wordsOf(p.es)).map(plain))
  const quiet = kind !== "differs"
  return {
    kind,
    accents: right && accents,
    misspelled: right ? misspelled : [],
    // Inside a phrase that differs, only point at the words that actually differ.
    yours: shown.map((text, i) => ({ text, mark: !quiet && !matched[i] && !missedWords.has(plain(words[i])) })),
    book: sentence.phrases.flatMap((p) =>
      p.es.split(" ").map((text) => ({
        text,
        mark: !quiet && missed.includes(p) && !typedWords.has(plain(wordsOf(text).join(""))),
      })),
    ),
    // The same words in another order isn't a choice between words.
    swaps: swaps.filter((s) => s.yours && bag(wordsOf(s.yours)) !== bag(wordsOf(s.book))),
    missed: quiet ? [] : missed,
  }
}

/** "E_ s_____": the phrase with only its first letters. */
export function firstLetters(es: string): string[] {
  return es
    .replace(/[^\p{L}\s]/gu, "")
    .split(/\s+/)
    .map((w) => w[0] + "_".repeat(w.length - 1))
}
