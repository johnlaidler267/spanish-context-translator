import { jsonrepair } from "jsonrepair"
import { collapseHorizontalWsOnly, squashWsForReconcileCompare } from "@/lib/translate/text-ws"
import {
  findSectionHeadingBlocks,
  firstParagraphContinuesFromPriorPage,
  groupItemsIntoParagraphBlocks,
  isVersePage,
  reconciledItemsText,
} from "@/lib/translate/paragraph-blocks"
import { PARAGRAPH_BREAK_MARKER } from "@/lib/translate/page-split"
import type {
  RawChunk,
  ReadSentence,
  ReconciledChunk,
  ReconciledItem,
  ReconciledText,
} from "@/lib/translate/types"

/**
 * If reconcile ever yields two chunks in a row with no `type: "text"` between them,
 * insert a space when both sides look like word characters (avoids "palabrapalabra" glitches).
 */
export function gapBetweenReconciledChunks(
  prev: ReconciledChunk,
  next: ReconciledChunk,
): string {
  const a = prev.chunk
  const b = next.chunk
  if (/\s$/.test(a) || /^\s/.test(b)) return ""
  const word = /[\w\u00C0-\u024F]/
  if (word.test(a.slice(-1)) && word.test(b.charAt(0))) return " "
  return ""
}

/** Map LLM row (c/m/l/n or legacy chunk/meaning/literal/note) → RawChunk. */
function coerceLlmChunkRow(raw: unknown): RawChunk | null {
  if (raw == null || typeof raw !== "object") return null
  const o = raw as Record<string, unknown>
  const chunk = pickLlmStr(o, "c", "chunk")
  const meaning = pickLlmStr(o, "m", "meaning")
  if (chunk === undefined || meaning === undefined) return null
  const literal = pickLlmOptStr(o, "l", "literal")
  const noteRaw = pickLlmNote(o, "n", "note")
  const note = noteRaw === null ? undefined : noteRaw
  return { chunk, meaning, literal, note }
}

function pickLlmStr(o: Record<string, unknown>, short: string, long: string): string | undefined {
  const v = o[short] !== undefined ? o[short] : o[long]
  if (v === null || v === undefined) return undefined
  return typeof v === "string" ? v : String(v)
}

function pickLlmOptStr(o: Record<string, unknown>, short: string, long: string): string | undefined {
  const v = o[short] !== undefined ? o[short] : o[long]
  if (v === null || v === undefined) return undefined
  return typeof v === "string" ? v : String(v)
}

function pickLlmNote(
  o: Record<string, unknown>,
  short: string,
  long: string,
): string | undefined | null {
  const v = o[short] !== undefined ? o[short] : o[long]
  if (v === null) return null
  if (v === undefined) return undefined
  return typeof v === "string" ? v : String(v)
}

function normalizeRawChunk(raw: RawChunk): RawChunk {
  const chunk =
    typeof raw.chunk === "string" ? raw.chunk : raw.chunk != null ? String(raw.chunk) : ""
  const meaning =
    typeof raw.meaning === "string" ? raw.meaning : raw.meaning != null ? String(raw.meaning) : ""
  return { ...raw, chunk, meaning }
}

/**
 * Text sent to the chunking model and used for {@link reconcileChunks}: collapse horizontal
 * whitespace only so verse / lyrics line breaks stay in the source and in gap `type:"text"` spans.
 */
export function normalizeChunkingSource(s: string): string {
  return collapseHorizontalWsOnly(s)
}

/**
 * Model occasionally returns one row whose Spanish field is a stringified reconciled-style
 * `[{type:"chunk"|"text",…},…]` array. `reconcileChunks` then treats it as literal text,
 * fails `indexOf` against the real source, and Read mode shows the raw JSON.
 */
