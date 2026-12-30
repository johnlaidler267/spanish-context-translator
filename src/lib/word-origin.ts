import type { LearningLanguage } from "@/lib/storage/language-learning-preferences"

/**
 * Where a word comes from, in the dictionary's own words: Wiktionary's entry, looked up when asked
 * and cut down by plain rules. No AI touches it. Asked for origins, the AI made up about one in four.
 * Anything unclear (no entry, several origins, "probably") gives null, and nothing is shown.
 *
 * Wiktionary text is CC BY-SA 4.0: whatever shows it must link to the entry and name the license.
 */

export type WordOrigin = {
  /** "From Latin sobrīnus (“maternal cousin”)." */
  text: string
  /** An English word from the same root, when the entry names one: the part that helps it stick. */
  english: string | null
  url: string
}

/** Ways an entry's first sentence can start, and how to say each without the jargon. */
const OPENINGS: [RegExp, string][] = [
  [/^(?:Inherited|Derived) from /, "From "],
  [/^(?:Learned borrowing|Semi-learned borrowing|Borrowed|Borrowing) from /, "Borrowed from "],
  [/^Deverbal (?:from|of) /, "From the verb "],
  [/^Univerbation of /, "Joined up from "],
  [/^From /, "From "],
]
const UNSURE = /probabl|possibl|perhaps|uncertain|unknown|disputed|maybe|unclear|likely|theor|alternativel|\bor (?:from|else)\b|\?/i
const MAX_CHARS = 170

type Heading = "Spanish" | "French"
/** The entries are written in English, so there's nothing to show someone learning English. */
const HEADING: Partial<Record<LearningLanguage, Heading>> = { spanish: "Spanish", french: "French" }

/** One page covers every language that has the word; this is the part about ours. */
function sectionOf(entry: string, heading: Heading): string {
  return (entry.split(new RegExp(`^== ${heading} ==$`, "m"))[1] ?? "").split(/^== [^=]+ ==$/m)[0]
}

export function originFrom(entry: string, heading: Heading): Omit<WordOrigin, "url"> | null {
  const origins = [...sectionOf(entry, heading).matchAll(/^=== Etymology.*===\n([\s\S]*?)(?=^==|$(?![\s\S]))/gm)]
    .map((m) => m[1].trim())
    .filter((t) => t && !t.startsWith("See the etymology of"))
  // Two origins means two words spelled alike, and we can't tell which one was meant.
  if (origins.length !== 1 || UNSURE.test(origins[0])) return null
  const paragraph = origins[0].split("\n")[0]
  const sentence = paragraph.match(/^.+?[^.]\.(?=\s|$)/)?.[0] ?? paragraph
  const opening = OPENINGS.find(([start]) => start.test(sentence))
  if (!opening) return null
  const text = sentence
    .replace(opening[0], opening[1])
    // The reconstructed languages behind Latin help nobody remember a word.
    .replace(/,? (?:ultimately |itself )?(?:from|of) Proto-.*$/, "")
    .replace(/[.,;\s]*$/, ".")
  if (text.length > MAX_CHARS || text.split("(").length !== text.split(")").length) return null
  const relatives = paragraph.match(/(?:^|\. )Cognate (?:with|to) ([^.]*)/)?.[1]
  const english = relatives?.match(/\bEnglish (\p{Ll}+)/u)?.[1] ?? null
  // "From Latin solum" on its own is true but no help. It takes a meaning or an English word to hold on to.
  return english || text.includes("“") ? { text, english } : null
}

/** The dictionary form an inflected word points to ("sumó" to "sumar"), if it's only one. */
export function lemmaFrom(entry: string, heading: Heading): string | null {
  const lemmas = [...sectionOf(entry, heading).matchAll(/^.*\b(?:plural|singular|participle|indicative|subjunctive|imperative|gerund) of (\p{L}+)(?=$|[\s:.,;])/gmu)]
  const unique = new Set(lemmas.map((m) => m[1]))
  return unique.size === 1 ? [...unique][0] : null
}

const TIMEOUT_MS = 6000

/** An entry's plain text, "" when there's no such page. */
async function fetchEntry(title: string): Promise<string> {
  const query = new URLSearchParams({
    action: "query",
    prop: "extracts",
    explaintext: "1",
    format: "json",
    formatversion: "2",
    origin: "*",
    titles: title,
  })
  const res = await fetch(`https://en.wiktionary.org/w/api.php?${query}`, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  if (!res.ok) throw new Error(`Wiktionary HTTP ${res.status}`)
  const data = (await res.json()) as { query?: { pages?: Array<{ extract?: string }> } }
  return data.query?.pages?.[0]?.extract ?? ""
}

/** Null when the dictionary has nothing clear and useful. Throws when it can't be reached. */
export async function lookUpOrigin(word: string, learning: LearningLanguage): Promise<WordOrigin | null> {
  const heading = HEADING[learning]
  const title = word.trim().toLowerCase()
  if (!heading || !title) return null
  const at = (page: string, entry: string): WordOrigin | null => {
    const origin = originFrom(entry, heading)
    return origin && { ...origin, url: `https://en.wiktionary.org/wiki/${encodeURIComponent(page)}#${heading}` }
  }
  const entry = await fetchEntry(title)
  const own = at(title, entry)
  // Its own origin, even one we won't show, is the answer: only a bare inflected form is looked up again.
  if (own || /^=== Etymology/m.test(sectionOf(entry, heading))) return own
  const lemma = lemmaFrom(entry, heading) ?? (heading === "Spanish" ? title.match(/^(\p{L}+[aei]r)se$/u)?.[1] : undefined)
  return lemma ? at(lemma, await fetchEntry(lemma)) : null
}
