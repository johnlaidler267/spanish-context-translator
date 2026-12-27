import { markSectionHeadings } from "@/lib/reading/section-heading"
import {
  looksLikeLineBreakHeavySource,
  opensMidParagraph,
  PARAGRAPH_BREAK_MARKER,
} from "@/lib/translate/page-split"
import type {
  ReconciledChapter,
  ReconciledChunk,
  ReconciledItem,
  ReconciledText,
} from "@/lib/translate/types"

export type FlowItem = ReconciledText | ReconciledChunk

/** One rendered node inside a paragraph: same item, tagged with a stable React key (a "text" item
 * split at a {@link PARAGRAPH_BREAK_MARKER} yields more than one entry from the same source item). */
export type ParagraphEntry = { key: string; item: FlowItem }

export type ParagraphBlock =
  | { kind: "chapter"; key: string; item: ReconciledChapter }
  | { kind: "paragraph"; key: string; entries: ParagraphEntry[] }

/** A page's items as the plain text the reader sees. */
export function reconciledItemsText(items: ReconciledItem[]): string {
  return items
    .map((item) => (item.type === "text" ? item.text : item.type === "chapter" ? item.label : item.chunk))
    .join("")
}

/** Lyrics/poems keep their own line breaks and get none of the prose paragraph/heading treatment. */
export function isVersePage(items: ReconciledItem[]): boolean {
  return looksLikeLineBreakHeavySource(reconciledItemsText(items))
}

/** True when a prose page opens partway through the previous page's paragraph. */
export function firstParagraphContinuesFromPriorPage(items: ReconciledItem[], isFirstPage: boolean): boolean {
  return !isFirstPage && items[0]?.type !== "chapter" && opensMidParagraph(reconciledItemsText(items))
}

/**
 * Group a page's flat `items` into paragraph blocks, so article mode can render visible paragraph
 * breaks and both modes can tell a section title from body text.
 *
 * A "text" gap item carries {@link PARAGRAPH_BREAK_MARKER} exactly where `splitSourceIntoSentences`
 * put it (see page-split.ts): nothing else in the pipeline inserts that character, so splitting on
 * it is splitting exactly where the source had a paragraph break. Never called for verse/lyrics —
 * those never get the marker in the first place (splitSourceIntoSentences returns them as one
 * untouched segment) and keep their own line-break rendering.
 */
export function groupItemsIntoParagraphBlocks(items: ReconciledItem[]): ParagraphBlock[] {
  const blocks: ParagraphBlock[] = []
  let current: ParagraphEntry[] = []

  const flushParagraph = () => {
    if (current.length === 0) return
    blocks.push({ kind: "paragraph", key: `para-${blocks.length}`, entries: current })
    current = []
  }

  items.forEach((item, i) => {
    if (item.type === "chapter") {
      flushParagraph()
      blocks.push({ kind: "chapter", key: `chap-${i}`, item })
      return
    }
    if (item.type === "text" && item.text.includes(PARAGRAPH_BREAK_MARKER)) {
      const parts = item.text.split(PARAGRAPH_BREAK_MARKER)
      parts.forEach((part, pi) => {
        if (pi > 0) flushParagraph()
        if (part) current.push({ key: `item-${i}-${pi}`, item: { type: "text", text: part } })
      })
      return
    }
    current.push({ key: `item-${i}`, item })
  })
  flushParagraph()
  return blocks
}

/** Indices of the paragraph blocks that are section titles ("UNA ESTACION DE AMOR", "Primavera")
 * rather than body text (see looksLikeSectionHeading). */
export function findSectionHeadingBlocks(blocks: ParagraphBlock[], firstParagraphContinues: boolean): Set<number> {
  const paraIdx: number[] = []
  const paraTexts: string[] = []
  blocks.forEach((block, bi) => {
    if (block.kind !== "paragraph") return
    paraIdx.push(bi)
    paraTexts.push(reconciledItemsText(block.entries.map((e) => e.item)))
  })
  const marks = markSectionHeadings(paraTexts, blocks[0]?.kind === "paragraph" && firstParagraphContinues)
  return new Set(paraIdx.filter((_, k) => marks[k]))
}
