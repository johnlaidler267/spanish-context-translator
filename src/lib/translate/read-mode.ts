import { splitIntoSentences } from "@/lib/translate/chunk-reconcile"
import type { PageSentenceRange, ReadSentence, ReconciledItem } from "@/lib/translate/types"

/**
 * Target joined Spanish length per Read-mode step on narrow viewports (chunk texts + gaps between
 * chunks). Steps are split only at chunk boundaries; a single chunk longer than this stays one step.
 * (LLM page size comes from DOM-measured article column; this only splits display steps.)
 */
export const READ_MODE_CHARS_PER_STEP_MOBILE = 165

/** Read-mode step size on desktop: max joined Spanish length per step (chunk boundaries only). */
export const READ_MODE_CHARS_PER_STEP_DESKTOP = 100

type ReadChunkRow = ReadSentence["chunks"][number]

/** A step's chunks as the reader sees them, with the source's own spacing. */
export function joinReadChunks(chunks: Array<Pick<ReadChunkRow, "text" | "spaceBefore">>): string {
  return chunks.map((c, i) => (i > 0 && c.spaceBefore ? " " : "") + c.text).join("")
}

function joinedReadDisplayLength(chunks: ReadChunkRow[]): number {
  return joinReadChunks(chunks).length
}

/**
 * Greedy contiguous groups capped at `maxChars` (chunk boundaries only). Used when a single chunk
 * exceeds `maxChars`, so no partition can respect the cap.
 */
function greedyChunkReadPartition(chunks: ReadChunkRow[], maxChars: number): ReadChunkRow[][] {
  const out: ReadChunkRow[][] = []
  let run: ReadChunkRow[] = []
  for (const c of chunks) {
    const nextRun = [...run, c]
    const nextLen = joinedReadDisplayLength(nextRun)
    if (run.length > 0 && nextLen > maxChars) {
      out.push(run)
      run = [c]
    } else {
      run = nextRun
    }
  }
  if (run.length > 0) out.push(run)
  return out
}

/** Prefix sums of {@link joinedReadDisplayLength} for chunk prefixes (length n+1, pref[0]=0). */
function readJoinedPrefixSums(chunks: ReadChunkRow[]): number[] {
  const pref: number[] = [0]
  for (let i = 0; i < chunks.length; i++) {
    pref.push(joinedReadDisplayLength(chunks.slice(0, i + 1)))
  }
  return pref
}

/**
 * dp[j][i] = minimum possible largest segment sum splitting the first i chunks into j groups
 * (contiguous, chunk boundaries only).
 */
function computeReadMinMaxDp(pref: number[], n: number): number[][] {
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(n + 1).fill(Infinity))
  for (let i = 1; i <= n; i++) {
    dp[1]![i] = pref[i]!
  }
  for (let j = 2; j <= n; j++) {
    for (let i = j; i <= n; i++) {
      let best = Infinity
      for (let t = j - 1; t < i; t++) {
        const cand = Math.max(dp[j - 1]![t]!, pref[i]! - pref[t]!)
        if (cand < best) best = cand
      }
      dp[j]![i] = best
    }
  }
  return dp
}

function recoverReadPartitionBounds(
  pref: number[],
  dp: number[][],
  j: number,
  i: number,
): number[] {
  if (j === 1) return [0, i]
  const target = dp[j]![i]!
  for (let t = j - 1; t < i; t++) {
    const cand = Math.max(dp[j - 1]![t]!, pref[i]! - pref[t]!)
    if (cand === target) {
      const inner = recoverReadPartitionBounds(pref, dp, j - 1, t)
      return [...inner, i]
    }
  }
  return [0, i]
}

/** Split one sentence's chunks into read steps, never inside a run with no spaces ("l'" + "eau"). */
function partitionReadSentenceChunks(chunks: ReadChunkRow[], maxChars: number): ReadChunkRow[][] {
  const runs: ReadChunkRow[][] = []
  // In a poem or song the unit is the line, so a step never stops in the middle of one.
  const isVerse = chunks.some((c) => c.lineBefore)
  for (const c of chunks) {
    if (runs.length > 0 && !(isVerse ? c.lineBefore : c.spaceBefore)) runs[runs.length - 1]!.push(c)
    else runs.push([c])
  }
  const units = runs.map((run) => ({ ...run[0]!, text: joinReadChunks(run) }))
  let next = 0
  return partitionReadUnits(units, maxChars).map((group) => {
    const own = runs.slice(next, next + group.length).flat()
    next += group.length
    return own
  })
}

