import { cn } from "@/lib/utils"
import { SKETCH_BOXES, SKETCH_ICONS, SKETCH_RING, SKETCH_RULE, type SketchIconName } from "@/components/landing/sketch-icon-paths"

/** Sidebar icon in Gil's pencil style: ink outline, colored in when `colored`. Decorative. */
export function SketchIcon({ name, colored = false }: { name: SketchIconName; colored?: boolean }) {
  const { fills, lines } = SKETCH_ICONS[name]
  return (
    <svg viewBox="0 0 48 48" className={cn("sketch-icon", colored && "sketch-icon--colored")} aria-hidden>
      <path className="sketch-icon__edge" d={lines} />
      <g className="sketch-icon__color">
        {fills.map((fill) => (
          <g key={fill.d}>
            <path d={fill.d} fill={fill.flat} />
            {fill.hatch && <path d={fill.hatch} stroke={fill.ink} strokeWidth={1.7} />}
          </g>
        ))}
      </g>
      <path className="sketch-icon__lines" d={lines} />
    </svg>
  )
}

type SketchShape = keyof typeof SKETCH_BOXES

/** Hand-drawn outline that stretches to fill its positioned parent; the pen width stays constant. */
export function SketchBox({ shape }: { shape: SketchShape }) {
  const { w, h, d } = SKETCH_BOXES[shape]
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="sketch-box" aria-hidden>
      <path d={d} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Same footprint as SketchBox, but a patch of colored-pencil shading with no outline. */
export function SketchShading({ shape }: { shape: SketchShape }) {
  const { w, h, shading } = SKETCH_BOXES[shape]
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="sketch-shading" aria-hidden>
      <path d={shading} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Ink ring drawn just outside a round, positioned parent. */
export function SketchRing() {
  return (
    <svg viewBox="0 0 40 40" className="sketch-ring" aria-hidden>
      <path d={SKETCH_RING} />
    </svg>
  )
}

export function SketchRule({ className }: { className?: string }) {
  return (
    <span className={cn("sketch-rule", className)} aria-hidden>
      <svg viewBox="0 0 232 6" preserveAspectRatio="none">
        <path d={SKETCH_RULE} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  )
}
