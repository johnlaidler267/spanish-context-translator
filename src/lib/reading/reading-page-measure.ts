/**
 * Article-mode LLM page size: measure how many characters fit in the real reader
 * column (typography + width + viewport minus chrome), then apply a safety margin.
 *
 * Read-mode uses larger type; article pagination still follows article body metrics.
 */

import { findChapterStarts } from "@/lib/reading/chapters"
import { dropCapBlock } from "@/lib/reading/drop-cap"
import { looksLikeSectionHeading, markSectionHeadings } from "@/lib/reading/section-heading"
import { READING_CONTENT_TOP_MOBILE_REM } from "@/lib/reading/reading-layout"
import type { PageSplitLimits } from "@/lib/translate"
import {
  looksLikeLineBreakHeavySource,
  opensMidParagraph,
  pageSourceText,
  PARAGRAPH_BREAK_MARKER,
  resolvePageSplitLimits,
  stripStandaloneRomanChapterLines,
} from "@/lib/translate"

/** Keep sentence batching conservative vs measured fill (wide glyphs, punctuation). */
const CHAR_BUDGET_SAFETY = 0.84
/**
 * Desktop: slack below binary-search fill so wide glyphs / punctuation don’t clip.
 * Footer + chrome are already subtracted in {@link articleBodyHeightPx}; keep this moderate so
 * pages aren’t capped at ~half a screen when {@link DESKTOP_ARTICLE_PAGE_LIMIT_SCALE} in App also applies.
 */
const DESKTOP_CHAR_BUDGET_SAFETY = 0.82

/** Desktop article outer padding top/bottom (matches ArticleContent md:pt-24 / md:pb-16). */
const DESKTOP_ARTICLE_TOP_PX = 96
const DESKTOP_ARTICLE_BOTTOM_PX = 64
/** Desktop article spacing before footer (matches ArticleContent `md:mb-8`). */
const DESKTOP_ARTICLE_TO_FOOTER_GAP_PX = 32
/**
 * Desktop pagination footer height (ArticleContent's footer: 44px `h-11` buttons + `pt-1`).
 * Was a "conservative" 96px -- double the real footer -- which silently shaved ~48px (roughly a
 * full line) off every desktop page and left a visible blank band above the pager. Overflow is
 * already guarded by REAL_FIT_HEIGHT_SAFETY and the real-DOM reflow, so this should be exact.
 */
const DESKTOP_PAGINATION_FOOTER_PX = 48
/**
 * Desktop running head (ArticleContent's `bookTitle` <p>: `md:text-base` bold + `md:mb-6`). In
 * flow on desktop (unlike mobile, where it sits absolutely inside the top band), so it takes
 * height away from the article box whenever a title is shown -- see desktopTitleReservePx.
 */
const DESKTOP_TITLE_MARGIN_PX = 24

/** Mobile horizontal padding — ArticleContent px-6. */
const MOBILE_PAD_X_PX = 24 * 2
/** Desktop — md:px-8. */
const DESKTOP_PAD_X_PX = 32 * 2

const ARTICLE_MAX_WIDTH_PX = 700

/** Matches ArticleContent `max(5.5rem, env(safe-area-inset-bottom)+4.5rem)`. */
const MOBILE_BOTTOM_MIN_REM = 5.5
const MOBILE_BOTTOM_SAFE_PLUS_REM = 4.5

const REM = 16

/**
 * Probe typography for the article body. Desktop is `leading-[1.75]`, not the article's own
 * `md:leading-[1.85]`: index.css's `article p, article span { line-height: 1.75 }` overrides it on
 * every paragraph and chunk, so 1.75 is what actually renders. Probing at 1.85 made every line
 * ~6% taller than reality, so desktop pages stopped a line or more short of the real box.
 */
const PROBE_CLASS_MOBILE = "font-reading text-[1.6875rem] leading-[1.75] text-foreground"
const PROBE_CLASS_DESKTOP = "font-reading text-[1.725rem] leading-[1.75] text-foreground"

/**
 * Spanish-heavy filler (~5–8 char tokens) so the probe isn’t biased by English-length words.
 * Repeated to build a long corpus for binary search.
 */
const SPANISH_FILLER_SENTENCE =
  "Las montañas se alzaban contra el cielo mientras la brisa movía las hojas. " +
  "María caminaba despacio, pensando en aquellas palabras que había escuchado. " +
  "El sendero serpenteaba entre robles y pinos; un pájaro cantaba a lo lejos. "

function buildSpanishCorpus(minChars: number): string {
  let s = ""
  while (s.length < minChars) s += SPANISH_FILLER_SENTENCE
  return s
}

function readSafeAreaInsets(): { top: number; bottom: number } {
  if (typeof document === "undefined") return { top: 0, bottom: 0 }
  const el = document.createElement("div")
  el.style.cssText =
    "position:absolute;left:-9999px;visibility:hidden;" +
    "padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);"
  document.body.appendChild(el)
  const st = getComputedStyle(el)
  const top = parseFloat(st.paddingTop) || 0
  const bottom = parseFloat(st.paddingBottom) || 0
  document.body.removeChild(el)
  return { top, bottom }
}

