/**
 * Automatic character cards for uploaded books, worked out from the text alone (no AI).
 *
 * Two steps. `scanForPeople` goes over the whole book once and decides which capitalised words are
 * people, from the words around them ("dijo Marta" is a person, "en Sevilla" a place). Then
 * `findAutoCharacterCard` builds the card for one tapped name using only what has been read so
 * far, so nothing on it can come from later in the book. The book's own lines are quoted rather
 * than summarised: rules can find a sentence but can't be trusted to retell it.
 */

/** One sentence so far that names the character. */
export type Mention = {
  quote: string
  /** Where the name stands in the text that was read. */
  at: number
  /** Page index in the open book, once the caller has placed it. */
  page?: number
}

export type AutoCharacterCard = {
  auto: true
  name: string
  /** What the book calls them ("su hermana"), with an English gloss. */
  calledAs: { phrase: string; gloss: string }[]
  /** Mentions so far, counting the tapped one. */
  mentions: number
  oftenWith: string[]
  /** Every earlier sentence that names them, oldest first; the one just tapped isn't in it. */
  timeline: Mention[]
  /** Index in `timeline` of the line they're introduced with, or -1 before there is one. */
  first: number
  /** Index of the latest line worth quoting, or -1 when that's also the first. */
  latest: number
}

const set = (words: string) => new Set(words.split(/\s+/))

const TITLES = set(
  "don doña señor señora señorita sr sra srta míster mister mr mrs miss doctor doctora dr dra tío tía " +
    "abuelo abuela rey reina primo prima fray sor padre capitán coronel general inspector conde condesa " +
    "madame monsieur mademoiselle mme mlle docteur oncle tante roi reine capitaine colonel général " +
    "inspecteur comte comtesse père cousin cousine",
)
const SPEECH = set(
  "dijo dice preguntó pregunta respondió responde contestó contesta exclamó exclama gritó grita murmuró " +
    "murmura repuso replicó añadió agregó prosiguió continuó susurró insistió explicó pensó interrumpió " +
    "dit demanda demande répondit répond écria murmura reprit ajouta cria fit répliqua déclara",
)
const PLACE_BEFORE = set(
  "en desde hacia hasta por río ciudad calle puerto pueblo provincia villa barrio plaza avenida isla " +
    "dans vers à rue ville place île boulevard",
)
const ARTICLES = set("el la los las del al le les du au aux l")
const CLITICS = set("no se lo la le les me te ne s l")
/** Capitalised for reasons other than being a name. */
const NOT_NAMES = set(
  "el la los las un una lo le les des du de del en y a al que no si sí qué yo tú él ella usted ustedes " +
    "ud uds vd vds don doña señor señora señorita san santa santo sr sra dr monsieur madame mme mlle " +
    "mademoiselle m mr je il elle on ce c est l d s n j dios dieu capítulo chapitre " +
    "españa espagne francia france inglaterra angleterre italia italie alemania allemagne rusia russie " +
    "américa amérique europa europe méxico mexique argentina argentine cuba parís paris madrid barcelona " +
    "roma rome londres",
)
/** Endings of a conjugated verb, in Spanish or French: "Marta abrió", "Lupin sourit". */
const VERB_END = /(ó|aba|ía|aban|ió|ait|a|e|it)$/

const TOKEN = /(\p{L}[\p{L}\p{M}]*(?:-\p{L}[\p{L}\p{M}]*)*)([^\p{L}]*)/gu
const isName = (w: string) => /^\p{Lu}[\p{Ll}\p{M}]+(?:-\p{L}[\p{Ll}\p{M}]+)*$/u.test(w)
const isLower = (w: string) => /^\p{Ll}/u.test(w)
/** "En Sevilla", "Don Luis": the first word is a clue about the name, not part of it. */
const isClue = (w: string) => {
  const lower = w.toLowerCase()
  return NOT_NAMES.has(lower) || TITLES.has(lower) || PLACE_BEFORE.has(lower) || SPEECH.has(lower)
}
/** Between the parts of one full name: "Octavio Nébel", never "Octavio. Nébel". */
const isSpace = (gap: string) => /^\s+$/.test(gap) && !gap.includes("\n")

/** Pages carry invisible paragraph marks; treat them as the line breaks they stand for. */
const clean = (text: string) => text.replace(/\u2063/g, "\n").replace(/’/g, "'")

