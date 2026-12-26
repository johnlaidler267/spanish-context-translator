/**
 * The mini lesson behind a drill's tense label: what the tense says, and how the verb on screen is
 * put together in it.
 *
 * The pieces are cut out of the real form in the verb table rather than assembled by rule, so a
 * lesson can't teach a form the drill would mark wrong. The rules below only decide where to cut
 * and how to describe what changed (tense-lessons.test.ts pins those descriptions).
 *
 * In the explanations, `_word_` sets Spanish in italics.
 */
import { conjugate, drillPersons, stripAccents, type Person, type TenseId } from "@/lib/learn/conjugation"
import { DRILL_VERBS } from "@/lib/learn/drill-content"

export type TenseLesson = {
  /** What the tense says, in a few words. */
  title: string
  gist: string
  /** A second use or a tip. Its verb isn't one of the drill verbs, so it never gives an answer away. */
  also: { text: string; es: string; en: string }
}

export const TENSE_LESSONS: Record<TenseId, TenseLesson> = {
  present: {
    title: "It's true now, or it keeps happening",
    gist: "One form covers both “I live” and “I'm living.”",
    also: { text: "Also for plans coming up soon", es: "Mañana viajo a Lima.", en: "I'm traveling to Lima tomorrow." },
  },
  preterite: {
    title: "It happened, and it's over",
    gist: "A finished action: one point in the past.",
    also: { text: "Often with a finished time", es: "Ayer llovió.", en: "It rained yesterday." },
  },
  imperfect: {
    title: "It was going on",
    gist: "The past with no clear end: habits, background, “was doing.”",
    also: { text: "Also for setting the scene", es: "Llovía mucho.", en: "It was raining a lot." },
  },
  perfect: {
    title: "It happened, and it connects to now",
    gist: "Built like English: “have” plus “done.”",
    also: { text: "Latin America often uses the preterite instead", es: "Hoy cociné.", en: "I cooked today." },
  },
  future: {
    title: "It hasn't happened yet",
    gist: "English adds a word: “will.” Spanish adds an ending instead.",
    also: { text: "Also for guessing about now", es: "Costará diez euros.", en: "It probably costs ten euros." },
  },
  conditional: {
    title: "What would happen",
    gist: "English adds a word: “would.” Spanish adds an ending instead.",
    also: { text: "Also for asking politely", es: "¿Me ayudarías?", en: "Would you help me?" },
  },
  subj: {
    title: "A wish or a doubt, not a fact",
    gist: "It usually comes after que, when the first part is a hope, a doubt or a reaction.",
    also: { text: "Always after ojalá", es: "Ojalá ganen.", en: "I hope they win." },
  },
  impsubj: {
    title: "Imagine it were true",
    gist: "The “if” half of “if I had time, I would go.”",
    also: { text: "Also after como si (as if)", es: "Como si nevara.", en: "As if it were snowing." },
  },
  imperative: {
    title: "Telling someone to do it",
    gist: "The form depends on who you're talking to.",
    also: { text: "To say “don't,” use the subjunctive", es: "No corras.", en: "Don't run." },
  },
}

/** How an irregular verb's stem changes before the ending goes on: tener -> tendr-. */
export type StemChange = {
  /** The part of the verb that changes, and what it becomes. */
  from: string
  to: string
  /** The rest of the infinitive, dropped before adding an ending ("er"), or "" when none is. */
  dropped: string
  /** Verbs with the same kind change the same way. */
  kind: string
}

export type BuiltForm = {
  form: string
  /**
   * The form's two parts, in order: `verb` carries the meaning, `who` says who does it.
   * Null when the form has to be learned whole (soy, ten).
   */
  parts: { kind: "verb" | "who"; text: string }[] | null
  /** What this person's choice button shows: "-é", "he", or the whole form. */
  label: string
  irregular: boolean
  change?: StemChange
  /** How to get this form, in a sentence or two. */
  how: string
}

type Row = Partial<Record<Person, string[]>>
const row = (yo: string, tu: string, el: string, nosotros: string, ellos: string): Row => {
  const split = (s: string) => s.split("/")
  return { 0: split(yo), 1: split(tu), 2: split(el), 3: split(nosotros), 5: split(ellos) }
}