/**
 * The article column's actual content width: its wrapper is `w-full` capped at
 * `ARTICLE_MAX_WIDTH_PX` (border-box, per Tailwind's global preflight — the max-width already
 * includes the wrapper's own horizontal padding), so the padding has to come off *after* the
 * 700px cap applies, not before. Subtracting it first (the original bug here) returned a flat
 * 700px content width on any viewport wide enough for the wrapper to hit its cap — ~64px wider
 * than the article box actually renders at on desktop, which under-measures how many lines a
 * given piece of text wraps to and so under-measures its real height too. That's a large enough
 * miss that a page the estimate (and, before this fix, the real-fit reflow too, since it reused
 * this same helper) judged as fitting could actually overflow the real, narrower box.
 */
function articleContentWidthPx(isMobile: boolean): number {
  const w = typeof window !== "undefined" ? window.innerWidth : ARTICLE_MAX_WIDTH_PX
  const pad = isMobile ? MOBILE_PAD_X_PX : DESKTOP_PAD_X_PX
  return Math.max(200, Math.min(ARTICLE_MAX_WIDTH_PX, w) - pad)
}

/**
 * Height the desktop running head takes out of the article box, measured with the same classes
 * and width it renders at (so a long title that wraps to two lines is accounted for). 0 on
 * mobile, where the title is out of flow, or when there is no title.
 */
function desktopTitleReservePx(isMobile: boolean, title: string | null | undefined): number {
  if (isMobile || !title || typeof document === "undefined") return 0
  const probe = document.createElement("p")
  probe.setAttribute("aria-hidden", "true")
  probe.className = "text-center font-reading text-[0.9375rem] font-medium uppercase tracking-[0.16em]"
  Object.assign(probe.style, {
    position: "fixed",
    visibility: "hidden",
    left: "0",
    top: "0",
    margin: "0",
    width: `${articleContentWidthPx(false)}px`,
    pointerEvents: "none",
  })
  probe.textContent = title
  document.body.appendChild(probe)
  const h = probe.getBoundingClientRect().height
  document.body.removeChild(probe)
  return h + DESKTOP_TITLE_MARGIN_PX
}

function articleBodyHeightPx(isMobile: boolean, reservePx = 0): number {
  if (typeof window === "undefined") return 400
  const vh = window.innerHeight
  const safe = readSafeAreaInsets()

  if (isMobile) {
    const top = safe.top + READING_CONTENT_TOP_MOBILE_REM * REM
    const bottom = Math.max(MOBILE_BOTTOM_MIN_REM * REM, safe.bottom + MOBILE_BOTTOM_SAFE_PLUS_REM * REM)
    return Math.max(120, vh - top - bottom)
  }

  return Math.max(
    160,
    vh -
      DESKTOP_ARTICLE_TOP_PX -
      DESKTOP_ARTICLE_BOTTOM_PX -
      DESKTOP_ARTICLE_TO_FOOTER_GAP_PX -
      DESKTOP_PAGINATION_FOOTER_PX -
      reservePx,
  )
}

/**
 * Max characters that fit in the article body box with the same font metrics as `<article>` in ArticleContent.
 */
export function measureArticleBodyMaxChars(isMobile: boolean): number {
  if (typeof document === "undefined") return 0

  const width = articleContentWidthPx(isMobile)
  const height = articleBodyHeightPx(isMobile)
  if (width < 80 || height < 80) return 0

  const corpus = buildSpanishCorpus(16_000)

  const probe = document.createElement("div")
  probe.setAttribute("aria-hidden", "true")
  probe.className = isMobile ? PROBE_CLASS_MOBILE : PROBE_CLASS_DESKTOP
  Object.assign(probe.style, {
    position: "fixed",
    visibility: "hidden",
    left: "0",
    top: "0",
    width: `${width}px`,
    height: `${height}px`,
    overflow: "hidden",
    boxSizing: "border-box",
    whiteSpace: "normal",
    wordBreak: "normal",
    pointerEvents: "none",
    zIndex: "-1",
  })
  document.body.appendChild(probe)

  let lo = 0
  let hi = Math.min(corpus.length, 50_000)
  let best = 0

  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    probe.textContent = corpus.slice(0, mid)
    if (probe.scrollHeight <= probe.clientHeight + 1) {
      best = mid
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }

  document.body.removeChild(probe)
  return best
}

/**
 * {@link PageSplitLimits} from DOM measurement, with char-primary batching (maxWords is a loose ceiling only).
 */
export function measureArticlePageSplitLimits(isMobile: boolean): PageSplitLimits {
  const raw = measureArticleBodyMaxChars(isMobile)
  const safety = isMobile ? CHAR_BUDGET_SAFETY : DESKTOP_CHAR_BUDGET_SAFETY
  const maxChars = Math.max(400, Math.floor(raw * safety))
  const maxWords = Math.max(2_000, Math.ceil(maxChars / 4))
  return { maxWords, maxChars }
}

