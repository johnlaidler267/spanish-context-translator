import { cn } from "@/lib/utils"

/** A chapter's Roman numeral between two short rules. Chapter markers aren't translated chunks, so
 * the label is plain text with nothing to hover. */
export function ChapterMark({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("chapter-heading", className)} role="heading" aria-level={2}>
      <span className="chapter-heading__rule" aria-hidden />
      <span className="chapter-heading__label">{label}</span>
      <span className="chapter-heading__rule" aria-hidden />
    </div>
  )
}
