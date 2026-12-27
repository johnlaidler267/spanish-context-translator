/**
 * Character cards: tapping a character's name while reading shows who they are instead of a
 * dictionary-style explanation. Cards are written once per book and shipped with the app, so a
 * tap makes no AI call. Each fact carries the phrase in the book that gives it away and stays
 * hidden until the reader has got that far.
 */

export type CharacterFact = {
  text: string
  /** Phrase from the book; the fact shows only once the reader has read past it. */
  after?: string
}

export type Character = {
  name: string
  /** Other names worth telling the reader about ("Rodia" is Raskolnikoff). */
  aliases?: string[]
  /** Matched but not listed: partial names, spelling slips. Leave out bare shared ones ("Ivanovna"). */
  variants?: string[]
  /** Only match this character once / until this phrase has been read (two people, one name). */
  from?: string
  until?: string
  /** Oldest first; the first line says who they are and must be safe on first meeting. */
  facts: CharacterFact[]
}

export type CharacterBook = {
  characters: Character[]
  /** Phrases that contain a character's name but mean something else (a street, a canal). */
  notCharacters?: string[]
}

export type CharacterCard = {
  name: string
  /** Other names the reader has already come across. */
  alsoCalled: string[]
  who: string
  /** What has happened with them so far, oldest first. */
  soFar: string[]
}

/** Discover item id -> its cards, loaded only when that book is opened. */
const BOOKS: Record<string, () => Promise<CharacterBook>> = {
  "39c04872-1e6f-411e-8f75-55134b7f2e60": () =>
    import("@/lib/characters/crimen-y-castigo").then((m) => m.CRIMEN_Y_CASTIGO),
}

export function loadCharacterBook(contentId: string | null): Promise<CharacterBook> | null {
  return (contentId && BOOKS[contentId]?.()) || null
}

/** Pages re-join sentences with their own spacing and invisible paragraph marks; ignore both. */
const squash = (s: string) => s.replace(/[\s\u2063]+/g, "")

const WORD = /[\p{L}\p{M}]+/gu

/**
 * The card for a tapped chunk, or null when it isn't a known character.
 * `textBefore` is everything from the start of the book up to the tapped chunk; `textAfter` is
 * what follows it on the page (only the next word is looked at).
 */
export function findCharacterCard(
  book: CharacterBook,
  chunk: string,
  textBefore: string,
  textAfter = "",
): CharacterCard | null {
  let words: string[] = chunk.match(WORD) ?? []
  if (!words.some((w) => /^\p{Lu}/u.test(w))) return null

  const read = squash(textBefore + chunk)
  const hasRead = (phrase: string) => read.includes(squash(phrase))
  const candidates = book.characters.filter(
    (c) => (!c.from || hasRead(c.from)) && (!c.until || !hasRead(c.until)),
  )
  const byName = (parts: (string | undefined)[]) => {
    if (parts.some((p) => !p)) return undefined
    const name = parts.join(" ")
    return candidates.find(
      (c) => c.name === name || c.aliases?.includes(name) || c.variants?.includes(name),
    )
  }

  // First and second names are often separate chunks. "Petrovitch" alone could be three people;
  // the word beside it ("Porfirio") settles which.
  const previous = /([\p{L}\p{M}]+)\s+$/u.exec(textBefore.slice(-60))?.[1]
  const next = /^\s+([\p{L}\p{M}]+)/u.exec(textAfter.slice(0, 60))?.[1]
  if (book.notCharacters?.includes([previous, ...words].join(" "))) return null
  let character = byName([previous, ...words]) ?? byName([...words, next]) ?? byName(words)
  if (!character && words.length > 1 && /^\p{Ll}/u.test(words[0]!)) {
    words = words.slice(1) // "a Sonia"
    character = byName([...words, next]) ?? byName(words)
  }
  if (!character) return null

  const [first, ...rest] = character.facts
  return {
    name: character.name,
    alsoCalled: (character.aliases ?? []).filter(hasRead),
    who: first!.text,
    soFar: rest.filter((f) => !f.after || hasRead(f.after)).map((f) => f.text),
  }
}