/**
 * Same as {@link measureArticlePageSplitLimits} but waits for webfonts so serif metrics match the reader.
 */
export async function measureArticlePageSplitLimitsWhenReady(isMobile: boolean): Promise<PageSplitLimits> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready
    } catch {
      /* ignore */
    }
  }
  const m = measureArticlePageSplitLimits(isMobile)
  if (m.maxChars <= 600) return resolvePageSplitLimits(isMobile)
  return m
}

/**
 * Slack below the measured real box applied only inside {@link reflowPagesForRealFit}'s fit
 * check. The book actually renders as interactive `TextChunk` spans (hover/underline padding
 * per word), not the plain text this probe measures, so a page that "just barely" fits the
 * plain-text probe could still clip a hair in the real chunked render. Per the product
 * requirement, a page that ends a little early beats one that overflows or scrolls.
 *
 * On mobile, this margin is pure unused vertical space at the bottom of every page (desktop
 * absorbs its own slack into {@link measurePageTopFillPaddingPx}'s centering instead, so it
 * never reads as a gap there) -- at the old 0.93 it left close to a full extra line's worth of
 * blank space below the last line of text on a typical phone screen. `TextChunk`'s own per-word
 * underline styling (`px-0.5 -mx-0.5`) cancels its own horizontal padding via an equal negative
 * margin and doesn't add line-height, so it doesn't actually cost the layout width or height —
 * checked directly against the real chunked render (a short-word/heavy-punctuation stress case,
 * the densest span-boundary scenario) at up to 0.99 with zero measured overflow. Left one real
 * point of margin below that rather than removing the safety net entirely.
 */
const REAL_FIT_HEIGHT_SAFETY = 0.97

/**
 * How much narrower than the page the probe is. The real render is one span per chunk, which can
 * run a pixel or two wider than the same words as plain text; on a line that only just fits, its
 * last word wraps, the page grows a line, and that line was cut off at the bottom.
 */
const REAL_FIT_WIDTH_SAFETY_PX = 4

function createRealFitProbe(isMobile: boolean, widthPx: number, heightPx: number): HTMLDivElement {
  const probe = document.createElement("div")
  probe.setAttribute("aria-hidden", "true")
  probe.className = isMobile ? PROBE_CLASS_MOBILE : PROBE_CLASS_DESKTOP
  Object.assign(probe.style, {
    position: "fixed",
    visibility: "hidden",
    left: "0",
    top: "0",
    width: `${widthPx}px`,
    height: `${heightPx}px`,
    overflow: "hidden",
    boxSizing: "border-box",
    whiteSpace: "normal",
    wordBreak: "normal",
    pointerEvents: "none",
    zIndex: "-1",
  })
  document.body.appendChild(probe)
  return probe
}

/** One run of page text, or a chapter heading that `translatePageText` will splice in. */
type ProbeSegment = { kind: "text"; text: string } | { kind: "chapter"; label: string }

/**
 * Same chapter-heading split `translatePageText` applies (standalone Roman-numeral lines become
 * `.chapter-heading` blocks at these offsets), so the probe lays out what will actually render.
 */
function segmentPageTextForProbe(text: string): ProbeSegment[] {
  const { stripped, markers } = stripStandaloneRomanChapterLines(text)
  if (markers.length === 0) return [{ kind: "text", text }]
  const out: ProbeSegment[] = []
  let pos = 0
  for (const marker of [...markers].sort((a, b) => a.insertAfterCanonIndex - b.insertAfterCanonIndex)) {
    const at = Math.min(Math.max(marker.insertAfterCanonIndex, pos), stripped.length)
    if (at > pos) out.push({ kind: "text", text: stripped.slice(pos, at) })
    out.push({ kind: "chapter", label: marker.label })
    pos = at
  }
  if (pos < stripped.length) out.push({ kind: "text", text: stripped.slice(pos) })
  return out
}

function createChapterHeadingProbe(label: string): HTMLDivElement {
  const heading = document.createElement("div")
  heading.className = "chapter-heading"
  for (const cls of ["chapter-heading__rule", "chapter-heading__label", "chapter-heading__rule"]) {
    const span = document.createElement("span")
    span.className = cls
    if (cls === "chapter-heading__label") span.textContent = label
    heading.appendChild(span)
  }
  return heading
}

/**
 * Mirrors ArticleContent's render structure: verse is one flat `whitespace-pre-line` block, and
 * prose is one indented `<p>` per paragraph (split on {@link PARAGRAPH_BREAK_MARKER}), with the
 * first paragraph of the book or of a chapter getting the drop cap (see dropCapBlock). Standalone Roman-numeral
 * lines become `.chapter-heading` blocks in both, as they do on screen.
 *
 * Prose used to be measured as a single run of text with the (invisible) markers inline, so a
 * paragraph break cost nothing in the probe — but in the real render each one ends a line early
 * and starts an indented new one, up to a full extra line per break. A page with a few more
 * paragraph breaks than usual came out a line taller than measured and its last line was clipped
 * by the page box. Chapter headings had the same problem: measured as a one-word line, rendered
 * as a block with ~4rem of margin around it.
 */
