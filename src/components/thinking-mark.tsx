import { cn } from "@/lib/utils"

/**
 * The logo's ring (lexa-lens-mark.tsx) with a wider opening: at the size of a line of text the
 * original's thick sides leave too little room to see the wave move.
 */
const RING_PATH =
  "M3 16a13 13 0 1 0 26 0a13 13 0 1 0-26 0Z" +
  "M6.2 18.44A10.1 11.4 -14 1 0 25.8 13.56A10.1 11.4 -14 1 0 6.2 18.44Z"

/**
 * One moment of the logo's tilde with a wave travelling along it, as a filled outline that tapers
 * at both ends. Phase 0 is close to the logo's own shape.
 */
function tildeAt(phase: number): string {
  const steps = 22
  const bend = (2 * Math.PI) / 14.5
  const top: string[] = []
  const bottom: string[] = []
  for (let i = 0; i <= steps; i++) {
    const x = 8.2 + (15.6 * i) / steps
    const middle = Math.sqrt(Math.max(0, Math.sin((Math.PI * i) / steps)))
    const height = 2.2 * (0.35 + 0.65 * middle)
    const angle = bend * (x - 16) - phase
    const y = 17 + height * Math.sin(angle)
    const slope = height * bend * Math.cos(angle)
    const half = (0.15 + 1.5 * middle) / Math.hypot(1, slope)
    top.push(`${(x + slope * half).toFixed(2)} ${(y - half).toFixed(2)}`)
    bottom.unshift(`${(x - slope * half).toFixed(2)} ${(y + half).toFixed(2)}`)
  }
  return `M${[...top, ...bottom].join("L")}Z`
}

const FRAMES = Array.from({ length: 17 }, (_, i) => tildeAt((2 * Math.PI * i) / 16))

/**
 * Our "thinking" sign: the logo come alive, its wave rippling like water and bubbles rising off it.
 * Only for waiting on an AI answer. A page that is loading shows blanks in its own layout instead.
 * Decorative by default; pass `label` where no text beside it says what's happening.
 */
export function ThinkingMark({ className, label }: { className?: string; label?: string }) {
  // The ripple is SVG animation, which the reduced-motion rule in index.css can't reach.
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  return (
    <svg
      // Cropped to the ring, so its edge lines up with the text above and below.
      viewBox="3 3 26 26"
      className={cn("h-6 w-6 shrink-0", className)}
      focusable="false"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <path d={RING_PATH} fillRule="evenodd" className="fill-brand-ink" />
      <g className="fill-brand-warm">
        <path d={FRAMES[0]}>
          {!still && <animate attributeName="d" dur="1.5s" repeatCount="indefinite" values={FRAMES.join(";")} />}
        </path>
        <circle className="thinking-bubble" cx="13.4" cy="13.8" r="1.35" />
        <circle className="thinking-bubble thinking-bubble--late" cx="18.8" cy="13.8" r="1.05" />
      </g>
    </svg>
  )
}