/** Endings by tense: the regular one first, then the ones irregular verbs use. */
const LIKE_AR = {
  present: row("o/oy", "as/ás", "a/á", "amos", "an/án"),
  preterite: row("é/i/e", "aste/iste", "ó/io/o", "amos/imos", "aron/ieron"),
  imperfect: row("aba", "abas", "aba", "ábamos", "aban"),
  subj: row("e/é", "es/és", "e/é", "emos", "en/én"),
}
const LIKE_ER = {
  present: row("o", "es", "e", "emos", "en"),
  preterite: row("í/i/e", "iste/íste", "ió/yó/io/o/e", "imos/ímos", "ieron/yeron/eron"),
  imperfect: row("ía/a", "ías/as", "ía/a", "íamos/amos", "ían/an"),
  subj: row("a", "as", "a", "amos", "an"),
}
const FUTURE = row("é", "ás", "á", "emos", "án")
const CONDITIONAL = row("ía", "ías", "ía", "íamos", "ían")
const IMPERFECT_SUBJUNCTIVE = row("ra", "ras", "ra", "ramos", "ran")

/** Forms that happen to end like a regular one but aren't built that way: eres, ve (from ir). */
const isWhole = (verb: string, tense: TenseId, person: Person) =>
  (verb === "ser" && tense === "present") || (verb === "ir" && tense === "imperative" && person === 1)

function endingsFor(verb: string, tense: TenseId, person: Person): string[] {
  if (tense === "future") return FUTURE[person]!
  if (tense === "conditional") return CONDITIONAL[person]!
  if (tense === "impsubj") return IMPERFECT_SUBJUNCTIVE[person]!
  const ar = verb.endsWith("ar")
  const table = ar ? LIKE_AR : LIKE_ER
  // Commands: tú borrows the present's él form, everyone else borrows the subjunctive.
  if (tense === "imperative") return person === 1 ? table.present[2]! : table.subj[person]!
  if (tense === "perfect") throw new Error("The perfect is built with haber, not an ending")
  // Ir's present (voy, vas, va) is built like dar's.
  if (tense === "present" && verb === "ir") return LIKE_AR.present[person]!
  if (tense === "present" && verb.endsWith("ir") && person === 3) return ["imos"]
  return table[tense][person]!
}

function replaceLast(s: string, from: string, to: string): string | null {
  const i = s.lastIndexOf(from)
  return i < 0 ? null : s.slice(0, i) + to + s.slice(i + from.length)
}

const VOWEL_CHANGES = [["e", "ie"], ["o", "ue"], ["e", "i"], ["o", "u"]]
/** Changes to the end of the stem: from, to, how to say it. */
const END_CHANGES: [string, string, string][] = [
  ["gu", "g", "the gu becomes g"],
  ["g", "gu", "the g becomes gu, to keep its hard sound"],
  ["c", "qu", "the c becomes qu, to keep its k sound"],
  ["c", "zc", "the c becomes zc"],
  ["c", "g", "the c becomes g"],
  ["z", "c", "the z becomes c"],
  ["", "g", "it adds a g"],
  ["", "ig", "it adds ig"],
]

/** What happened between a verb's plain stem and the one a form uses: "the o becomes ue". */
function describeStemChange(root: string, stem: string): string {
  const vowels = [{ stem: root, said: "" }]
  for (const [from, to] of VOWEL_CHANGES) {
    const changed = replaceLast(root, from, to)
    if (changed) vowels.push({ stem: changed, said: `the ${from} becomes ${to}` })
  }
  for (const v of vowels) {
    if (v.said && v.stem === stem) return v.said
    for (const [from, to, said] of END_CHANGES) {
      if (v.stem.endsWith(from) && v.stem.slice(0, v.stem.length - from.length) + to === stem) {
        return v.said ? `${v.said} and ${said}` : said
      }
    }
  }
  return "it uses a new stem"
}

/** The future and conditional start from the whole verb: poder -> podr, tener -> tendr, hacer -> har. */
function describeShortenedVerb(verb: string, stem: string): string {
  const vowel = verb.at(-2)!
  const root = verb.slice(0, -2)
  // querer has two e's; venir has only the one i.
  const which = root.includes(vowel) ? `last ${vowel}` : vowel
  if (stem === `${root}r`) return `it drops its ${which}`
  if (stem === `${root}dr`) return `it swaps its ${which} for a d`
  return "it gets shorter"
}

function describeEndingChange(regular: string, ending: string): string {
  if (ending === regular) return ""
  if (stripAccents(ending) === stripAccents(regular)) {
    return stripAccents(ending) === ending ? "The ending loses its accent." : "The ending takes an accent."
  }
  if (ending.startsWith("y")) return "Between two vowels, the ending's i becomes y."
  return "The ending is irregular."
}

