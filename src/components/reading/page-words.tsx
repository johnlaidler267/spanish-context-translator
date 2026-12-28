import { useMemo } from "react"
import { canShowDropCap } from "@/lib/reading/drop-cap"
import { ARTICLE_COLUMN_CLASS, ARTICLE_TEXT_CLASS, READING_CONTENT_TOP_MOBILE_REM } from "@/lib/reading/reading-layout"
import {
  findSectionHeadingBlocks,
  firstParagraphContinuesFromPriorPage,
  groupItemsIntoParagraphBlocks,
  isVersePage,
  reconciledItemsText,
} from "@/lib/translate/paragraph-blocks"
import type { ReconciledItem } from "@/lib/translate/types"
import { cn } from "@/lib/utils"

/**
 * A page's words set exactly as ArticleContent sets them, but plain: no translations, taps or
 * pager. The opening effect shows these before the reader is there, then hands over to it, so any
 * difference in layout would show as a jump (card-open-effect.spec.ts checks they line up).
 */
export function PageWords({
  text,
  isFirstPage,
  title,
  topFillPaddingPx = 0,
}: {
  text: string
  isFirstPage: boolean
  title: string | null
  topFillPaddingPx?: number
}) {
  const { verse, blocks, continues, headings, dropCapIndex } = useMemo(() => {
    const items: ReconciledItem[] = [{ type: "text", text }]
    const verse = isVersePage(items)
    const blocks = verse ? [] : groupItemsIntoParagraphBlocks(items).filter((b) => b.kind === "paragraph")
    const continues = !verse && firstParagraphContinuesFromPriorPage(items, isFirstPage)
    const headings = findSectionHeadingBlocks(blocks, continues)
    const firstBody = blocks.findIndex((_, i) => !headings.has(i))
    const canDrop =
      isFirstPage && firstBody >= 0 && canShowDropCap(reconciledItemsText(blocks[firstBody]!.entries.map((e) => e.item)))
    return { verse, blocks, continues, headings, dropCapIndex: canDrop ? firstBody : -1 }
  }, [text, isFirstPage])

  return (
    <div
      className={ARTICLE_COLUMN_CLASS}
      style={{ maxWidth: "700px", ["--reading-content-top" as string]: `${READING_CONTENT_TOP_MOBILE_REM}rem` }}
    >
      {/* On a phone the reading toolbar sits where the title would be. */}
      {title && (
        <p className="mb-6 text-center font-sans text-base font-bold text-muted-foreground max-md:hidden">{title}</p>
      )}
      <div
        data-page-words
        translate="no"
        // 1.75: what actually renders in the reader, where index.css's `article p` overrides 1.85.
        className={cn(ARTICLE_TEXT_CLASS, "md:leading-[1.75] transition-[padding-top] duration-150 ease-out", verse && "whitespace-pre-line")}
        style={topFillPaddingPx > 0 ? { paddingTop: `${topFillPaddingPx}px` } : undefined}
      >
        {verse
          ? text
          : blocks.map((block, i) => (
              <p
                key={block.key}
                className={
                  headings.has(i)
                    ? "section-heading"
                    : i === dropCapIndex
                      ? "article-drop-cap"
                      : i === 0 && continues
                        ? undefined
                        : "indent-5 md:indent-7"
                }
              >
                {reconciledItemsText(block.entries.map((e) => e.item))}
              </p>
            ))}
      </div>
    </div>
  )
}