/** Split units (each a chunk or an unspaced run of them) into read steps, sizes as equal as possible under `maxChars`. */
function partitionReadUnits(chunks: ReadChunkRow[], maxChars: number): ReadChunkRow[][] {
  const n = chunks.length
  if (n === 0) return []
  const pref = readJoinedPrefixSums(chunks)
  const total = pref[n]!
  if (total <= maxChars) return [[...chunks]]

  let maxAtomic = 0
  for (let i = 0; i < n; i++) {
    const w = pref[i + 1]! - pref[i]!
    if (w > maxAtomic) maxAtomic = w
  }
  if (maxAtomic > maxChars) {
    return greedyChunkReadPartition(chunks, maxChars)
  }

  const dp = computeReadMinMaxDp(pref, n)
  let bestK = n
  for (let k = 1; k <= n; k++) {
    if (dp[k]![n]! <= maxChars) {
      bestK = k
      break
    }
  }

  const bounds = recoverReadPartitionBounds(pref, dp, bestK, n)
  const groups: ReadChunkRow[][] = []
  for (let b = 0; b < bounds.length - 1; b++) {
    const lo = bounds[b]!
    const hi = bounds[b + 1]!
    groups.push(chunks.slice(lo, hi))
  }
  return groups
}

/**
 * Read mode: split each sentence into steps only at chunk boundaries. Uses the fewest steps such
 * that no step exceeds `maxCharsPerStep` joined length, and among those partitions minimizes the
 * largest step (so sizes stay as equal as possible). Single chunks longer than the cap use one step.
 */
function subdivideReadStepsAtChunkBoundaries(
  sentences: ReadSentence[],
  maxCharsPerStep: number,
): ReadSentence[] {
  const out: ReadSentence[] = []
  let nextId = 0
  let chunkId = 0

  for (const sent of sentences) {
    if (sent.chapterHeading != null || sent.heading != null) {
      out.push({
        ...sent,
        id: nextId++,
        chunks: sent.chunks.map((c) => ({ ...c, id: chunkId++ })),
      })
      continue
    }
    const groups = partitionReadSentenceChunks(sent.chunks, maxCharsPerStep)
    for (const group of groups) {
      if (group.length === 0) continue
      out.push({
        id: nextId++,
        sourcePageIndex: sent.sourcePageIndex,
        chunks: group.map((c) => ({ ...c, id: chunkId++ })),
      })
    }
  }
  return out.map((s, idx) => ({ ...s, id: idx }))
}

export function subdivideReadStepsForDesktop(
  sentences: ReadSentence[],
  charsPerStep: number = READ_MODE_CHARS_PER_STEP_DESKTOP,
): ReadSentence[] {
  return subdivideReadStepsAtChunkBoundaries(sentences, charsPerStep)
}

/**
 * Concatenate translated pages into one Read-mode sentence list (stable chunk ids).
 * `firstPageIndex` is where `pages[0]` sits in the book: any page but the first can open
 * mid-paragraph, which matters when spotting section titles.
 */
export function mergeReconciledPagesToSentences(
  pages: ReconciledItem[][],
  firstPageIndex = 0,
): ReadSentence[] {
  const out: ReadSentence[] = []
  let chunkId = 0
  for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
    const reconciled = pages[pageIndex]!
    const sents = splitIntoSentences(reconciled, firstPageIndex + pageIndex === 0)
    for (const s of sents) {
      out.push({
        ...s,
        id: out.length,
        sourcePageIndex: pageIndex,
        chunks: s.chunks.map((c) => ({ ...c, id: chunkId++ })),
      })
    }
  }
  return out.map((s, i) => ({ ...s, id: i }))
}

/** @see subdivideReadStepsAtChunkBoundaries — same balancing as desktop with a larger step budget. */
export function subdivideReadStepsForMobile(
  sentences: ReadSentence[],
  maxCharsPerStep: number,
): ReadSentence[] {
  return subdivideReadStepsAtChunkBoundaries(sentences, maxCharsPerStep)
}

/** Preload ranges in *display step* indices, after any mobile subdivision. */
export function pageStepRangesFromSentences(sentences: ReadSentence[]): PageSentenceRange[] {
  if (sentences.length === 0) return []
  const maxPage = Math.max(...sentences.map((s) => s.sourcePageIndex))
  const ranges: PageSentenceRange[] = []
  for (let p = 0; p <= maxPage; p++) {
    const idxs: number[] = []
    sentences.forEach((s, i) => {
      if (s.sourcePageIndex === p) idxs.push(i)
    })
    if (idxs.length === 0) continue
    const start = Math.min(...idxs)
    const end = Math.max(...idxs) + 1
    ranges.push({ pageIndex: p, start, end })
  }
  return ranges
}

export function sentenceCountsPerReconciledPage(
  reconciledPages: ReconciledItem[][],
): number[] {
  return reconciledPages.map((r, i) => splitIntoSentences(r, i === 0).length)
}

export function cumulativePageSentenceRanges(counts: number[]): PageSentenceRange[] {
  let offset = 0
  return counts.map((n, pageIndex) => {
    const start = offset
    offset += n
    return { pageIndex, start, end: offset }
  })
}

/** How many pages starting from 0 are successfully loaded (stops at first gap). */
export function countConsecutiveLoadedPages(
  getPage: (i: number) => ReconciledItem[] | null,
  totalPages: number,
): number {
  let n = 0
  for (let i = 0; i < totalPages; i++) {
    if (getPage(i) != null) n++
    else break
  }
  return n
}