function tryUnwrapEmbeddedReconciledJson(
  spanishField: string,
  sourcePageText: string,
): ReconciledItem[] | null {
  const t = spanishField.trim()
  if (t.length < 80 || !t.startsWith("[")) return null
  if (!/"type"\s*:\s*"(chunk|text)"/.test(t)) return null

  try {
    const parsed = JSON.parse(jsonrepair(t)) as unknown
    if (!Array.isArray(parsed) || parsed.length === 0) return null

    const items: ReconciledItem[] = []
    for (const el of parsed) {
      if (el == null || typeof el !== "object") continue
      const o = el as Record<string, unknown>
      if (o.type === "text") {
        const tx = o.text
        if (typeof tx === "string") items.push({ type: "text", text: tx })
        continue
      }
      if (o.type === "chunk") {
        const chunk = typeof o.chunk === "string" ? o.chunk : String(o.chunk ?? "")
        const meaning = typeof o.meaning === "string" ? o.meaning : String(o.meaning ?? "")
        if (!chunk.trim() || !meaning.trim()) continue
        items.push({
          type: "chunk",
          chunk,
          meaning,
          literal: typeof o.literal === "string" ? o.literal : undefined,
          note: typeof o.note === "string" ? o.note : undefined,
        })
        continue
      }
      const c = coerceLlmChunkRow(el)
      if (c) {
        items.push({
          type: "chunk",
          chunk: c.chunk,
          meaning: c.meaning,
          literal: c.literal,
          note: c.note,
        })
      }
    }

    if (!items.some((i) => i.type === "chunk")) return null

    const rebuilt = items
      .map((i) =>
        i.type === "text" ? i.text : i.type === "chapter" ? i.label : i.chunk,
      )
      .join("")
    if (squashWsForReconcileCompare(rebuilt) !== squashWsForReconcileCompare(sourcePageText)) {
      return null
    }
    return items
  } catch {
    return null
  }
}

/** The model's reply stopped before the end of the page: its output limit, or it just stopped
 *  early. translatePageText retries such a page in two smaller halves. */
export class ChunkingCutOffError extends Error {
  constructor() {
    super("This page didn't finish translating. Tap Retry to try again.")
    this.name = "ChunkingCutOffError"
  }
}

/**
 * Last-line guard when a completion is still truncated (verbose model, cap mis-tuned, or missing `finish_reason`).
 * Distinct from viewport pagination: {@link LLM_CHUNK_INPUT_CHAR_CAP} should keep batches small enough that this rarely fires.
 */
function assertReconcileDidNotLeaveLongPlainTail(items: ReconciledItem[], sourceLen: number): void {
  if (items.length === 0 || sourceLen < 120) return
  const last = items[items.length - 1]!
  if (last.type !== "text") return
  const tail = last.text
  if (!/[\p{L}]/u.test(tail)) return
  const minSuspicious = Math.max(160, Math.floor(sourceLen * 0.09))
  if (tail.length >= minSuspicious) {
    throw new ChunkingCutOffError()
  }
}

/** Thrown when a reply leaves a large part of the page as plain text (no hover meaning). */
export class UntranslatedStretchError extends Error {
  constructor() {
    super("Part of this page came back untranslated. Tap Retry to translate it again.")
    this.name = "UntranslatedStretchError"
  }
}

function countLetters(s: string | undefined): number {
  return s?.match(/\p{L}/gu)?.length ?? 0
}

/**
 * True when a large share of the page's words sit in plain `type: "text"` gaps -- words the
 * model's reply never covered, so they render with no hover meaning. Gaps are normally only
 * spaces and punctuation, plus the odd skipped word or heading.
 *
 * Unlike {@link assertReconcileDidNotLeaveLongPlainTail} this looks at the whole page, not just
 * its end: Gemini once answered a page with a single row for the hinted "sin embargo", which
 * reconciled to the whole paragraph as plain text before it -- a short tail, so it passed, and
 * the result was stored in the shared translation cache for every reader of that book.
 */
export function hasLargeUntranslatedStretch(items: ReconciledItem[]): boolean {
  let plain = 0
  let total = 0
  for (const item of items) {
    if (item.type === "chapter") continue
    const n = countLetters(item.type === "text" ? item.text : item.chunk)
    total += n
    if (item.type === "text") plain += n
  }
  return plain >= 80 && plain > total * 0.2
}

/**
 * If the model matched the inner word of a markdown-style **…** span, extend the match to include
 * those pairs. Does not absorb a lone * (e.g. multiplication or footnote markers between words).
 */
function snapBoldAsteriskWrappers(s: string, idx: number, len: number): { idx: number; len: number } {
  let i = idx
  let j = idx + len
  // Exactly two: "K***" is a censored name, not bold.
  if (/(?<!\*)\*\*$/.test(s.slice(Math.max(0, i - 3), i)) && s[i] !== "*") i -= 2
  if (/^\*\*(?!\*)/.test(s.slice(j, j + 3)) && s[j - 1] !== "*") j += 2
  return { idx: i, len: j - i }
}