function setRealFitProbeText(probe: HTMLDivElement, text: string, isFirstPage: boolean): void {
  const segments = segmentPageTextForProbe(text)
  probe.textContent = ""
  // ArticleContent decides verse vs. prose on its rendered items' text, where chapter labels sit
  // inline rather than on their own lines.
  const renderedText = segments.map((seg) => (seg.kind === "text" ? seg.text : seg.label)).join("")
  if (looksLikeLineBreakHeavySource(renderedText)) {
    probe.style.whiteSpace = "pre-line"
    for (const seg of segments) {
      probe.appendChild(
        seg.kind === "text" ? document.createTextNode(seg.text) : createChapterHeadingProbe(seg.label),
      )
    }
    return
  }
  probe.style.whiteSpace = "normal"
  // A later page opening mid-paragraph renders that paragraph unindented (see ArticleContent's
  // firstParagraphContinues).
  const continues = !isFirstPage && segments[0]?.kind === "text" && opensMidParagraph(segments[0].text)
  const blocks = segments.flatMap((seg) =>
    seg.kind === "chapter"
      ? [{ mark: true, text: seg.label }]
      : seg.text
          .split(PARAGRAPH_BREAK_MARKER)
          .filter((part) => part.length > 0)
          .map((part) => ({ mark: false, text: part })),
  )
  // Same section-title detection as ArticleContent, over the page's prose paragraphs in order.
  const headingMarks = markSectionHeadings(blocks.filter((b) => !b.mark).map((b) => b.text), continues)
  let paraIndex = 0
  const isHeading = blocks.map((b) => b.mark || headingMarks[paraIndex++]!)
  const dropCap = dropCapBlock(blocks.map((b, i) => ({ text: b.text, isHeading: isHeading[i]! })), isFirstPage)
  blocks.forEach((block, i) => {
    if (block.mark) {
      probe.appendChild(createChapterHeadingProbe(block.text))
      return
    }
    const p = document.createElement("p")
    p.className = isHeading[i]
      ? "section-heading"
      : i === dropCap
        ? "article-drop-cap"
        : i === 0 && continues
          ? ""
          : "indent-5 md:indent-7"
    p.textContent = block.text
    probe.appendChild(p)
  })
}

/**
 * How many of a packed page's last pieces are section titles whose text starts on the next page.
 * They belong up there with it: at the foot of a page a title is stranded, and since a page's last
 * paragraph may be cut short it can't be told from body text either (see markSectionHeadings).
 *
 * `rest` is what follows the page: the cut-off remainder of its last piece, if any, then the
 * pieces after it.
 */
export function countStrandedTitlePieces(
  pieces: readonly string[],
  splitRemainder: string | null,
  nextPiece: string | undefined,
): number {
  let end = pieces.length
  let after = nextPiece
  while (after?.startsWith(PARAGRAPH_BREAK_MARKER)) {
    let start = end - 1
    while (start > 0 && !pieces[start]!.startsWith(PARAGRAPH_BREAK_MARKER)) start--
    if (start <= 0) break
    const own = pieces.slice(start, end)
    if (end === pieces.length && splitRemainder) own.push(splitRemainder)
    if (!looksLikeSectionHeading(pageSourceText(own).replaceAll(PARAGRAPH_BREAK_MARKER, ""))) break
    after = pieces[start]
    end = start
  }
  return pieces.length - end
}

type FitProbe = (pieces: string[]) => boolean

/**
 * `piece` cut after its first `n` words, keeping the original whitespace between words (so a
 * verse piece's line breaks survive) and dropping only the whitespace at the cut itself.
 *
 * Rejoining the words with plain spaces instead flattened a long poem into one run of prose the
 * moment a piece was too tall for a page, which also stopped its standalone Roman-numeral lines
 * from being recognised as chapter headings.
 */
function splitPieceAtWord(piece: string, n: number): [string, string] {
  const re = /\S+/g
  let count = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(piece)) !== null) {
    count++
    if (count === n) {
      const end = m.index + m[0].length
      return [piece.slice(0, end).trimStart(), piece.slice(end).replace(/^\s+/, "")]
    }
  }
  return [piece.trimStart(), ""]
}

/**
 * Binary-searches the longest word-count prefix of `piece` that fits an otherwise-empty page,
 * per `fits`. Used only when a single page-split piece is, by itself, too tall for the real box
 * (an unusually long sentence/run) — splits it at a word boundary rather than dropping anything;
 * the remainder is carried forward onto the next page by the caller.
 *
 * Also returns the accepted prefix's real measured height (via `heightBox`, updated by `fits` on
 * every call — see `reflowPagesForRealFit`) so the caller can reuse it for desktop fill-padding
 * instead of re-measuring the same content in a second pass.
 */
function splitPieceForRealFit(
  piece: string,
  fits: FitProbe,
  heightBox: { value: number },
): [string, string, number] {
  const words = piece.split(/\s+/).filter(Boolean)
  if (words.length <= 1) {
    fits([piece])
    return [piece, "", heightBox.value]
  }
  let lo = 1
  let hi = words.length
  let best = 1
  let bestHeight = 0
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    if (fits([splitPieceAtWord(piece, mid)[0]])) {
      best = mid
      bestHeight = heightBox.value
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }
  return [...splitPieceAtWord(piece, best), bestHeight]
}

