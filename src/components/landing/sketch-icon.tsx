import { cn } from "@/lib/utils"
import { SKETCH_ICONS, type SketchIconName } from "@/components/landing/sketch-icon-paths"

/** Sidebar icon drawn with a calligraphy-style pen, colored in when `colored`. Decorative. */
export function SketchIcon({ name, colored = false }: { name: SketchIconName; colored?: boolean }) {
  const { fills, lines } = SKETCH_ICONS[name]
  return (
    <svg viewBox="0 0 48 48" className={cn("sketch-icon", colored && "sketch-icon--colored")} aria-hidden>
      <path className="sketch-icon__edge" d={lines} />
      {/* A hair off the lines, like color laid down by hand. */}
      <g className="sketch-icon__color" transform="translate(0.6 0.5)">
        {fills.map((fill) => (
          <path key={fill.d} d={fill.d} fill={fill.color} />
        ))}
      </g>
      <path className="sketch-icon__lines" d={lines} />
    </svg>
  )
}
