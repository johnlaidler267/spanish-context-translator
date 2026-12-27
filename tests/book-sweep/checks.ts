import { gapBetweenReconciledChunks } from "@/lib/translate/chunk-reconcile"
import {
  findSectionHeadingBlocks,
  firstParagraphContinuesFromPriorPage,
  groupItemsIntoParagraphBlocks,
  isVersePage,
  reconciledItemsText,
} from "@/lib/translate/paragraph-blocks"
import { PARAGRAPH_BREAK_MARKER } from "@/lib/translate/page-split"
import {
  mergeReconciledPagesToSentences,
  READ_MODE_CHARS_PER_STEP_MOBILE,
  subdivideReadStepsForDesktop,
  subdivideReadStepsForMobile,
} from "@/lib/translate/read-mode"
import type { ReadSentence, ReconciledItem } from "@/lib/translate/types"

export type Problem = { kind: string; detail: string }

const flat = (s: string) => s.replaceAll(PARAGRAPH_BREAK_MARKER, " ").replace(/\s+/g, " ").trim()
/** The app closes up a space before a comma, period or closing bracket on purpose. */
const tidy = (s: string) => flat(s).replace(/ (?=[,)\]}]|\.(?!\.))/g, "")
const bare = (s: string) => flat(s).replace(/ /g, "")

function articleText(items: ReconciledItem[]): string {
  return items
    .map((item, i) => {
      const prev = items[i - 1]
      const gap = item.type === "chunk" && prev?.type === "chunk" ? gapBetweenReconciledChunks(prev, item) : ""
      // A chapter marker is its own block, so it is apart from its neighbours on screen.
      return item.type === "chapter" ? ` ${item.label} ` : gap + (item.type === "text" ? item.text : item.chunk)
    })
    .join("")
}

/** Where paragraphs start, as counts of visible characters. */
function flatBreaks(s: string): Set<number> {
  let n = 0
  return new Set(s.split(PARAGRAPH_BREAK_MARKER).map((p) => (n += bare(p).length)))
}

/** First place two texts part ways, with a little context from each. */
function firstDifference(a: string, b: string): string {
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  const near = (s: string) => JSON.stringify(s.slice(Math.max(0, i - 25), i + 25))
  return `${near(a)} vs ${near(b)}`
}

/** `text` with a space before every character that has one in it, keyed by visible character. */
function spacesByVisibleChar(text: string): boolean[] {
  const out: boolean[] = []
  let spaced = false
  for (const ch of flat(text)) {
    if (ch === " ") spaced = true
    else {
      out.push(spaced)
      spaced = false
    }
  }
  return out
}