/**
 * Whether `piece` may be cut mid-piece to top up a partly-filled page.
 *
 * Verse/lyrics keep their source line breaks all the way through the pipeline (see
 * `looksLikeLineBreakHeavySource` / `splitSegmentIntoPageParts` in page-split.ts) and render with
 * `whitespace-pre-line`, so a piece that carries newlines is a run of whole lines/stanzas — cutting
 * it at an arbitrary word would break a verse line across a page turn. Prose sentences come out of
 * `splitSourceIntoSentences` trimmed, with no newlines at all, so this is an exact test rather than
 * a heuristic: newline present = line structure is meaningful = don't cut it.
 */
function pieceMayBeSplitMidPiece(piece: string): boolean {
  return !/\n/.test(piece)
}

/**
 * Binary-searches the longest word-count prefix of `piece` that still fits *after* the already
 * accepted `accepted` pieces on the same page. Returns null when not even one word fits, or when
 * the whole piece would be consumed (the caller only reaches here once the piece is known not to
 * fit whole, but a probe rounding difference could still report that).
 *
 * This is what lets a page fill down to the line instead of down to the last whole sentence — see
 * `packOnePage`.
 */
function splitTailPieceForRealFit(
  accepted: readonly string[],
  piece: string,
  fits: FitProbe,
  heightBox: { value: number },
): { prefix: string; remainder: string; height: number } | null {
  const words = piece.split(/\s+/).filter(Boolean)
  if (words.length <= 1) return null
  let lo = 1
  let hi = words.length - 1
  let best = 0
  let bestHeight = 0
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    if (fits([...accepted, splitPieceAtWord(piece, mid)[0]])) {
      best = mid
      bestHeight = heightBox.value
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }
  if (best === 0) return null
  const [prefix, remainder] = splitPieceAtWord(piece, best)
  return { prefix, remainder, height: bestHeight }
}

/**
 * Yield to the browser between batches of forced-layout measurements so a long reflow (a full
 * novel can be hundreds of pages) never blocks the main thread continuously -- without this the
 * tab can go fully unresponsive for the whole pass with no visible progress, indistinguishable
 * from a crash, even though the work itself eventually finishes.
 *
 * A `MessageChannel` post, not `setTimeout(0)` or `requestAnimationFrame`: rAF only fires on a
 * paint tick, which browsers pause for a backgrounded tab (stalling the whole pass), and nested
 * `setTimeout(0)` is clamped to >=4ms per call -- across the hundreds of yields a long novel needs,
 * that clamp alone added seconds of pure idle time to opening a book. A message task runs as soon
 * as the browser has handled pending input/paint, whether or not the tab is visible.
 */
function yieldToMainThread(): Promise<void> {
  return new Promise((resolve) => {
    const channel = new MessageChannel()
    channel.port1.onmessage = () => {
      channel.port1.close()
      resolve()
    }
    channel.port2.postMessage(null)
  })
}

/**
 * How long (ms) to run real-DOM measurements before yielding back to the browser. Time-based
 * rather than a fixed call count because a measurement's cost varies with how much text it lays
 * out; this keeps the loading overlay animating smoothly at roughly frame rate either way.
 */
const YIELD_EVERY_MS = 12

/**
 * Lookahead window size (in pieces) for `packOnePage`'s first page. Comfortably above a typical real
 * page's piece count for ordinary prose (a page usually holds somewhere around 4-12 sentences).
 * Later pages start from the previous page's piece count instead -- consecutive pages of the same
 * book hold similar amounts of text, so that guess usually resolves a page in two `fits()` calls.
 */
const INITIAL_LOOKAHEAD_PIECES = 16
/**
 * Hard cap on how far `packOnePage` will grow its lookahead window. Bounds the worst case (an
 * unusually short-sentence-heavy stretch, e.g. rapid-fire dialogue) to a small, constant number of
 * `fits()` calls per page regardless of book length — a page that could technically hold more than
 * this many short pieces just ends a little early instead, which is the accepted tradeoff.
 */
const MAX_LOOKAHEAD_PIECES = 128

/**
 * The article box `reflowPagesForRealFit` packs pages into on this viewport, for this title (a
 * long desktop title wrapping to two lines takes height out of it). Exported so a saved page
 * layout (see book-layout-cache.ts) can tell whether it was built for a box this one still holds.
 */
export function realFitBoxPx(
  isMobile: boolean,
  title: string | null | undefined,
): { widthPx: number; heightPx: number } {
  return {
    widthPx: articleContentWidthPx(isMobile),
    heightPx: articleBodyHeightPx(isMobile, desktopTitleReservePx(isMobile, title)),
  }
}

