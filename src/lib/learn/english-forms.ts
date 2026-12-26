/**
 * The drill header's English, put in the tense being asked for: tomar in the present perfect
 * reads "have taken, have drunk", not "to take, to drink". It reminds the reader what the tense
 * means without touching the Spanish answer.
 *
 * Built by rule from each verb's dictionary meaning, plus two short tables: irregular English
 * verbs, and Spanish verbs whose meaning shifts in a tense (supe is "found out", not "knew").
 */
import type { Person, TenseId } from "@/lib/learn/conjugation"
import { DRILL_VERB_MEANING } from "@/lib/learn/drill-content"
import type { DrillItem } from "@/lib/learn/drill-round"

/** past, past participle, -ing. Anything not listed is regular. */
const IRREGULAR: Record<string, [string, string, string]> = {
  be: ["was", "been", "being"],
  have: ["had", "had", "having"],
  do: ["did", "done", "doing"],
  make: ["made", "made", "making"],
  go: ["went", "gone", "going"],
  say: ["said", "said", "saying"],
  give: ["gave", "given", "giving"],
  see: ["saw", "seen", "seeing"],
  know: ["knew", "known", "knowing"],
  put: ["put", "put", "putting"],
  speak: ["spoke", "spoken", "speaking"],
  wear: ["wore", "worn", "wearing"],
  leave: ["left", "left", "leaving"],
  let: ["let", "let", "letting"],
  keep: ["kept", "kept", "keeping"],
  find: ["found", "found", "finding"],
  come: ["came", "come", "coming"],
  think: ["thought", "thought", "thinking"],
  take: ["took", "taken", "taking"],
  drink: ["drank", "drunk", "drinking"],
  feel: ["felt", "felt", "feeling"],
  tell: ["told", "told", "telling"],
  begin: ["began", "begun", "beginning"],
  write: ["wrote", "written", "writing"],
  lose: ["lost", "lost", "losing"],
  understand: ["understood", "understood", "understanding"],
  sleep: ["slept", "slept", "sleeping"],
  bring: ["brought", "brought", "bringing"],
  eat: ["ate", "eaten", "eating"],
  read: ["read", "read", "reading"],
}

/** English doesn't put these in the -ing form ("was knowing"), so their imperfect is the plain past. */
const STATIVE = new Set(["be", "have", "know", "want", "owe", "seem", "believe", "understand", "remember"])

/** Where the rule would teach the wrong meaning. */
const SPECIAL: Record<string, Partial<Record<TenseId, string>>> = {
  saber: { preterite: "found out, knew" },
  conocer: { preterite: "met, got to know" },
  querer: { preterite: "wanted, tried" },
  poder: { present: "can", preterite: "could, managed to", imperfect: "could, used to be able to", conditional: "could, would be able to" },
  deber: { conditional: "would owe, should" },
}

const SUBJECT: Record<Person, string> = { 0: "I", 1: "you", 2: "he/she", 3: "we", 4: "you", 5: "they" }

const isConsonantY = (v: string) => /[^aeiou]y$/.test(v)

function pastForms(verb: string): [string, string, string] {
  if (Object.hasOwn(IRREGULAR, verb)) return IRREGULAR[verb]
  const past = verb.endsWith("e") ? `${verb}d` : isConsonantY(verb) ? `${verb.slice(0, -1)}ied` : `${verb}ed`
  const ing = verb.endsWith("e") ? `${verb.slice(0, -1)}ing` : `${verb}ing`
  return [past, past, ing]
}

function presentForm(verb: string, person: Person): string {
  if (verb === "be") return person === 0 ? "am" : person === 2 ? "is" : "are"
  if (person !== 2) return verb
  if (verb === "have") return "has"
  if (isConsonantY(verb)) return `${verb.slice(0, -1)}ies`
  return /(s|x|z|ch|sh|o)$/.test(verb) ? `${verb}es` : `${verb}s`
}

/** One English verb ("look for") in a tense, without the words shared by the whole list. */
function inflect(phrase: string, tense: TenseId, person: Person): string {
  const [verb, ...rest] = phrase.split(" ")
  const tail = rest.length > 0 ? ` ${rest.join(" ")}` : ""
  const [past, participle, ing] = pastForms(verb)
  const was = person === 0 || person === 2 ? "was" : "were"
  const simplePast = (verb === "be" ? was : past) + tail
  switch (tense) {
    case "present":
      return presentForm(verb, person) + tail
    case "preterite":
      return simplePast
    case "imperfect":
      return STATIVE.has(verb) ? simplePast : `${was} ${ing}${tail}`
    case "perfect":
      return `${person === 2 ? "has" : "have"} ${participle}${tail}`
    case "future":
      return `will ${phrase}`
    case "conditional":
      return `would ${phrase}`
    case "impsubj":
      // "if I were", whatever the person.
      return verb === "be" ? `were${tail}` : simplePast
    case "subj":
    case "imperative":
      return phrase
  }
}

/** `verb`'s English meaning in a tense and person, or undefined for a verb outside the drill list. */
export function englishForm(verb: string, tense: TenseId, person: Person): string | undefined {
  const meaning = DRILL_VERB_MEANING[verb]
  if (!meaning) return undefined
  const special = SPECIAL[verb]?.[tense]
  if (special) return special

  // "to know (a fact)" -> ["know"] and " (a fact)"
  const [, list, note = ""] = meaning.match(/^(.*?)( \(.*\))?$/)!
  const phrases = list.split(", ").map((p) => p.replace(/^to /, ""))
  const inflected = phrases.map((p) => inflect(p, tense, person))
  const forms = inflected.join(", ")
  switch (tense) {
    case "imperfect":
      // The imperfect is either; a drill with no sentence can't say which.
      return `${inflected.join(" or ")}, used to ${phrases.join(" or ")}${note}`
    case "subj":
      return `that ${SUBJECT[person]} may ${forms}${note}`
    case "impsubj":
      return `if ${SUBJECT[person]} ${forms}${note}`
    case "imperative":
      return `${person === 3 ? "let's " : ""}${forms}!${note}`
    default:
      return forms + note
  }
}

/** A question's English. A sentence can carry its own where the general form would misread. */
export function drillEnglish(item: DrillItem): string | undefined {
  return (item.kind === "sentence" && item.english) || englishForm(item.verb, item.tense, item.person)
}
