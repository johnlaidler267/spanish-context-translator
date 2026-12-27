/**
 * Whether a prose paragraph is really a section title ("UNA ESTACION DE AMOR", "I. PLATERO",
 * "Primavera", "Los zapaticos de rosa") rather than body text.
 *
 * Imported books keep their story/chapter titles as their own short paragraphs, which used to
 * render as ordinary indented paragraphs — the page-1 drop cap even landed on the title. A title
 * is a single short line with no sentence-ending punctuation and no opening dialogue dash or
 * quote; body text practically always ends in punctuation.
 *
 * Callers must not apply this to a paragraph that a page break may have cut short (the last
 * paragraph on a page, or a page's first paragraph when it continues from the previous page),
 * since a cut fragment can look just like a title.
 */
export function looksLikeSectionHeading(text: string): boolean {
  const t = text.trim()
  if (t.length === 0 || t.length > 60 || t.includes("\n")) return false
  // A bare chapter number ("12") on its own line.
  if (/^\d{1,3}$/.test(t)) return true
  if (!/\p{L}/u.test(t)) return false
  if (/^[—–\-«"“‘'¿¡(]/u.test(t)) return false
  if (/[.,;:!?…»"”’')\]]$/u.test(t)) return false
  return t.split(/\s+/).length <= 8
}

/**
 * Per paragraph of a prose page: is it a section heading? Applies the cut-paragraph guards
 * described on {@link looksLikeSectionHeading}.
 */
export function markSectionHeadings(paragraphs: string[], firstContinues: boolean): boolean[] {
  return paragraphs.map(
    (p, i) => i < paragraphs.length - 1 && !(i === 0 && firstContinues) && looksLikeSectionHeading(p),
  )
}
