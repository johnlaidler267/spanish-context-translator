import { cn } from "@/lib/utils"

/**
 * One moment of a tilde with a wave travelling along it, as a filled outline that tapers at both
 * ends like the logo's (lexa-lens-mark.tsx). Phase 0 is close to the logo's own shape.
 */
function tildeAt(phase: number): string {
  const steps = 22
  const bend = (2 * Math.PI) / 13.6
  const top: string[] = []
  const bottom: string[] = []
  for (let i = 0; i <= steps; i++) {
    const x = 8.9 + (14.2 * i) / steps
    const middle = Math.sqrt(Math.max(0, Math.sin((Math.PI * i) / steps)))
    const height = 1.75 * (0.35 + 0.65 * middle)
    const angle = bend * (x - 16) - phase
    const y = 16.2 + height * Math.sin(angle)
    const slope = height * bend * Math.cos(angle)
    const half = (0.12 + 1.38 * middle) / Math.hypot(1, slope)
    top.push(`${(x + slope * half).toFixed(2)} ${(y - half).toFixed(2)}`)
    bottom.unshift(`${(x - slope * half).toFixed(2)} ${(y + half).toFixed(2)}`)
  }
  return `M${[...top, ...bottom].join("L")}Z`
}

const FRAMES = Array.from({ length: 17 }, (_, i) => tildeAt((2 * Math.PI * i) / 16))

/**
 * Our "thinking" sign: an ñ whose tilde flutters and hops while an answer is on its way.
 * Decorative by default; pass `label` where no text beside it says what's happening.
 */
export function ThinkingMark({ className, label }: { className?: string; label?: string }) {
  // The flutter is SVG animation, which the reduced-motion rule in index.css can't reach.
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("thinking-mark h-[30px] w-[30px] shrink-0", className)}
      focusable="false"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <text x="16" y="28" textAnchor="middle" className="fill-brand-ink">
        n
      </text>
      <g className="thinking-mark__tilde">
        <path transform="translate(1.6 -8) scale(0.9)" d={FRAMES[0]} className="fill-brand-warm">
          {!still && <animate attributeName="d" dur="1.1s" repeatCount="indefinite" values={FRAMES.join(";")} />}
        </path>
      </g>
    </svg>
  )
}
