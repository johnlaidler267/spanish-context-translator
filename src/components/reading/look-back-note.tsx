"use client"

import { createPortal } from "react-dom"
import { Loader2, Undo2, X } from "lucide-react"
import type { LookBack } from "@/hooks/use-look-back"

/** The way back to the reader's place after opening an earlier mention of a character. */
export function LookBackNote({
  lookBack,
  onReturn,
  onStay,
}: {
  lookBack: LookBack
  onReturn: () => void
  onStay: () => void
}) {
  const opening = lookBack.leaving != null
  return createPortal(
    <div
      role="status"
      data-testid="look-back-note"
      // Same spot as PreviouslyNote and FirstReadTip, clear of the phone page arrows.
      className="pointer-events-none reading-note-dock fixed bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] z-40 flex justify-center px-4 animate-fade-in-up max-md:bottom-[calc(env(safe-area-inset-bottom)+5.5rem)]"
    >
      <div
        className="pointer-events-auto flex items-center rounded-full border border-border bg-card/95 text-sm text-foreground shadow-lg backdrop-blur"
        // Don't let the reading surface's tap handler treat this as a page tap.
        onClick={(e) => e.stopPropagation()}
      >
        {opening ? (
          <p className="flex items-center gap-2 px-4 py-2.5">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Opening page {lookBack.target + 1}…
          </p>
        ) : (
          <>
            <button
              type="button"
              onClick={onReturn}
              className="flex items-center gap-2 rounded-l-full py-2.5 pl-4 pr-2 font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Undo2 className="h-4 w-4 text-reading-warm" aria-hidden />
              Back to page {lookBack.from + 1}
            </button>
            <button
              type="button"
              onClick={onStay}
              aria-label="Stay on this page"
              title="Stay on this page"
              className="rounded-r-full py-2.5 pl-2 pr-3 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