/**
 * Authoritative real-DOM correction pass over `pages` (already produced by the fast word/char
 * estimate in `buildSentencePages`) that guarantees every page's content actually fits the real,
 * non-scrolling reading box — the fix for both the mobile content-loss bug and the desktop
 * overflow-past-the-footer bug.
 *
 * Root cause both bugs shared: `buildSentencePages` only ever consulted an *estimated* budget
 * (word/char limits calibrated against a generic filler paragraph — see
 * `measureArticlePageSplitLimits`), never the real rendered height of the book's own text. Real
 * Spanish prose varies enough in word/glyph width that a page the estimate predicted would fit
 * can actually run past the bottom of the box. On mobile the box scrolled (`overflow-y-auto`),
 * so the overflow was reachable in the DOM but never visible or reachable by the reader —
 * functionally lost content once the page arrow moved on to the next page's start. On desktop
 * there was no height cap at all, so the extra text just rendered past the footer.
 *
 * This pass never drops content: anything that doesn't fit is moved forward onto the next page,
 * splitting a single overlong piece by words only as a last resort (a piece alone too tall for
 * an empty page). A page may end a little short of full — that's the accepted tradeoff over ever
 * overflowing, scrolling, or losing text.
 *
 * Cheap for large books: in the common case (most pages already fit, thanks to the estimate's
 * own safety margin) this costs exactly one DOM measurement per page. Only pages that actually
 * overflow cost a few extra measurements, so pagination stays fast even for 1000+ page books —
 * this still runs once, up front, not per page-turn.
 *
 * Also returns `topFillPaddingPx` (see its own doc below) computed from the exact same
 * measurements this pass already takes, rather than a separate full second pass over every page —
 * that second pass used to double the total real-DOM measurement cost for no reason, since the
 * height this function measures to decide whether a page fits *is* the height the fill-padding
 * calculation needs too (line-wrapping only depends on width, which is identical between the two
 * probes, so a page's measured `scrollHeight` here is valid for both purposes).
 */
