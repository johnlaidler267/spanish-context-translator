import { cn } from "@/lib/utils"
import { SKETCH_ICONS, type SketchIconName } from "@/components/landing/sketch-icon-paths"

/** Sidebar icon in Gil's style, with a fine pen: ink outline, colored in when `colored`. Decorative. */
export function SketchIcon({ name, colored = false }: { name: SketchIconName; colored?: boolean }) {
  const { fills, lines } = SKETCH_ICONS[name]
  return (
    <svg viewBox="0 0 48 48" className={cn("sketch-icon", colored && "sketch-icon--colored")} aria-hidden>
      <path className="sketch-icon__edge" d={lines} />
      <g className="sketch-icon__color">
        {fills.map((fill) => (
          <g key={fill.d}>
            <path d={fill.d} fill={fill.flat} />
            {fill.hatch && <path d={fill.hatch} stroke={fill.ink} strokeWidth={1.2} />}
          </g>
        ))}
      </g>
      <path className="sketch-icon__lines" d={lines} />
    </svg>
  )
}