const SLICE_CHARS = 50_000

/**
 * Works out which capitalised words in the book are people's names, pausing after each slice so
 * a whole novel can be gone through without freezing the page on a phone.
 */
export function* scanForPeople(bookText: string): Generator<undefined, Set<string>> {
  type Score = { total: number; mid: number; person: number; other: number }
  const scores = new Map<string, Score>()
  const lowerCount = new Map<string, number>()

  function scoreSlice(text: string) {
    const words: string[] = []
    const gaps: string[] = []
    for (const m of text.matchAll(TOKEN)) {
      words.push(m[1]!)
      gaps.push(m[2]!)
      if (isLower(m[1]!)) lowerCount.set(m[1]!, (lowerCount.get(m[1]!) ?? 0) + 1)
    }

    for (let i = 0; i < words.length; i++) {
      if (!isName(words[i]!) || isClue(words[i]!)) continue
      // Score a run of capitalised words together: "Octavio Nébel dijo" speaks for both.
      let j = i
      while (j + 1 < words.length && isSpace(gaps[j]!) && isName(words[j + 1]!)) j++
      const before = i > 0 ? words[i - 1]!.toLowerCase() : ""
      const gapBefore = i > 0 ? gaps[i - 1]! : "."
      const gapAfter = gaps[j]!
      const next = words[j + 1] ?? ""
      const adjoins = gapBefore === " " || gapBefore === "'"

      let person = 0
      let other = 0
      if ((adjoins || gapBefore === ". ") && TITLES.has(before)) person += 4
      if (adjoins && SPEECH.has(before)) person += 4
      if (/[—¡¿,]/.test(gapBefore) && /^[,!?]/.test(gapAfter)) person += 2
      if (
        isSpace(gapAfter) &&
        isLower(next) &&
        (VERB_END.test(next) || (CLITICS.has(next) && VERB_END.test(words[j + 2] ?? "")))
      ) {
        person += 0.7
      }
      if (/[.!?—\n]/.test(gapBefore) && isSpace(gapAfter) && isLower(next)) person += 1
      if (adjoins && PLACE_BEFORE.has(before)) other += 3
      if (adjoins && ARTICLES.has(before)) other += 1.5
      const midSentence = /^(?:[,;]? |')$/.test(gapBefore) && (isLower(words[i - 1]!) || /[,;]/.test(gapBefore))

      for (let k = i; k <= j; k++) {
        let s = scores.get(words[k]!)
        if (!s) scores.set(words[k]!, (s = { total: 0, mid: 0, person: 0, other: 0 }))
        s.total++
        s.person += person
        s.other += other
        if (midSentence || k > i) s.mid++
      }
      i = j
    }
  }

  for (let from = 0; from < bookText.length; ) {
    const space = bookText.indexOf(" ", from + SLICE_CHARS)
    const to = space === -1 ? bookText.length : space
    scoreSlice(clean(bookText.slice(from, to)))
    from = to
    yield
  }

  const people = new Set<string>()
  for (const [word, s] of scores) {
    const lower = word.toLowerCase()
    if (s.total < 3 || s.mid < 2 || NOT_NAMES.has(lower) || TITLES.has(lower)) continue
    if ((lowerCount.get(lower) ?? 0) >= 0.5 * s.total) continue // an ordinary word starting sentences
    if (s.person / s.total >= 0.35 && s.person > s.other) people.add(word)
  }
  return people
}


// ─── The card ─────────────────────────────────────────────────────────────────

const OWNER_GLOSS: Record<string, string> = {
  el: "the", la: "the", le: "the", "l'": "the", un: "a", una: "a", une: "a",
  su: "his/her", mi: "my", nuestro: "our", nuestra: "our",
  son: "his/her", sa: "his/her", mon: "my", ma: "my", notre: "our",
}

const ROLE_GLOSS: Record<string, string> = Object.fromEntries(
  (
    "hermano:brother hermana:sister padre:father madre:mother hijo:son hija:daughter tío:uncle tía:aunt " +
    "abuelo:grandfather abuela:grandmother primo:cousin prima:cousin sobrino:nephew sobrina:niece " +
    "marido:husband esposo:husband mujer:wife esposa:wife novio:boyfriend/fiancé novia:girlfriend/fiancée suegra:mother-in-law " +
    "suegro:father-in-law cuñado:brother-in-law cuñada:sister-in-law vecino:neighbour " +
    "vecina:neighbour compañero:companion compañera:companion doctor:doctor doctora:doctor médico:doctor " +
    "capitán:captain coronel:colonel general:general sargento:sergeant teniente:lieutenant comisario:police_chief " +
    "inspector:inspector inspectora:inspector juez:judge abogado:lawyer abogada:lawyer profesor:teacher " +
    "profesora:teacher maestro:teacher maestra:teacher cura:priest criado:servant criada:maid rey:king reina:queen " +
    "príncipe:prince princesa:princess conde:count condesa:countess duque:duke duquesa:duchess marqués:marquis " +
    "marquesa:marquise perro:dog gato:cat " +
    "frère:brother sœur:sister père:father mère:mother fils:son fille:daughter oncle:uncle tante:aunt " +
    "cousin:cousin cousine:cousin neveu:nephew nièce:niece mari:husband femme:wife " +
    "docteur:doctor médecin:doctor capitaine:captain colonel:colonel général:general inspecteur:inspector " +
    "juge:judge avocat:lawyer professeur:teacher curé:priest domestique:servant bonne:maid roi:king reine:queen " +
    "prince:prince princesse:princess comte:count comtesse:countess duc:duke duchesse:duchess " +
    "baron:baron baronne:baroness marquise:marquise chien:dog chat:cat"
  )
    .split(" ")
    .map((pair) => pair.split(":") as [string, string])
    .map(([word, gloss]) => [word, gloss.replace("_", " ")]),
)

const OWNERS = "el|la|le|l'|un|una|une|su|mi|nuestr[oa]|son|sa|mon|ma|notre"
/** "su hermana Marta" */
const ROLE_BEFORE = new RegExp(`(?:^|[^\\p{L}])(${OWNERS})\\s?(\\p{Ll}+),? $`, "iu")
/** "Marta, su hermana, …" / "Marta, la hermana de …"; not a list like "Marta, su hermana y …" */
const ROLE_AFTER = new RegExp(`^, (${OWNERS})\\s?(\\p{Ll}+)(?:[.;:]| de |, (?!(?:${OWNERS}|y|e|et)\\b))`, "iu")

const MAX_QUOTE_CHARS = 220
const isLetter = (c: string | undefined) => c !== undefined && /[\p{L}\p{M}]/u.test(c)

/** Every place `name` stands as a whole word. */
function occurrences(text: string, name: string): number[] {
  const found: number[] = []
  for (let at = text.indexOf(name); at !== -1; at = text.indexOf(name, at + name.length)) {
    if (!isLetter(text[at - 1]) && !isLetter(text[at + name.length])) found.push(at)
  }
  return found
}

/** "el señor Washburn", "los Washburn": could be anyone in the family, not just Sam Washburn. */
const isSharedSurname = (text: string, at: number) =>
  /(?:^|[^\p{L}])(?:señor(?:es|a|ita)?|sra?\.|mrs?\.?|miss|míster|monsieur|madame|mademoiselle|m\.|mme\.?|mlle\.?|los|las|les) $/iu.test(
    text.slice(Math.max(0, at - 14), at),
  )

/**
 * The full name that the word at `at` belongs to ("Octavio Nébel"). A capitalised word after it
 * counts even when it's too rare to be a known name: Georges Ardelle isn't Georges Andermatt.
 */
function fullNameAt(text: string, at: number, length: number, people: Set<string>) {
  let start = at
  let end = at + length
  for (;;) {
    const m = /([\p{L}\p{M}-]+) $/u.exec(text.slice(Math.max(0, start - 40), start))
    if (!m || !people.has(m[1]!)) break
    start -= m[0].length
  }
  for (;;) {
    const m = /^ ([\p{L}\p{M}-]+)/u.exec(text.slice(end, end + 40))
    if (!m || !isName(m[1]!)) break
    end += m[0].length
  }
  return { start, end, name: text.slice(start, end) }
}

/**
 * The one longer name this word nearly always belongs to when it isn't alone, if there is one.
 * It must be used often enough that it's plainly them: a "María" in a book that once mentions a
 * ship called the María Margarita is not María Margarita.
 */
function usualFullName(text: string, word: string, people: Set<string>): string | null {
  const counts = new Map<string, number>()
  let total = 0
  const all = occurrences(text, word)
  for (const at of all) {
    const { name } = fullNameAt(text, at, word.length, people)
    if (name === word) continue
    total++
    counts.set(name, (counts.get(name) ?? 0) + 1)
  }
  const [best] = [...counts].sort((a, b) => b[1] - a[1])
  return best && best[1] >= 2 && best[1] >= 0.9 * total && total >= 0.1 * all.length ? best[0] : null
}

const ABBREVIATION = /(?:^|[^\p{L}])(?:sr|sra|srta|dr|dra|d|dª|m|mr|mrs|mme|mlle|st|ud|vd)\.$/iu

function sentenceBounds(text: string, at: number): [number, number] {
  // "¿Marta? —preguntó Luis." is one sentence: a small letter after the mark carries it on.
  const isEnd = (i: number) =>
    (text[i] === "\n" && !/^\s*\p{Ll}/u.test(text.slice(i + 1, i + 5))) ||
    (/[.!?…]/.test(text[i]!) &&
      /^[»"”)]*(?:\s+(?![—–-]?\p{Ll})\S|\s*$)/u.test(text.slice(i + 1, i + 7)) &&
      !ABBREVIATION.test(text.slice(Math.max(0, i - 6), i + 1)))
  let start = at
  while (start > 0 && !isEnd(start - 1)) start--
  let end = at
  while (end < text.length && !isEnd(end)) end++
  while (end < text.length && /[.!?…»"”)]/.test(text[end]!)) end++
  return [start, end]
}

/** The sentence from `start` to `end`, shortened around the name at `at` when it's a long one. */
function quoteAround(text: string, at: number, [start, end]: [number, number]): string {
  while (start < at && /[\s»"”)]/.test(text[start]!)) start++
  let head = ""
  let tail = ""
  if (end - start > MAX_QUOTE_CHARS) {
    if (at - start > MAX_QUOTE_CHARS / 2) {
      start = text.indexOf(" ", at - MAX_QUOTE_CHARS / 2) + 1
      head = "…"
    }
    if (end - start > MAX_QUOTE_CHARS) {
      end = text.lastIndexOf(" ", start + MAX_QUOTE_CHARS)
      tail = "…"
    }
  }
  return head + text.slice(start, end).trim().replace(/\s+/g, " ") + tail
}

/** Splits a quote so the character's name, or any part of it, can be shown in bold. */
export function markName(quote: string, name: string): { text: string; isName: boolean }[] {
  const parts = new Set(name.split(" "))
  const pieces: { text: string; isName: boolean }[] = []
  for (const [text] of quote.matchAll(/[\p{L}\p{M}-]+|[^\p{L}\p{M}-]+/gu)) {
    const isName = parts.has(text)
    const last = pieces.at(-1)
    if (last?.isName === isName) last.text += text
    else pieces.push({ text, isName })
  }
  return pieces
}

/** Little words that share a chunk with a name: "a Marta", "con don Luis". */
const LEADING = set("a al de del con para y e o por don doña señor señora señorita à de d et avec pour monsieur madame mademoiselle")

/** The name inside a tapped chunk, or null when the chunk is about something else too. */
function nameInChunk(chunk: string, people: Set<string>): string | null {
  const words = clean(chunk).match(/\p{L}[\p{L}\p{M}-]*/gu) ?? []
  while (words.length > 1 && LEADING.has(words[0]!.toLowerCase())) words.shift()
  return words.length > 0 && words.every((w) => people.has(w)) ? words.join(" ") : null
}

/**
 * The card for a tapped chunk, or null when it isn't a person's name. `textBefore` is everything
 * from the start of the book up to the chunk; only the next word or two of `textAfter` is used,
 * to complete a full name split across chunks.
 */
export function findAutoCharacterCard(
  people: Set<string>,
  chunk: string,
  textBefore: string,
  textAfter = "",
): AutoCharacterCard | null {
  const tapped = nameInChunk(chunk, people)
  if (!tapped) return null

  const before = clean(textBefore)
  const tappedChunk = clean(chunk)
  const joined = before + tappedChunk + clean(textAfter.slice(0, 80))
  const tappedAt = before.length + tappedChunk.lastIndexOf(tapped.split(" ")[0]!)
  const here = fullNameAt(joined, tappedAt, tapped.length, people)
  const read = joined.slice(0, here.end)

  // "Nébel" alone is Octavio Nébel only if no other Nébel has turned up.
  const sharedSurname = isSharedSurname(joined, here.start)
  const name =
    here.name.includes(" ") || sharedSurname
      ? here.name
      : (usualFullName(read, here.name, people) ?? here.name)
  const parts = name.split(" ")
  const ownParts = parts.length > 1 && !sharedSurname ? parts.filter((p) => usualFullName(read, p, people) === name) : []

  // Mentions of the full name plus of any part that belongs to nobody else.
  const starts = new Set<number>()
  for (const at of occurrences(read, name)) starts.add(at)
  for (const part of ownParts) {
    for (const at of occurrences(read, part)) {
      const whole = fullNameAt(read, at, part.length, people)
      if (whole.name === name || (whole.name === part && !isSharedSurname(read, at))) starts.add(whole.start)
    }
  }
  const mentions = [...starts].sort((a, b) => a - b)

  const calledAs = new Map<string, { phrase: string; gloss: string; count: number }>()
  const companions = new Map<string, number>()
  for (const at of mentions) {
    const end = fullNameAt(read, at, 0, people).end || at
    const role =
      ROLE_BEFORE.exec(read.slice(Math.max(0, at - 40), at)) ?? ROLE_AFTER.exec(read.slice(end, end + 50))
    const gloss = role && ROLE_GLOSS[role[2]!.toLowerCase()]
    if (role && gloss) {
      const owner = role[1]!.toLowerCase()
      const phrase = `${owner}${owner.endsWith("'") ? "" : " "}${role[2]!.toLowerCase()}`
      const entry = calledAs.get(phrase) ?? { phrase, gloss: `${OWNER_GLOSS[owner]} ${gloss}`, count: 0 }
      entry.count++
      calledAs.set(phrase, entry)
    }
    const nearby = read.slice(Math.max(0, at - 150), end + 150)
    const seen = new Set<string>()
    for (const m of nearby.matchAll(/\p{Lu}[\p{L}\p{M}-]*(?: \p{Lu}[\p{L}\p{M}-]*)*/gu)) {
      const other = m[0].split(" ").filter((w) => people.has(w))
      if (other.length > 0 && !other.some((w) => parts.includes(w))) seen.add(other.join(" "))
    }
    for (const other of seen) companions.set(other, (companions.get(other) ?? 0) + 1)
  }

  const oftenWith: string[] = []
  for (const [other, count] of [...companions].sort((a, b) => b[1] - a[1])) {
    if (count < 3 || oftenWith.length === 3) break
    const words = other.split(" ")
    if (!oftenWith.some((o) => o.split(" ").some((w) => words.includes(w)))) oftenWith.push(other)
  }

  const [currentSentence] = sentenceBounds(joined, here.start)
  const timeline: Mention[] = []
  let covered = -1 // a sentence that says the name twice is one mention
  for (const at of mentions) {
    if (at >= currentSentence) break
    if (at < covered) continue
    const bounds = sentenceBounds(read, at)
    covered = bounds[1]
    timeline.push({ quote: quoteAround(read, at, bounds), at })
  }
  // Not a heading or a bare call ("¡Marta!").
  const saysSomething = (m: Mention) => m.quote.split(" ").length >= 3
  const first = timeline.slice(0, 5).findIndex(saysSomething)
  const latest = timeline.findLastIndex((m, i) => i > first && i >= timeline.length - 5 && saysSomething(m))
  // "Mi hija" and "mi hermana" for one person come from different speakers, so neither helps.
  const roles = [...calledAs.values()].sort((a, b) => b.count - a.count)
  const isMine = (r: { gloss: string }) => /^(?:my|our) /.test(r.gloss)
  const usableRoles = roles.filter(isMine).length > 1 ? roles.filter((r) => !isMine(r)) : roles

  return {
    auto: true,
    name,
    calledAs: usableRoles.slice(0, 3).map(({ phrase, gloss }) => ({ phrase, gloss })),
    mentions: mentions.length,
    oftenWith,
    timeline,
    first,
    latest: first === -1 ? -1 : latest,
  }
}