export async function reflowPagesForRealFit(
  pages: string[][],
  isMobile: boolean,
  opts: { title?: string | null } = {},
): Promise<{
  pages: string[][]
  topFillPaddingPx: number[]
  /** The box the pages were fitted to -- absent when nothing was actually measured. */
  boxPx?: { widthPx: number; heightPx: number }
}> {
  if (typeof document === "undefined" || pages.length === 0) {
    return { pages, topFillPaddingPx: pages.map(() => 0) }
  }

  // Real Spanish serif metrics, not the fallback font's -- matches measureArticlePageSplitLimitsWhenReady's
  // own wait. Without this, a submit right after first paint (before the reading webfont has
  // finished downloading) measures against fallback-font line breaks that don't match what
  // actually renders a moment later, once the real font swaps in.
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready
    } catch {
      /* ignore */
    }
  }

  const { widthPx: width, heightPx: fullHeight } = realFitBoxPx(isMobile, opts.title)
  const height = fullHeight * REAL_FIT_HEIGHT_SAFETY
  if (width < 80 || height < 80) return { pages, topFillPaddingPx: pages.map(() => 0) }

  // Flatten to one ordered piece stream and repack from scratch against the real box, ignoring
  // the estimate's own page boundaries entirely. Earlier this instead walked the *estimated*
  // pages one at a time, carrying forward whatever didn't fit onto the next estimated page's
  // content. That works fine when the estimate is only occasionally wrong, but the estimate here
  // is calibrated against generic filler text (see measureArticlePageSplitLimits), not this
  // book's real prose -- it's systematically a little generous or a little stingy for real text,
  // by a roughly constant amount per page. Carried forward across an entire book, that small
  // per-page bias compounds: the backlog grows page after page instead of averaging out, so
  // `current` (carry + next estimated page) got larger and larger the further into the book you
  // got, and every real-DOM measurement's cost scales with how much text it's measuring -- turning
  // total reflow cost roughly quadratic in book length. Fine for a short article, but a real
  // 500-600k-character novel could take minutes and never visibly progress (read by a reader as a
  // crash, not just "slow"). Packing from a flat, bounded lookahead window instead means a single
  // page never has to swallow another page's entire backlog, so cost per page -- and total cost --
  // stays roughly linear in book length regardless of how the estimate was biased.
  const flatPieces = pages.flat().filter((p) => p.length > 0)
  if (flatPieces.length === 0) return { pages, topFillPaddingPx: pages.map(() => 0) }

  // Every chapter starts on a fresh page. Piece indices hold still while packing: a piece cut
  // across two pages has its remainder put back in the same slot.
  const chapterStarts = findChapterStarts(flatPieces).slice(1).map((c) => c.piece)

  const probe = createRealFitProbe(isMobile, width - REAL_FIT_WIDTH_SAFETY_PX, height)
  let fitsCallCount = 0
  // Updated by `fits` on every call to the just-measured real height — lets callers below reuse
  // the measurement that decided a page fits for the fill-padding calculation too, instead of
  // re-measuring the same content again in a separate pass.
  const heightBox = { value: 0 }
  // Page 1 renders its opening paragraph with a drop cap (see ArticleContent's showDropCap),
  // which changes how that paragraph wraps — the probe has to know which page it's packing.
  let packingFirstPage = true
  const fits: FitProbe = (pieces) => {
    fitsCallCount++
    setRealFitProbeText(probe, pageSourceText(pieces), packingFirstPage)
    heightBox.value = probe.scrollHeight
    return heightBox.value <= probe.clientHeight + 1
  }

  // One packed page's content: `usedWholePieces` counts how many entries from `flatPieces`
  // starting at `start` are fully consumed. `splitRemainder`, when set, is the leftover words of
  // the *next* piece after that (index `start + usedWholePieces`), which was cut mid-piece to fill
  // the page down to the line — the caller puts it back in place of that piece so the next page
  // resumes exactly where this one stopped. (`usedWholePieces === 0` with a remainder is the
  // degenerate case: the very first piece alone was too tall for an empty page.)
  type PackedPage = {
    pieces: string[]
    height: number
    usedWholePieces: number
    splitRemainder: string | null
  }

  // Finds the longest fitting prefix (in whole pieces) starting at `start` by galloping outward
  // from `guess` -- up while it still fits, down while it doesn't -- then binary-searching the
  // bracket that leaves. With `guess` taken from the previous page (see the loop below), the
  // common case is exactly two measurements: `guess` fits, `guess + 1` doesn't. Worst case is still
  // O(log MAX_LOOKAHEAD_PIECES) measurements over at most MAX_LOOKAHEAD_PIECES pieces of text,
  // regardless of how far into the book this page starts or how the estimate was biased.
  const packOnePage = (start: number, end: number, flatPieces: readonly string[], guess: number): PackedPage => {
    const maxLen = Math.min(end - start, MAX_LOOKAHEAD_PIECES)
    const measure = (n: number) => fits(flatPieces.slice(start, start + n))
    // Invariant: a prefix of `lo` pieces fits (0 = none known to), `hi` pieces overflows
    // (`maxLen + 1` = nothing within reach is known to overflow).
    let lo = 0
    let loHeight = 0
    let hi = maxLen + 1
    const first = Math.min(Math.max(1, guess), maxLen)
    if (measure(first)) {
      lo = first
      loHeight = heightBox.value
      for (let step = 1; lo < maxLen; step *= 2) {
        const next = Math.min(maxLen, lo + step)
        if (!measure(next)) {
          hi = next
          break
        }
        lo = next
        loHeight = heightBox.value
      }
    } else {
      hi = first
      for (let step = 1; hi > 1; step *= 2) {
        const next = Math.max(1, hi - step)
        if (measure(next)) {
          lo = next
          loHeight = heightBox.value
          break
        }
        hi = next
      }
    }
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1
      if (measure(mid)) {
        lo = mid
        loHeight = heightBox.value
      } else {
        hi = mid
      }
    }

    if (hi > maxLen) {
      // Either the whole rest of the chapter fits, or we hit the lookahead cap while everything so
      // far still fits (an unusually short-sentence-heavy stretch) -- take it as-is. A page
      // ending at the cap instead of wherever the box would truly stop filling is the accepted
      // tradeoff for bounding cost.
      return {
        pieces: flatPieces.slice(start, start + lo),
        height: loHeight,
        usedWholePieces: lo,
        splitRemainder: null,
      }
    }
    const windowPieces = flatPieces.slice(start, start + hi)
    const found = { length: lo, height: loHeight }
    if (found.length > 0) {
      const accepted = windowPieces.slice(0, found.length)
      // Top up the leftover lines with the start of the piece that didn't fit whole. Without
      // this, a page stopped at the last *whole* sentence that fit, so whenever the next
      // sentence was two or three lines long and only one line of room was left, those lines
      // stayed blank — the visible "only part of the page is filled" bug, and the reason the
      // amount of text per page swung around: how much was wasted depended entirely on how long
      // the next sentence happened to be.
      // `accepted` is checked too, not just the tail: once any newline is on the page,
      // `setRealFitProbeText` measures the whole page as `pre-line`, and whether the heuristic
      // trips can change as the tail prefix grows — which would make `fits` non-monotonic and
      // break the binary search below. Pure prose (no newlines anywhere) has neither problem.
      const tail = windowPieces[found.length]
      if (tail != null && pieceMayBeSplitMidPiece(tail) && accepted.every(pieceMayBeSplitMidPiece)) {
        const split = splitTailPieceForRealFit(accepted, tail, fits, heightBox)
        if (split) {
          return {
            pieces: [...accepted, split.prefix],
            height: split.height,
            usedWholePieces: found.length,
            splitRemainder: split.remainder,
          }
        }
      }
      return {
        pieces: accepted,
        height: found.height,
        usedWholePieces: found.length,
        splitRemainder: null,
      }
    }
    // A single piece alone still overflows an empty box — split it at a word boundary.
    const [prefix, remainder, prefixHeight] = splitPieceForRealFit(windowPieces[0]!, fits, heightBox)
    return {
      pieces: [prefix],
      height: prefixHeight,
      usedWholePieces: 0,
      splitRemainder: remainder || null,
    }
  }

  try {
    const result: string[][] = []
    const resultHeights: number[] = []
    let startIdx = 0
    let chapter = 0

    // Safety valve only — a real bug elsewhere must never hang the tab forever. Bounded by piece
    // count (not page count): each page now costs at most ~(window-growth doublings + one binary
    // search) measurements, a small constant, so this is generous headroom rather than the tight
    // bound it has to actually do the work of enforcing.
    const maxFitsCalls = flatPieces.length * 20 + 4000
    let lastYieldAt = performance.now()
    // Seeds each page's search (see packOnePage) -- pages of the same book hold similar amounts.
    let guess = INITIAL_LOOKAHEAD_PIECES

    while (startIdx < flatPieces.length && fitsCallCount < maxFitsCalls) {
      packingFirstPage = result.length === 0
      while (chapter < chapterStarts.length && chapterStarts[chapter]! <= startIdx) chapter++
      const chapterEnd = chapterStarts[chapter] ?? flatPieces.length
      let packed = packOnePage(startIdx, chapterEnd, flatPieces, guess)
      const endsChapter =
        chapter < chapterStarts.length && startIdx + packed.usedWholePieces === chapterEnd && !packed.splitRemainder
      const stranded = endsChapter ? 0 : countStrandedTitlePieces(
        packed.pieces,
        packed.splitRemainder,
        flatPieces[startIdx + packed.usedWholePieces + (packed.splitRemainder ? 1 : 0)],
      )
      if (stranded > 0) {
        const kept = packed.pieces.slice(0, -stranded)
        fits(kept)
        packed = { pieces: kept, height: heightBox.value, usedWholePieces: kept.length, splitRemainder: null }
      }
      guess = Math.max(1, packed.pieces.length)
      result.push(packed.pieces)
      // A chapter's last page is short on purpose: Infinity keeps its text at the top of the page.
      resultHeights.push(endsChapter ? Number.POSITIVE_INFINITY : packed.height)
      startIdx += packed.usedWholePieces
      if (packed.splitRemainder) {
        // One piece was cut mid-piece to fill this page down to the line — put the rest of that
        // same piece's words back in its slot so the next page's window picks up exactly where
        // this one left off, instead of skipping or duplicating any of it.
        flatPieces[startIdx] = packed.splitRemainder
      } else if (packed.usedWholePieces === 0) {
        // Defensive: a piece that couldn't be consumed or split at all (e.g. a single word taller
        // than the box). Move past it rather than looping on it forever.
        startIdx += 1
      }

      if (fitsCallCount >= maxFitsCalls) break
      // Keep the tab responsive across a long reflow (a full novel can be hundreds of pages) —
      // without this the whole pass blocks the main thread continuously with no visible progress.
      if (performance.now() - lastYieldAt >= YIELD_EVERY_MS) {
        await yieldToMainThread()
        lastYieldAt = performance.now()
      }
    }

    // Safety-valve cap hit (should not happen) — keep whatever's left rather than losing it.
    if (startIdx < flatPieces.length) {
      result.push(flatPieces.slice(startIdx))
      resultHeights.push(Number.POSITIVE_INFINITY)
    }

    const topFillPaddingPx = isMobile
      ? result.map(() => 0)
      : computeTopFillPaddingFromHeights(resultHeights, fullHeight)

    return { pages: result, topFillPaddingPx, boxPx: { widthPx: width, heightPx: fullHeight } }
  } finally {
    document.body.removeChild(probe)
  }
}

