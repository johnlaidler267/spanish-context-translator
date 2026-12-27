/**
 * Stand-ins for the translation model, so every page of every book can be checked with no AI cost.
 * Each cuts a page the way the model has been seen to: with punctuation left out of its rows, kept
 * on words, in rows of its own, or a mix.
 */
const WORD = /[\p{L}\p{N}\p{M}]+/gu
type Rows = string[]

function mixed(text: string): Rows {
  const rows: Rows = []
  const tokens = [...text.matchAll(/\S+/gu)].map((m) => ({ at: m.index, end: m.index + m[0].length }))
  for (let i = 0, k = text.length; i < tokens.length; k = (k * 31 + 7) % 1009) {
    const n = Math.min(1 + (k % 3), tokens.length - i)
    let span = text.slice(tokens[i]!.at, tokens[i + n - 1]!.end)
    if (n > 1 && /[\n⁣]/u.test(span)) span = text.slice(tokens[i]!.at, tokens[i]!.end)
    i += span.split(/\s+/u).length
    if (k % 2) span = span.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "")
    if (span) rows.push(span)
  }
  return rows
}

export const PRETEND_TRANSLATORS: Record<string, (text: string) => Rows> = {
  "punctuation left out": (t) => t.match(WORD) ?? [],
  "punctuation on words": (t) => t.match(/[^\s⁣]+/gu) ?? [],
  "punctuation in its own rows": (t) => t.match(/[\p{L}\p{N}\p{M}]+|[^\p{L}\p{N}\p{M}\s⁣]+/gu) ?? [],
  mixed,
}