function escapeRegExpLiteral(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

/**
 * Fallback for a chunk span that has no byte-exact match anywhere near `pos`: the model
 * routinely reflows an awkward mid-phrase line break from irregularly-formatted source (short
 * "sentence per line" pastes, no blank lines) into a plain space when it emits `c`, so the
 * needle no longer matches the source's literal `\n` at that word boundary.
 *
 * Without this, {@link findChunkSpanInSource} returns null, `reconcileChunks` pushes the
 * model's own (unanchored) text but leaves `pos` where it was, and the *next* chunk's
 * successful forward match then gap-fills `originalText.slice(pos, idx)` — re-emitting that
 * same span a second time, verbatim, right next to the first: the reported "la provincia de
 * Zaragoza la provincia de Zaragoza" duplication. Matching whitespace-tolerantly here lets the
 * span resolve to its real source range so `pos` advances past it exactly once.
 */
function findChunkSpanWhitespaceTolerant(
  original: string,
  span: string,
  searchStart: number,
): { idx: number; len: number } | null {
  const words = span.trim().split(/\s+/).filter(Boolean)
  if (words.length < 2) return null
  const pattern = words.map(escapeRegExpLiteral).join("\\s+")
  const re = new RegExp(pattern)
  const m = re.exec(original.slice(searchStart))
  if (!m) return null
  return snapBoldAsteriskWrappers(original, searchStart + m.index, m[0].length)
}

function findChunkSpanInSource(
  original: string,
  span: string,
  searchStart: number,
): { idx: number; len: number } | null {
  const start = Math.max(0, searchStart - Math.max(0, span.length - 1))
  const tryNeedle = (needle: string): { idx: number; len: number } | null => {
    if (!needle) return null
    let idx = original.indexOf(needle, searchStart)
    if (idx === -1) idx = original.indexOf(needle, start)
    if (idx === -1) return null
    return snapBoldAsteriskWrappers(original, idx, needle.length)
  }

  const exact = tryNeedle(span)
  if (exact) return exact
  const stripped = span.replace(/^\*+/, "").replace(/\*+$/, "")
  if (stripped && stripped !== span) {
    const strippedMatch = tryNeedle(stripped)
    if (strippedMatch) return strippedMatch
  }
  return findChunkSpanWhitespaceTolerant(original, span, searchStart)
}

export function reconcileChunks(
  chunks: RawChunk[],
  originalText: string
): ReconciledItem[] {
  const result: ReconciledItem[] = []
  let pos = 0

  for (const raw of chunks) {
    if (raw == null || typeof raw !== "object") continue
    const chunk = normalizeRawChunk(raw as RawChunk)
    if (!chunk.chunk) continue

    // Usually the row is the next thing in the text, with only spaces or punctuation before it.
    // Otherwise allow one-boundary overlap, so "de"+"el" in "del" still align: after "de", `pos`
    // sits on `l`, and "el" must match inside "del", not at a later word like "ella".
    const span = chunk.chunk
    const next = findChunkSpanInSource(originalText.slice(pos), span, 0)
    const isNext = next != null && !/[\p{L}\p{N}]/u.test(originalText.slice(pos, pos + next.idx))
    const found = isNext
      ? { idx: pos + next.idx, len: next.len }
      : findChunkSpanInSource(originalText, span, Math.max(0, pos - span.length + 1))
    // The model misquoted the page or repeated itself. Skip the row: the real words still show,
    // as plain text, where showing the row too would print them twice.
    if (!found || found.idx + found.len <= pos) continue
    // Text already shown isn't shown again ("de" + "el" reads "del", not "deel").
    const start = Math.max(found.idx, pos)
    const end = found.idx + found.len
    if (start > pos) {
      result.push({ type: "text", text: originalText.slice(pos, start) })
    }
    result.push({ type: "chunk", ...chunk, chunk: originalText.slice(start, end) })
    pos = end
  }

  if (pos < originalText.length) {
    result.push({ type: "text", text: originalText.slice(pos) })
  }

  return result
}

function isPunctuationOnlyForReadGlue(text: string): boolean {
  const t = text.trim()
  if (!t) return false
  return /^[^\w\u00C0-\u024F]+$/.test(t)
}

const OPENING_PUNCT_RE_FOR_READ_GLUE = /^[¿¡(«"“‘\u201C\u2018]/

export function shouldGlueAfterPriorChunkReadGlue(nextChunkText: string): boolean {
  if (!isPunctuationOnlyForReadGlue(nextChunkText)) return false
  const t = nextChunkText.trim()
  if (OPENING_PUNCT_RE_FOR_READ_GLUE.test(t)) return false
  return true
}

/** Reconcile gaps that are only spaces + closing punct (e.g. ` , ` between “fue” and “a”). */
function isClosingPunctuationOnlyGap(s: string): boolean {
  return /^\s*[,.;:!?…]+(?:\s*[,.;:!?…]+)*\s*$/u.test(s)
}

/**
 * Strip orphaned closing punctuation from the start of text, which occurs when
 * a page/sentence boundary splits mid-parenthetical or mid-quote.
 */
function stripLeadingOrphanedPunctuation(s: string): string {
  // Orphaned punctuation includes ), }, commas, etc.
  // Use regex to strip these from the start (and any leading spaces)
  const re = /^(?:[\s)};,`'”]|»(?=\s))+/u
  return s.replace(re, '')
}

/** Whether a punctuation-only row closes the chunk before it, rather than opening what follows. */
function belongsToPriorChunk(gap: string, span: string): boolean {
  if (!shouldGlueAfterPriorChunkReadGlue(span)) return false
  // A new paragraph's opening dash must not be pulled up into the paragraph before it.
  if (gap.includes(PARAGRAPH_BREAK_MARKER)) return false
  // Set off by a space, only a closing mark still belongs to the word before; a dash doesn't.
  return !/\s/u.test(gap) || /^\s*[,.;:!?…»”)\]}]+\s*$/u.test(span)
}

/**
 * Merge closing punctuation-only chunk rows into the previous Spanish chunk . Article mode
 * renders `ReconciledItem[]` directly; without this, LLM rows like `","` stay a separate inline
 * node on phones (read mode does its own version of this in `splitIntoSentences`).
 */
export function coalesceGlueablePunctuationReconciledItems(
  items: ReconciledItem[],
): ReconciledItem[] {
  const out: ReconciledItem[] = []
  let pendingText = ""

  const flushPendingText = () => {
    if (pendingText.length === 0) return
    out.push({ type: "text", text: pendingText })
    pendingText = ""
  }

  for (const item of items) {
    if (item.type === "chapter") {
      flushPendingText()
      out.push(item)
      continue
    }
    if (item.type === "text") {
      pendingText += item.text ?? ""
      continue
    }
    const span =
      typeof item.chunk === "string" ? item.chunk : String(item.chunk ?? "")
    const last = out[out.length - 1]

    if (last?.type === "chunk" && belongsToPriorChunk(pendingText, span)) {
      last.chunk += tidyClosingSpace(pendingText + span)
      pendingText = ""
      continue
    }

    if (
      last?.type === "chunk" &&
      isClosingPunctuationOnlyGap(pendingText) &&
      !shouldGlueAfterPriorChunkReadGlue(span)
    ) {
      last.chunk += pendingText
      pendingText = ""
    }

    flushPendingText()
    out.push({
      type: "chunk",
      chunk: span,
      meaning: item.meaning,
      literal: item.literal,
      note: item.note,
    })
  }
  flushPendingText()
  return out
}

/**
 * The part of a between-chunks gap that belongs to the word before it: anything touching that word
 * (`.` in `. —`, `»,` in `», `), plus closing marks set off by a space, as French does (` !`, ` »`).
 */
const GAP_TAIL_OF_PREV_RE = /^\S*(?:\s+[,.;:!?…»”)\]}]+(?=\s|$))*/u

/** Split the source text between two chunks into what trails the first and what opens the second. */
function splitGap(gap: string): { tail: string; spaced: boolean; lead: string } {
  const tail = GAP_TAIL_OF_PREV_RE.exec(gap)?.[0] ?? ""
  const rest = gap.slice(tail.length)
  return {
    tail: tidyClosingSpace(tail),
    spaced: /^\s/u.test(rest),
    lead: rest.trimStart(),
  }
}

/** A comma, period or closing bracket never follows a space, whatever the source says. */
function tidyClosingSpace(s: string): string {
  return s.replace(/\s+(?=[,)\]}]|\.(?!\.))/gu, "")
}

type SentenceSplit = Omit<ReadSentence, "sourcePageIndex">

/**
 * One page → Read-mode sentences, plus a step of its own for each chapter marker and section title.
 *
 * Punctuation the model left out of its chunks lives in the `type: "text"` gaps between them. Each
 * gap is divided between its two neighbours, and `spaceBefore` records where the source really had
 * a space, so the reader sees the same spacing as the book.
 *
 * `isFirstPage` matters only for titles: a later page can open mid-paragraph, and that leftover
 * fragment must not be mistaken for one.
 */
export function splitIntoSentences(items: ReconciledItem[], isFirstPage = true): SentenceSplit[] {
  const sentences: SentenceSplit[] = []
  let current: SentenceSplit["chunks"] = []
  /** Most recent chunk, even if its sentence has already ended (`casa.` + `»`). */
  let last: SentenceSplit["chunks"][number] | null = null
  /** The last word closed a sentence; it ends once a space follows ("¡Ea!—dijo" runs on). */
  let endsHere = false
  let gap = ""
  let nextChunkId = 0
  const isVerse = isVersePage(items)
  /** A title is one step even if a chunk in it ends like a sentence ("I." + "PLATERO"). */
  let inTitle = false

  const endSentence = () => {
    endsHere = false
    if (current.length === 0) return
    sentences.push({ id: sentences.length, chunks: current })
    current = []
  }

  /** Give the word before the gap its share, leaving the rest for the next word. */
  const settleGap = () => {
    if (!last) {
      gap = stripLeadingOrphanedPunctuation(gap)
      return
    }
    const { tail, spaced, lead } = splitGap(gap)
    last.text += tail
    gap = (spaced ? " " : "") + lead
  }

  const addItem = (item: ReconciledText | ReconciledChunk, prev: ReconciledItem | undefined) => {
    if (item.type === "text") {
      gap += item.text ?? ""
      return
    }
    const raw = typeof item.chunk === "string" ? item.chunk : String(item.chunk ?? "")
    let span = raw.replaceAll(PARAGRAPH_BREAK_MARKER, "")
    if (prev?.type === "chunk") gap += gapBetweenReconciledChunks(prev, item)
    // A row can open with the previous word's punctuation (", pero", ": elle").
    const opening = /^\s*[,.;:!?…»”)\]}]+(?=\s)/u.exec(span)?.[0] ?? ""
    gap += opening
    span = span.slice(opening.length)

    // The model sometimes emits punctuation as its own row; it isn't a word, so it's gap text.
    if (!/[\p{L}\p{N}]/u.test(span)) {
      gap += span
      if (!inTitle && /[.!?]$/.test(span.trim())) endsHere = true
      return
    }

    gap += /^\s*/u.exec(span)![0]
    const lineBefore = isVerse && gap.includes("\n")
    settleGap()
    if (endsHere && /^\s/u.test(gap)) endSentence()
    endsHere = !inTitle && /[.!?]$/.test(span.trim())
    const chunk = {
      id: nextChunkId++,
      text: gap.trimStart() + span.trim(),
      meaning: typeof item.meaning === "string" ? item.meaning : String(item.meaning ?? ""),
      literal: item.literal,
      grammar: item.note,
      spaceBefore: /^\s/u.test(gap) && !/^\s*(?:[,)\]}]|\.(?!\.))/u.test(gap + span.trim()),
      ...(lineBefore ? { lineBefore } : {}),
    }
    gap = /\s*$/u.exec(span)![0]
    current.push(chunk)
    last = chunk
  }

  /** Finish the running sentence so a title or chapter marker can stand alone. */
  const breakStep = () => {
    settleGap()
    // A leftover opener with no word after it (a trailing dash) stays with the last word.
    if (last && gap.trim()) last.text += gap.trimEnd()
    gap = ""
    endSentence()
    last = null
  }

  const blocks = groupItemsIntoParagraphBlocks(items)
  const titles = isVerse
    ? new Set<number>()
    : findSectionHeadingBlocks(blocks, firstParagraphContinuesFromPriorPage(items, isFirstPage))

  blocks.forEach((block, bi) => {
    if (block.kind === "chapter") {
      breakStep()
      sentences.push({ id: sentences.length, chunks: [], chapterHeading: block.item.label })
      return
    }
    const isTitle = titles.has(bi)
    if (isTitle && block.entries.every((e) => e.item.type === "text")) {
      // A title the model skipped (often a bare "II") has no words to hover: show it as a label.
      breakStep()
      const label = reconciledItemsText(block.entries.map((e) => e.item)).trim()
      sentences.push({ id: sentences.length, chunks: [], chapterHeading: label })
      return
    }
    if (isTitle) breakStep()
    else gap += " " // paragraphs in the same step still need a space between them
    inTitle = isTitle
    block.entries.forEach((entry, ei) => addItem(entry.item, block.entries[ei - 1]?.item))
    inTitle = false
    if (!isTitle) return

    const firstOfTitle = sentences.length
    const above = sentences[firstOfTitle - 1]
    breakStep()
    const step = sentences[firstOfTitle]
    if (!step) return
    step.heading = sentences[firstOfTitle - 1]?.heading ? "subtitle" : "title"
    // "II" directly over "PLATERO" is one heading in the book, so don't spend a tap on each.
    if (above?.chapterHeading != null && above.chunks.length === 0) {
      step.chapterHeading = above.chapterHeading
      sentences.splice(firstOfTitle - 1, 1)
    }
  })
  breakStep()
  return sentences.map((s, id) => ({ ...s, id }))
}

export {
  coerceLlmChunkRow,
  normalizeRawChunk,
  tryUnwrapEmbeddedReconciledJson,
  assertReconcileDidNotLeaveLongPlainTail,
}