function buildPerfect(verb: string, form: string): BuiltForm {
  const [helper, participle] = form.split(" ")
  const ending = verb.endsWith("ar") ? "ado" : "ido"
  const regular = verb.slice(0, -2) + ending
  const irregular = stripAccents(participle) !== regular
  let how = `_Haber_ says who. For the verb, swap -${verb.slice(-2)} for -${ending}.`
  if (irregular) how = `It has its own form instead of -${ending}. _Haber_ still says who.`
  else if (participle !== regular) how += " The í takes an accent."
  return {
    form,
    parts: [{ kind: "who", text: helper }, { kind: "verb", text: participle }],
    label: helper,
    irregular,
    change: irregular ? { from: verb, to: participle, dropped: "", kind: "own participle" } : undefined,
    how,
  }
}

const sentence = (s: string) => `${s[0].toUpperCase()}${s.slice(1)}.`

/** `verb` in a tense and person, cut into its parts, with how to get there. */
export function buildForm(verb: string, tense: TenseId, person: Person): BuiltForm {
  const form = conjugate(verb, tense, person)
  if (tense === "perfect") return buildPerfect(verb, form)

  const endings = endingsFor(verb, tense, person)
  const ending = isWhole(verb, tense, person) ? undefined : endings.find((e) => form.endsWith(e))
  if (!ending) {
    const how =
      tense === "imperative" ? `_${verb}_ has its own short command for tú.` : `_${verb}_ has its own form here, to learn by heart.`
    return { form, parts: null, label: form, irregular: true, how }
  }

  const stem = form.slice(0, -ending.length)
  const built = {
    form,
    parts: [{ kind: "verb" as const, text: stem }, { kind: "who" as const, text: ending }],
    label: `-${ending}`,
  }

  if (tense === "impsubj") {
    const past = conjugate(verb, "preterite", 5)
    const accent = person === 3 ? " Nosotros also gets an accent." : ""
    // It inherits whatever the preterite did: tuvieron -> tuviera.
    const { irregular, change } = buildForm(verb, "preterite", 5)
    return { ...built, irregular, change, how: `Take the ellos past, _${past}_, and swap -ron for the ending.${accent}` }
  }

  if (tense === "future" || tense === "conditional") {
    if (stem === verb) return { ...built, irregular: false, how: "Keep the whole verb and add the ending." }
    const said = describeShortenedVerb(verb, stem)
    return {
      ...built,
      irregular: true,
      change: { from: verb, to: stem, dropped: "", kind: said.replace(/its (last )?\w/, "a vowel") },
      how: `${sentence(said)} The endings stay the same.`,
    }
  }

  const root = verb.slice(0, -2)
  const endingNote = describeEndingChange(endings[0], ending)
  const subjunctive = tense === "subj" || (tense === "imperative" && person !== 1)
  if (stem !== root) {
    const yo = conjugate(verb, "present", 0)
    const kind = describeStemChange(root, stem)
    const said = subjunctive && yo === `${stem}o` ? `it starts from the present yo form, _${yo}_` : kind
    return {
      ...built,
      irregular: true,
      change: { from: root, to: stem, dropped: verb.slice(-2), kind },
      how: `${sentence(said)} ${endingNote}`.trim(),
    }
  }
  if (endingNote) return { ...built, irregular: true, how: endingNote }

  let how = `Drop -${verb.slice(-2)} and add the ending.`
  if (tense === "imperative") {
    how += person === 1 ? " It's the same as the present él form." : " It's the same as the subjunctive."
  } else if (tense === "subj") {
    how += verb.endsWith("ar") ? " -ar verbs switch to e." : ` -${verb.slice(-2)} verbs switch to a.`
  }
  return { ...built, irregular: false, how }
}

/** Whether a verb is irregular for anyone in this tense, so a regular form can say it's an exception. */
export function changesElsewhere(verb: string, tense: TenseId): boolean {
  return drillPersons(tense).some((p) => buildForm(verb, tense, p).irregular)
}

/** Up to three other drill verbs whose stem changes the same way, as [verb, new stem]: poner -> pondr-. */
export function verbsLikeIt(verb: string, tense: TenseId, person: Person): [string, string][] {
  const kind = buildForm(verb, tense, person).change?.kind
  if (!kind) return []
  return DRILL_VERBS.filter((v) => v.verb !== verb)
    .map((v) => [v.verb, buildForm(v.verb, tense, person).change] as const)
    .flatMap(([v, change]): [string, string][] => (change?.kind === kind ? [[v, change.to]] : []))
    .slice(0, 3)
}
