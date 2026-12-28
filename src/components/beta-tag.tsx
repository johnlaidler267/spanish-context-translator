import { cn } from "@/lib/utils"

/** Small outlined "Beta" label for sections that are still being worked on. */
export function BetaTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border border-[color:color-mix(in_srgb,var(--editorial)_45%,transparent)] px-1.5 py-[0.2rem] font-sans text-[0.68rem] font-medium not-italic leading-none tracking-[0.02em] text-[color:var(--editorial-ink)]",
        className,
      )}
    >
      Beta
    </span>
  )
}
