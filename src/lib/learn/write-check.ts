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

export type WriteCheck = {
  /** same: the book's words. variant: a listed alternative. reordered: same words, other order. */
  kind: "same" | "variant" | "reordered" | "differs"
  /** The words are right but some accents are missing or misplaced. */
  accents: boolean
  /** The right spelling of words that were a keystroke off. */
  misspelled: string[]
  yours: MarkedWord[]
  book: MarkedWord[]
  /**
   * It differs only by words one letter off ("el la cocina" for "en"). That could be a typo or a
   * mistake, and only the reader knows which, so they get to say.
   */
  maybeTypo: boolean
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

const plain = (w: string) => w.normalize("NFD").replace(/\p{M}/gu, "")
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

/** One letter dropped, added, replaced or swapped with its neighbor, anywhere: a typo, or a mistake. */
function isOneOff(typed: string, want: string): boolean {
  const [a, b] = [plain(typed), plain(want)]
  if (a === b || b.length < 2 || Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++
  const [restA, restB] = [a.slice(i), b.slice(i)]
  if (a.length !== b.length) return a.length < b.length ? restA === restB.slice(1) : restA.slice(1) === restB
  return restA.slice(1) === restB.slice(1) || (restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2))
}

/** Whether the whole answer is a right one once words that are one letter off are forgiven. */
function rightButForTypos(sentence: WriteSentence, words: string[]): boolean {
  let from = 0
  for (const phrase of sentence.phrases) {
    const found = findPhrase(phrase, words, from, (want, got) => plain(want) === plain(got) || isOneOff(got, want))
    if (found?.at !== from) return false
    from += found.want.length
  }
  return from === words.length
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

/** For an answer the AI accepted: the words that were being pointed at, as one swap. */
export function swapFromMarks(check: WriteCheck): Swap | null {
  const marked = (ws: MarkedWord[]) => ws.filter((w) => w.mark).flatMap((w) => wordsOf(w.text)).join(" ")
  const swap = { yours: marked(check.yours), book: marked(check.book) }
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
    maybeTypo: !quiet && rightButForTypos(sentence, words),
  }
}

/** "E_ s_____": the phrase with only its first letters. */
export function firstLetters(es: string): string[] {
  return es
    .replace(/[^\p{L}\s]/gu, "")
    .split(/\s+/)
    .map((w) => w[0] + "_".repeat(w.length - 1))
}
