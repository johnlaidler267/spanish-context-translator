"use client"

/**
 * The Library's pencil-drawn "add your own book" controls: a book-shaped tile that sits first
 * among the covers, and the matching button in the empty library. The linework was generated
 * once with rough.js and pasted in as paths, so the app doesn't ship that library. The faint
 * shading is public/sketch-hatch.svg, used as a CSS mask so it takes the theme's color.
 */

const TILE_OUTLINE =
  "M3.6 0.4 C47.7 2.4, 94.5 2.6, 227.2 2.4 M3 3 C56 1.6, 109.2 1.3, 227.6 2.3 M228.6 2.5 C230.2 170.3, 229.9 337.8, 227.5 426.9 M227.5 1.5 C227.2 152.5, 226.7 302.4, 228.3 427.9 M227.5 429.8 C143.1 431.9, 61.3 429.7, 2.2 427.5 M227.6 428.5 C151.2 427.5, 77.4 426.4, 2.4 428.5 M2 428.6 C3.3 276.3, 1.2 127, 1 1.1 M2.3 428.7 C-0.1 342.7, -0.4 256.4, 2.6 2.6"
const BUTTON_OUTLINE =
  "M3.6 0.4 C47.7 2.4, 94.5 2.6, 227.2 2.4 M3 3 C56 1.6, 109.2 1.3, 227.6 2.3 M229.2 3 C228.6 22.8, 228.1 42.2, 227.1 48 M227.1 1 C228.6 19.6, 227.6 36.2, 228.6 49.8 M227.5 51.8 C143.1 53.9, 61.3 51.7, 2.2 49.5 M227.6 50.5 C151.2 49.5, 77.4 48.4, 2.4 50.5 M2.1 51.2 C4.4 31.9, 0.5 18.5, 0.1 0.4 M2.5 51.3 C0.9 41.4, 0.4 30.8, 3.1 3.1"
const BOOK_LINES =
  "M24 12 C18.2 5.6, 10.1 7.2, 1.6 8.3 M24.1 12.1 C18 7.8, 11.6 4.4, 2.9 6.7 M2.6 8.8 C2.6 14.3, 2 21.1, 4.1 33.4 M3.2 8.2 C3.2 14.8, 3.6 20.2, 3.1 33.9 M3 34 C10.6 32, 20.2 33.3, 24.1 37.6 M4.2 34.7 C12.5 31.5, 17.8 32.4, 24.2 36.7 M24 37 C28.2 33.6, 37.8 31, 44.1 34.2 M24.5 38.1 C28 32.8, 36.3 31.9, 44 35.6 M43.7 33.4 C44.2 23.3, 45.5 16.3, 45.5 8.9 M45.2 33.5 C44.7 26.7, 45.4 17.6, 45.1 7.8 M45 8 C37.6 6, 28.5 7.5, 22.7 13.3 M46.2 7.7 C38.2 7.3, 30.5 6.6, 22.8 11 M24 12 C24 12, 24 12, 24 12 M24 12 C24 12, 24 12, 24 12 M24.6 13.2 C23.7 16.5, 25.1 22.1, 23.8 37.8 M23.9 11.4 C24.2 20.9, 23.6 31.2, 24.2 36.3"
const PLUS_LINES =
  "M34.4 14.8 C35 16.1, 34.1 19.1, 34.8 25.3 M34.6 14.6 C34.5 18.6, 34.8 23.2, 34.8 25.8 M28.5 19.9 C30.7 20.7, 33.6 20.3, 39.3 20.7 M29.2 19.9 C31.1 19.7, 33.6 19.8, 39.7 20.2"

/** Stretches to fill its (positioned) parent; the pen width stays constant whatever the size. */
function SketchFrame({ shape }: { shape: "tile" | "button" }) {
  return (
    <span className="sketch-frame" aria-hidden>
      <svg viewBox={shape === "tile" ? "0 0 230 430" : "0 0 230 52"} preserveAspectRatio="none">
        <path d={shape === "tile" ? TILE_OUTLINE : BUTTON_OUTLINE} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  )
}

function SketchBook({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden>
      <path d={BOOK_LINES} strokeWidth={1.5} />
      <path d={PLUS_LINES} strokeWidth={2.2} />
    </svg>
  )
}

interface AddBookProps {
  onClick: () => void
  /** True while the chosen file is being read and saved. */
  uploading: boolean
  /** Marks it "Free to try" -- the Library passes this for signed-out visitors, since uploading
   *  (and the first pages of any book) only takes a free account. */
  showFreeBadge: boolean
}


export function AddBookTile({ onClick, uploading, showFreeBadge }: AddBookProps) {
  return (
    <button type="button" className="add-book add-book--tile" onClick={onClick} disabled={uploading}>
      {showFreeBadge && (
        <span className="add-book__ribbon">
          <span>Free to try</span>
        </span>
      )}
      {/* After the ribbon, so the pencil outline runs over its cut ends. */}
      <SketchFrame shape="tile" />
      <SketchBook className={uploading ? "add-book__icon animate-pulse" : "add-book__icon"} />
      <span className="add-book__title">{uploading ? "Reading your book…" : "Read your own book"}</span>
      {!uploading && <span className="add-book__note">Upload an EPUB file</span>}
    </button>
  )
}

export function AddBookButton({ onClick, uploading, showFreeBadge }: AddBookProps) {
  return (
    <button type="button" className="add-book add-book--button" onClick={onClick} disabled={uploading}>
      <SketchFrame shape="button" />
      {showFreeBadge && <span className="add-book__badge">Free to try</span>}
      <SketchBook className={uploading ? "add-book__icon animate-pulse" : "add-book__icon"} />
      <span>
        <span className="add-book__title">{uploading ? "Reading your book…" : "Read your own book"}</span>
        {!uploading && <span className="add-book__note">Upload an EPUB file</span>}
      </span>
    </button>
  )
}
