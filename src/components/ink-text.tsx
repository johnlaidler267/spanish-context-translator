import type { CSSProperties } from "react"

const STEP_MS = 38
/** However long the text, its last word starts by now, so nobody waits on the effect to read. */
const LAST_START_MS = 560

/** Props for one word of a line that writes itself in: `index` is its place in the line. */
export function inkWord(index: number): { className: string; style: CSSProperties } {
  return { className: "ink-word", style: { animationDelay: `${Math.min(index * STEP_MS, LAST_START_MS)}ms` } }
}

/** Text that arrives word by word, like wet ink drying. Plays again whenever the text changes. */
export function InkText({ text, startAt = 0 }: { text: string; startAt?: number }) {
  return (
    <span key={text}>
      {text.split(/\s+/).map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span {...inkWord(startAt + i)}>{word}</span>
        </span>
      ))}
    </span>
  )
}
