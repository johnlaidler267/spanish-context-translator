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

/** A ribbon draped over the note's top edge, in the same pen-and-flat-color style as the sidebar icons. */
function BookmarkRibbon() {
  return (
    <svg viewBox="0 0 16 40" className="-mt-4 h-10 w-4 shrink-0" fill="none" aria-hidden>
      <path d="M2.4 2.2 C6 1.4 10.4 1.5 13.9 2.1 C13.5 13 13.7 25 14.1 37.4 L8.2 31.6 L2.1 37.6 C2.6 25 2.7 13 2.4 2.2 Z" className="fill-reading-warm" />
      {/* Stitching down one side, so it reads as cloth. */}
      <path d="M5.3 5.4 C5.5 13 5.4 21 5.1 29.4" className="stroke-card" strokeOpacity={0.6} strokeWidth={0.9} strokeLinecap="round" strokeDasharray="2.2 2.4" />
      <path d="M2.4 2.2 C6 1.4 10.4 1.5 13.9 2.1 C13.5 13 13.7 25 14.1 37.4 L8.2 31.6 L2.1 37.6 C2.6 25 2.7 13 2.4 2.2 Z" className="stroke-foreground" strokeWidth={1.1} strokeLinejoin="round" />
    </svg>
  )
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
      className="pointer-events-none reading-note-dock fixed bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] z-40 flex justify-center px-4 animate-fade-in-up max-md:bottom-[calc(env(safe-area-inset-bottom)+6.5rem)]"
    >
      <div className="pointer-events-auto flex max-w-lg items-start gap-3 rounded-2xl border border-border bg-card py-2.5 pl-4 pr-2 text-sm text-foreground shadow-lg">
        <BookmarkRibbon />
        <p className="py-0.5 leading-snug">
          <strong className="mr-0.5 font-serif text-[1.15em] font-semibold italic leading-none">Previously:</strong>{" "}
          {summary}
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