function checkReadSteps(steps: ReadSentence[], article: string, label: string): Problem[] {
  const out: Problem[] = []
  const stepText = (s: ReadSentence) =>
    `${s.chapterHeading ?? ""} ${s.chunks.map((c, i) => (i > 0 && (c.spaceBefore || c.lineBefore) ? " " : "") + c.text).join("")}`.trim()
  const all = steps.map(stepText).join(" ")
  // A closing mark stranded at the top of a page is dropped on purpose.
  article = article.replace(/^(?:[\s⁣)};,`'”]|»(?=\s))+/u, "")
  if (bare(all) !== bare(article)) {
    out.push({ kind: `${label}: words or marks lost or added`, detail: firstDifference(bare(article), bare(all)) })
    return out
  }
  const want = spacesByVisibleChar(article)
  let pos = 0
  for (const step of steps) {
    const text = stepText(step)
    const have = spacesByVisibleChar(text)
    const chars = [...bare(text)]
    if (text === "") out.push({ kind: `${label}: blank step`, detail: "" })
    // Spanish opens each paragraph of a long quote with ».
    if (/^(?:[,.;:!?)\]}”]|»\s)/u.test(text) && !/^\.\./.test(text))
      out.push({ kind: `${label}: step starts with closing punctuation`, detail: text.slice(0, 50) })
    if (pos > 0 && !want[pos] && /[\p{L}\p{N}’'][^\p{L}\p{N}]*$/u.test(bare(all).slice(pos - 1, pos)) && /[\p{L}\p{N}]/u.test(chars[0] ?? ""))
      out.push({ kind: `${label}: word cut in two between steps`, detail: `…${bare(all).slice(pos - 15, pos)} | ${text.slice(0, 20)}` })
    for (let i = 1; i < have.length; i++) {
      // Read mode tidies a space before a comma or closing bracket on purpose.
      if (have[i] !== want[pos + i] && !/[,.)\]}]/.test(chars[i]!)) {
        const at = chars.slice(0, i).join("").slice(-15)
        out.push({
          kind: `${label}: ${have[i] ? "extra" : "missing"} space`,
          detail: `${at}${have[i] ? "␣" : "^"}${chars.slice(i, i + 15).join("")}`,
        })
      }
    }
    pos += chars.length
  }
  return out
}

/** Everything wrong with one on-screen page, given the source text it was made from. */
export function checkPage(items: ReconciledItem[], source: string, isFirstPage: boolean): Problem[] {
  const out: Problem[] = []
  const article = articleText(items)
  if (tidy(article) !== tidy(source)) {
    out.push({
      kind: bare(article) === bare(source) ? "article mode: spacing differs from the book" : "article mode: text differs from the book",
      detail: firstDifference(tidy(source), tidy(article)),
    })
  }
  const lines = (s: string) => s.replace(/[^\S\n]+/g, " ").replace(/ ?\n ?/g, "\n").trimEnd()
  if (isVersePage(items) && lines(article) !== lines(source.trimStart()))
    out.push({ kind: "article mode: song or poem lines differ", detail: firstDifference(lines(source.trimStart()), lines(article)) })
  const merged = mergeReconciledPagesToSentences([items], isFirstPage ? 0 : 1)
  const desktop = subdivideReadStepsForDesktop(merged)
  out.push(...checkReadSteps(desktop, article, "read mode"))
  out.push(
    ...checkReadSteps(subdivideReadStepsForMobile(merged, READ_MODE_CHARS_PER_STEP_MOBILE), article, "read mode (phone)"),
  )

  if (!isVersePage(items)) {
    const blocks = groupItemsIntoParagraphBlocks(items)
    const breaks = flatBreaks(source)
    const shownBreaks = flatBreaks(blocks.map((b) => (b.kind === "chapter" ? b.item.label : reconciledItemsText(b.entries.map((e) => e.item)))).join(PARAGRAPH_BREAK_MARKER))
    if (![...breaks].every((b) => b === 0 || shownBreaks.has(b)))
      out.push({ kind: "article mode: paragraph break lost", detail: source.slice(0, 60) })
    const titles = [...findSectionHeadingBlocks(blocks, firstParagraphContinuesFromPriorPage(items, isFirstPage))].map((i) => {
      const b = blocks[i]!
      return b.kind === "paragraph" ? bare(reconciledItemsText(b.entries.map((e) => e.item))) : ""
    })
    const shown = desktop
      .filter((s) => s.heading || s.chapterHeading != null)
      .flatMap((s) => [bare(s.chapterHeading ?? ""), bare(s.chunks.map((c) => c.text).join(""))])
    for (const t of titles) if (!shown.includes(t)) out.push({ kind: "title isn't a title in read mode", detail: t })
  }
  return out
}

const SOURCE_RULES: [string, RegExp][] = [
  ["space before punctuation", /\S+ +[,.](?!\.)(?=\s|$)[^\n]{0,15}/gu],
  ["doubled punctuation", /\S*(?:,,|;;|::)[^\n]{0,15}/gu],
  ["broken characters", /.{0,15}(?:�|Ã[\u0080-\u00bf]|â€|&(?:amp|nbsp|quot|lt|gt|#\d+);).{0,15}/gu],
  ["leftover markup", /.{0,15}(?:<\/?[a-z][^>\n]{0,40}>|\[(?:Illustration|Ilustraci|Footnote|Nota)[^\]]*\]|_[^_\s][^_\n]{0,40}_|\*\*[\p{L}]|^#+ ).{0,15}/gimu],
  ["printed line number", /\p{L}[,.;]? (?:5|10|15|20|25|30) \p{Ll}+/gu],
  ["web link or e-book boilerplate", /.{0,20}(?:https?:|www\.|gutenberg|ISBN|epub\b).{0,20}/giu],
  ["word split by a line-end hyphen", /\p{Ll}{2,}[-¬\u00ad](?:\s+|(?<=\u00ad))\p{Ll}{2,}/gu],
  ["words stuck together after a period", /\p{Ll}{2,}[.;,:!?]\p{Lu}?\p{Ll}{2,}/gu],
]

/** Problems in a book's own text, which no display fix can cure. */
export function checkSource(text: string): Problem[] {
  return SOURCE_RULES.flatMap(([kind, re]) =>
    [...text.matchAll(re)].map((m) => ({ kind: `book text: ${kind}`, detail: m[0].trim().slice(0, 70) })),
  )
}
