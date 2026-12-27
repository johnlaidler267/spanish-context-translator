/**
 * Checking a written sentence against the book's, phrase by phrase, without AI.
 *
 * It never says "wrong": a sentence has many good translations and this only knows the book's
 * wording plus a few listed alternatives. What it can't match goes to the AI check
 * (write-ai-check.ts), with the difference shown in the meantime.
 */
import { quoteOf, type WritePhrase, type WriteSentence } from "@/lib/learn/write-sentences"

/** A word and whether to point at it. */
export type MarkedWord = { text: string; mark: boolean }

export type WriteCheck = {
  /** same: the book's words. variant: a listed alternative. reordered: same words, other order. */
  kind: "same" | "variant" | "reordered" | "differs"
  /** The words are right but some accents are missing or misplaced. */
  accents: boolean
  yours: MarkedWord[]
  book: MarkedWord[]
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

export function checkWriting(sentence: WriteSentence, typed: string): WriteCheck {
  const shown = typed.trim().split(/\s+/).filter((w) => wordsOf(w).length > 0)
  const words = shown.map((w) => wordsOf(w).join(""))
  const matched = words.map(() => false)
  const missed: WritePhrase[] = []
  let from = 0
  let accents = false
  let variant = false

  for (const phrase of sentence.phrases) {
    let best: { at: number; want: string[]; alt: boolean } | null = null
    const options = [phrase.es, ...(phrase.also ?? [])]
    options.forEach((option, i) => {
      const want = wordsOf(option)
      for (let at = from; at + want.length <= words.length; at++) {
        if (!want.every((w, k) => plain(w) === plain(words[at + k]))) continue
        // Earliest match wins; at the same spot, the longer wording does ("que no hace nadie más").
        if (!best || at < best.at || (at === best.at && want.length > best.want.length)) best = { at, want, alt: i > 0 }
        break
      }
    })
    // TS can't see the assignment inside the callback.
    const found = best as { at: number; want: string[]; alt: boolean } | null
    if (!found) {
      missed.push(phrase)
      continue
    }
    found.want.forEach((w, k) => {
      matched[found.at + k] = true
      if (words[found.at + k] !== w) accents = true
    })
    if (found.alt) variant = true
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
    // Inside a phrase that differs, only point at the words that actually differ.
    yours: shown.map((text, i) => ({ text, mark: !quiet && !matched[i] && !missedWords.has(plain(words[i])) })),
    book: sentence.phrases.flatMap((p) =>
      p.es.split(" ").map((text) => ({
        text,
        mark: !quiet && missed.includes(p) && !typedWords.has(plain(wordsOf(text).join(""))),
      })),
    ),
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
