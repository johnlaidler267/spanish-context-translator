/**
 * Automatic "does this screen look broken?" checks for Playwright specs. See
 * tests/e2e/ui-cleanliness.spec.ts for how they're used.
 *
 * `findLayoutProblems(page)` inspects the rendered page and returns a list of plain-English
 * problems (empty = clean):
 *  - page-overflow: the page is wider than the viewport (sideways scrolling on a phone).
 *  - offscreen: visible text sticks out past the left/right edge of the viewport.
 *  - clipped: text is cut off by a box that hides its overflow. Intentional truncation is
 *    allowed: `text-overflow: ellipsis`, `-webkit-line-clamp`, and scrollable boxes.
 *  - overlap: two pieces of text/controls sit on top of each other (neither contains the other).
 *
 * It can't judge whether a screen looks *good* -- only whether something is plainly broken.
 */

import type { Page } from "@playwright/test"

export type LayoutCheckOptions = {
  /** CSS selectors whose elements (and descendants) are skipped entirely, e.g. a popup meant to sit over text. */
  ignore?: string[]
  /** Pixels of tolerance before something counts as overflowing/overlapping. Default 2. */
  tolerance?: number
}

/** Waits until no finite CSS animation/transition is still running, so checks and screenshots see the settled screen. */
export async function waitForSettled(page: Page) {
  await page.waitForFunction(
    () =>
      document
        .getAnimations()
        .every((a) => a.playState !== "running" || a.effect?.getComputedTiming().iterations === Infinity),
    undefined,
    { timeout: 10_000 },
  )
}