/** Desktop vertical-fill polish: never nudge a page down by more than this, however empty it
 *  is — a reader expects a page to start near the top, not float toward the middle. */
const FILL_POLISH_MAX_PADDING_PX = 96
/** Skip the nudge entirely for a page that's already close to full — not worth the padding. */
const FILL_POLISH_MIN_SLACK_PX = 48
/** Use well under half the empty space below an under-filled page as extra top padding, so
 *  this reads as "less top-heavy," not "centered." */
const FILL_POLISH_SLACK_FRACTION = 0.3

/**
 * Desktop-only vertical-fill polish: for each (already real-fit-corrected) page, how much extra
 * top padding (px) to add so a page whose content doesn't fill the box isn't always anchored
 * flush to the top with a large empty gap below it. Purely cosmetic (always 0 on mobile, and
 * always 0 for a page whose height came back non-finite — see `reflowPagesForRealFit`) — never
 * consulted for pagination correctness, which `reflowPagesForRealFit` already guarantees on its
 * own by construction. Takes each page's already-measured real height directly rather than
 * re-measuring, so a page's padding can never contradict what's already been verified to fit.
 */
function computeTopFillPaddingFromHeights(heights: number[], fullHeightPx: number): number[] {
  return heights.map((measuredHeight) => {
    if (!Number.isFinite(measuredHeight)) return 0
    const slack = Math.max(0, fullHeightPx - measuredHeight)
    if (slack < FILL_POLISH_MIN_SLACK_PX) return 0
    return Math.min(FILL_POLISH_MAX_PADDING_PX, Math.floor(slack * FILL_POLISH_SLACK_FRACTION))
  })
}
