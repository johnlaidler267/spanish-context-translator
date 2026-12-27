import { useEffect, useRef } from "react"

// Coordinates are the drawing's own (viewBox of public/gil/peek-no-pupil.svg). The file has no pupil; it's
// drawn here, on top, clipped to the part of the eye below his heavy eyelid.
const VIEW_BOX = "30 -16 140 128"
const EYE = { x: 83, y: 61 }
const REST = { x: 80, y: 62 }
const REACH = { x: 6.5, y: 3 }
/** Cursor distance (px) at which he's looking as far that way as he can. */
const FULL_LOOK_PX = 160

/** Gil peeking over the search bar, his eye following the cursor. Decorative. */
export function ComposerGil() {
  const boxRef = useRef<HTMLSpanElement>(null)
  const pupilRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    let cursor = { x: 0, y: 0 }

    const look = () => {
      frame = 0
      const rect = boxRef.current?.getBoundingClientRect()
      if (!rect?.width || !pupilRef.current) return // hidden on phones
      const scale = rect.width / 140
      const dx = cursor.x - (rect.left + (EYE.x - 30) * scale)
      const dy = cursor.y - (rect.top + (EYE.y + 16) * scale)
      const distance = Math.hypot(dx, dy) || 1
      const strength = Math.min(1, distance / FULL_LOOK_PX) / distance
      const x = EYE.x - REST.x + dx * strength * REACH.x
      const y = EYE.y - REST.y + dy * strength * REACH.y
      pupilRef.current.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      cursor = { x: event.clientX, y: event.clientY }
      if (!frame) frame = requestAnimationFrame(look)
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      frame = 0
      if (pupilRef.current) pupilRef.current.style.transform = ""
    }

    const root = document.documentElement
    window.addEventListener("pointermove", onMove, { passive: true })
    root.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <span ref={boxRef} className="composer-gil" aria-hidden>
      <svg viewBox={VIEW_BOX}>
        <clipPath id="gil-open-eye">
          <path d="M72 56 A11 11 0 0 0 94 56Z" />
        </clipPath>
        <g clipPath="url(#gil-open-eye)">
          <circle ref={pupilRef} className="composer-gil__pupil" cx={REST.x} cy={REST.y} r={3.6} fill="#2f2926" />
        </g>
      </svg>
    </span>
  )
}
