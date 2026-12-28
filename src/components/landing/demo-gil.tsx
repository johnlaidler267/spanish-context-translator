/**
 * Gil peering over the demo card through a magnifying glass, his eye wandering (see .demo-gil in
 * index.css). Decorative. The drawing file has no pupil: it moves, so it's drawn here, on top, in
 * the drawing's own coordinates and clipped to the part of the eye below his heavy eyelid.
 */
export function DemoGil() {
  return (
    <span className="demo-gil" aria-hidden>
      <svg viewBox="14 -16 154 128">
        <clipPath id="demo-gil-eye">
          <path d="M57.6 51.8 A20.6 20.6 0 0 0 98.4 51.8Z" />
        </clipPath>
        <g clipPath="url(#demo-gil-eye)">
          <g className="demo-gil__pupil">
            <circle cx={74} cy={60} r={7.6} fill="#2f2926" />
            <circle cx={71.5} cy={57.5} r={2.2} fill="#fff" />
          </g>
        </g>
      </svg>
    </span>
  )
}
