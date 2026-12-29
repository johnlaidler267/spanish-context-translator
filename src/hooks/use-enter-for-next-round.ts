import { useEffect, useRef } from "react"

/** An extra press on the last question, or a held key, shouldn't skip past the results. */
const SETTLE_MS = 400

/** On a results screen: Enter starts the next round (a focused button or link keeps its own Enter). */
export function useEnterForNextRound(onNextRound: () => void, enabled = true) {
  const latest = useRef(onNextRound)
  useEffect(() => {
    latest.current = onNextRound
  })
  useEffect(() => {
    if (!enabled) return
    const openedAt = performance.now()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.repeat || e.isComposing || e.defaultPrevented) return
      if (performance.now() - openedAt < SETTLE_MS) return
      if (e.target instanceof Element && e.target.closest("button, a, input, textarea, select")) return
      e.preventDefault()
      latest.current()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [enabled])
}
