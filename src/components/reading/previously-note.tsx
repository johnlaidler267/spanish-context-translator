"use client"

import { useEffect } from "react"
import { createPortal } from "react-dom"
import { X } from "lucide-react"

/** Long enough to read one sentence without hurrying; it's a reminder, not something to act on. */
export const PREVIOUSLY_NOTE_VISIBLE_MS = 14_000

export interface PreviouslyNoteProps {
  /** One-sentence AI recap of the page before the one being resumed (see page-recap.ts). */
  summary: string
  onDismiss: () => void
}

/**
 * Small reminder of what just happened, shown when a book reopens partway through. The reader is
 * already on their page and can keep reading: this never blocks the text, and leaves by itself.
 */
export function PreviouslyNote({ summary, onDismiss }: PreviouslyNoteProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, PREVIOUSLY_NOTE_VISIBLE_MS)
    return () => window.clearTimeout(timer)
  }, [onDismiss])

  return createPortal(
    <div
      role="status"
      data-testid="previously-note"
      // Same spot as FirstReadTip (which is held back while this is up), clear of the phone page arrows.
      className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] z-40 flex justify-center px-4 animate-fade-in-up max-md:bottom-[calc(env(safe-area-inset-bottom)+6.5rem)]"
    >
      <div className="pointer-events-auto flex max-w-lg items-start gap-3 rounded-2xl border border-border bg-card/95 py-2.5 pl-4 pr-2 text-sm text-foreground shadow-lg backdrop-blur">
        <p className="py-0.5 leading-snug">
          <strong className="font-semibold">Previously:</strong> {summary}
        </p>
        <button
          type="button"
          onClick={(e) => {
            // Don't let the reading surface's tap handler treat this as a page tap.
            e.stopPropagation()
            onDismiss()
          }}
          aria-label="Dismiss recap"
          className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>,
    document.body,
  )
}
