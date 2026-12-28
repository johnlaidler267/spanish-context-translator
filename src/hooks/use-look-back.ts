import { useCallback, useState } from "react"

/**
 * Looking back: the reader opened an earlier mention of a character from their card. Their real
 * place in the book stays saved where it was until they return, or choose to read on from here.
 */
export type LookBack = {
  contentId: string
  /** The page they were reading, which "Back to page N" returns to. */
  from: number
  /** The page being opened. */
  target: number
  /** The page they tapped from, until `target` opens (it may need translating first). */
  leaving: number | null
  /** Where they were in Read mode, or null if they came from Article mode. */
  readStep: number | null
}

export function useLookBack(contentId: string | null, pageIndex: number) {
  const [lookBack, setLookBack] = useState<LookBack | null>(null)
  /** The name to pick out on the page that was opened. */
  const [highlight, setHighlight] = useState<{ page: number; name: string } | null>(null)

  // Adjusted during render, not in an effect, so a stale "Back to page N" is never painted.
  if (lookBack) {
    if (lookBack.contentId !== contentId) setLookBack(null)
    else if (lookBack.leaving != null) {
      if (pageIndex !== lookBack.leaving) setLookBack({ ...lookBack, leaving: null })
    } else if (pageIndex >= lookBack.from) setLookBack(null) // back in place, on foot or by the button
  }

  const start = useCallback(
    (target: number, name: string, readStep: number | null) => {
      setHighlight({ page: target, name })
      if (!contentId || target === pageIndex) return
      setLookBack((current) => ({
        contentId,
        // From one mention to another: the place to return to is still the original one.
        from: current?.from ?? pageIndex,
        readStep: current ? current.readStep : readStep,
        target,
        leaving: pageIndex,
      }))
    },
    [contentId, pageIndex],
  )
  const stayHere = useCallback(() => setLookBack(null), [])

  return {
    lookBack,
    /** False while on a page that isn't the reader's real place. */
    isRealPlace: !lookBack || pageIndex === lookBack.from,
    highlightName: highlight?.page === pageIndex ? highlight.name : null,
    start,
    stayHere,
  }
}
