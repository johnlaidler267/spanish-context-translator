/**
 * Drops Project Gutenberg's licence header and footer from a book's text before it goes into
 * Discover. Gutenberg files open with ~700 chars of English legal text ending in
 * "*** START OF THE PROJECT GUTENBERG EBOOK ... ***" and close with an ~18k-char licence after
 * "*** END OF THE PROJECT GUTENBERG EBOOK ... ***". Left in, the reader and the Discover preview
 * open on that boilerplate instead of the book (see migration 0038, which cleaned the books
 * already published this way).
 *
 * Text without the markers comes back unchanged.
 */
const START_MARKER = /\*{3}\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^*]*\*{3}/i
const END_MARKER = /\*{3}\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK/i

export function stripGutenbergBoilerplate(text: string): string {
  let result = text
  const start = START_MARKER.exec(result)
  if (start) result = result.slice(start.index + start[0].length)
  const end = END_MARKER.exec(result)
  if (end) result = result.slice(0, end.index)
  return result === text ? text : result.trim()
}