export async function findLayoutProblems(page: Page, options: LayoutCheckOptions = {}): Promise<string[]> {
  return page.evaluate(
    ({ ignore, tol }) => {
      const problems: string[] = []
      const vw = document.documentElement.clientWidth
      const ignored = (el: Element | null) => !!el && ignore.some((sel) => el.closest(sel))

      const describe = (el: Element) => {
        const id = el.id ? `#${el.id}` : ""
        const cls =
          typeof el.className === "string" && el.className.trim()
            ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".")
            : ""
        const text = (el.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 40)
        return `<${el.tagName.toLowerCase()}${id}${cls}>${text ? ` "${text}"` : ""}`
      }

      const isVisible = (el: Element) => {
        if (!(el instanceof HTMLElement || el instanceof SVGElement)) return false
        const s = getComputedStyle(el)
        if (s.visibility === "hidden" || s.display === "none" || Number(s.opacity) === 0) return false
        // An ancestor faded out counts as hidden too (e.g. a toolbar that fades away).
        for (let a: Element | null = el.parentElement; a; a = a.parentElement) {
          if (Number(getComputedStyle(a).opacity) === 0) return false
        }
        const r = el.getBoundingClientRect()
        return r.width > 0 && r.height > 0
      }

      // Screen-reader-only text is clipped on purpose.
      const isSrOnly = (el: Element) => {
        const r = el.getBoundingClientRect()
        const s = getComputedStyle(el)
        return (r.width <= 1 && r.height <= 1) || s.clip === "rect(0px, 0px, 0px, 0px)" || s.clipPath === "inset(50%)"
      }

      // 1. Sideways page overflow.
      const docWidth = document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth
      if (docWidth > vw + tol) problems.push(`page-overflow: page is ${docWidth}px wide in a ${vw}px viewport`)

      // 2/3. Text that runs off-screen or is clipped by an overflow-hiding ancestor.
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      const reported = new Set<Element>()
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.textContent?.trim()) continue
        const parent = node.parentElement
        if (!parent || ignored(parent) || reported.has(parent) || !isVisible(parent) || isSrOnly(parent)) continue
        const range = document.createRange()
        range.selectNodeContents(node)
        // Line boxes of the text, minus oversized glyph boxes: a ::first-letter drop cap reports a
        // box far taller than the glyph it draws, which would read as "clipped" when it isn't.
        const maxLine = 2.2 * (parseFloat(getComputedStyle(parent).lineHeight) || parseFloat(getComputedStyle(parent).fontSize) * 1.5)
        const lines = Array.from(range.getClientRects()).filter((r) => r.width > 0 && r.height > 0 && r.height <= maxLine)
        if (!lines.length) continue
        const tr = new DOMRect(
          Math.min(...lines.map((r) => r.left)),
          Math.min(...lines.map((r) => r.top)),
          Math.max(...lines.map((r) => r.right)) - Math.min(...lines.map((r) => r.left)),
          Math.max(...lines.map((r) => r.bottom)) - Math.min(...lines.map((r) => r.top)),
        )

        // Off-screen sideways. Skip text inside a horizontal scroller (carousels scroll on purpose).
        let inScroller = false
        for (let a: Element | null = parent; a && a !== document.body; a = a.parentElement) {
          const s = getComputedStyle(a)
          if ((s.overflowX === "auto" || s.overflowX === "scroll") && a.scrollWidth > a.clientWidth) inScroller = true
        }
        // Text wholly off-screen is a closed drawer/slide, not a layout bug; flag text straddling the edge.
        const whollyOff = tr.right <= 0 || tr.left >= vw
        if (!inScroller && !whollyOff && (tr.left < -tol || tr.right > vw + tol)) {
          problems.push(`offscreen: ${describe(parent)} spans x=${Math.round(tr.left)}..${Math.round(tr.right)} (viewport ${vw}px)`)
          reported.add(parent)
          continue
        }

        // Clipped by an ancestor that hides overflow.
        for (let a: Element | null = parent; a && a !== document.body; a = a.parentElement) {
          const s = getComputedStyle(a)
          const scrolls = (v: string) => v === "auto" || v === "scroll"
          if (scrolls(s.overflowX) || scrolls(s.overflowY)) break // scrollable: user can reach it
          if (s.textOverflow === "ellipsis" || s.webkitLineClamp !== "none") break // truncation on purpose
          const hidesX = s.overflowX === "hidden" || s.overflowX === "clip"
          const hidesY = s.overflowY === "hidden" || s.overflowY === "clip"
          if (!hidesX && !hidesY) continue
          const ar = a.getBoundingClientRect()
          const cutX = hidesX && (tr.left < ar.left - tol || tr.right > ar.right + tol)
          const cutY = hidesY && (tr.top < ar.top - tol || tr.bottom > ar.bottom + tol)
          if (cutX || cutY) {
            // Ignore text wholly outside the box: that's a hidden slide/panel, not a cut-off one.
            const outside = tr.right <= ar.left || tr.left >= ar.right || tr.bottom <= ar.top || tr.top >= ar.bottom
            if (!outside) {
              problems.push(`clipped: ${describe(parent)} is cut off by ${describe(a)}`)
              reported.add(parent)
            }
            break
          }
        }
      }

      // 4. Overlaps between visible "leaf" items: controls and elements that directly hold text.
      const leaves: { el: Element; rects: DOMRect[] }[] = []
      const controls = "button, a[href], input:not([type=hidden]), select, textarea, [role=button], img, svg"
      for (const el of Array.from(document.body.querySelectorAll("*"))) {
        if (ignored(el) || !isVisible(el) || isSrOnly(el)) continue
        if (el.closest("svg") && el.tagName.toLowerCase() !== "svg") continue
        const holdsText = Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())
        if (!holdsText && !el.matches(controls)) continue
        // Fixed/sticky layers and decorations sit over content by design.
        let layered = false
        for (let a: Element | null = el; a && a !== document.body; a = a.parentElement) {
          const s = getComputedStyle(a)
          if (s.position === "fixed" || s.position === "sticky" || s.pointerEvents === "none") layered = true
        }
        if (layered) continue
        // Per-line boxes: an inline phrase that wraps onto two lines has a bounding box spanning
        // both lines, which would "overlap" every word beside it.
        const rects = Array.from(el.getClientRects()).filter((r) => r.width > 0 && r.height > 0 && r.right > 0 && r.left < vw)
        if (rects.length) leaves.push({ el, rects })
      }
      // Only keep the outermost of nested items (a button and its label overlap by definition).
      const items = leaves.filter((x) => !leaves.some((y) => y !== x && y.el.contains(x.el)))
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          let worst: [number, number] | null = null
          for (const a of items[i].rects) {
            for (const b of items[j].rects) {
              const w = Math.min(a.right, b.right) - Math.max(a.left, b.left)
              const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
              if (w > tol * 2 && h > tol * 2 && (!worst || w * h > worst[0] * worst[1])) worst = [w, h]
            }
          }
          if (worst) {
            problems.push(`overlap: ${describe(items[i].el)} overlaps ${describe(items[j].el)} (${Math.round(worst[0])}x${Math.round(worst[1])}px)`)
          }
        }
      }
      return problems
    },
    { ignore: options.ignore ?? [], tol: options.tolerance ?? 2 },
  )
}

/** Returns a problem if `selector`'s first visible match ends below `viewportHeight - bottomInset`. */
export async function findBelowFold(page: Page, selector: string, bottomInset: number): Promise<string[]> {
  return page.evaluate(
    ({ selector, bottomInset }) => {
      const el = Array.from(document.querySelectorAll(selector)).find((e) => e.getBoundingClientRect().height > 0)
      if (!el) return [`below-fold: ${selector} not found`]
      const bottom = el.getBoundingClientRect().bottom
      const limit = window.innerHeight - bottomInset
      return bottom > limit + 1 ? [`below-fold: ${selector} ends at ${Math.round(bottom)}px, past ${limit}px`] : []
    },
    { selector, bottomInset },
  )
}
