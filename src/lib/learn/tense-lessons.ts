/**
 * The mini lesson behind a drill's tense label: when the action happens, and how the verb on
 * screen is put together. A tense with no entry here has no lesson yet, so its label stays plain text.
 *
 * The pieces are cut out of the real form in the verb table rather than assembled by rule, so a
 * lesson can't teach a form the drill would mark wrong.
 */
import { conjugate, type Person, type TenseId } from "@/lib/learn/conjugation"

export type TenseLesson = {
  /** What the tense says, in a few words. */
  title: string
  gist: string
  /** What the ending is added to, for a verb that follows the pattern. */
  rule: string
  endings: Record<Person, string>
  /** A second use worth knowing. Its verb isn't one of the drill verbs, so it never gives an answer away. */
  also: { text: string; es: string; en: string }
}

export const TENSE_LESSONS: Partial<Record<TenseId, TenseLesson>> = {
  future: {
    title: "It hasn't happened yet",
    gist: "English adds a word: “will.” Spanish adds an ending instead.",
    rule: "Keep the whole verb and add the ending.",
    endings: { 0: "é", 1: "ás", 2: "á", 3: "emos", 4: "éis", 5: "án" },
    also: { text: "Also for guessing about now", es: "Costará diez euros.", en: "It probably costs ten euros." },
  },
}

export type BuiltForm = {
  stem: string
  ending: string
  /** Set when the verb changes before the ending goes on: what happens to it, in plain words. */
  irregular?: string
}

/** How `verb` changes to make an irregular future stem: poder -> podr, tener -> tendr, hacer -> har. */
function stemChange(verb: string, stem: string): string {
  const vowel = verb.at(-2)!
  const root = verb.slice(0, -2)
  // querer has two e's; venir has only the one i.
  const which = root.includes(vowel) ? `last ${vowel}` : vowel
  if (stem === `${root}r`) return `drops its ${which}`
  if (stem === `${root}dr`) return `swaps its ${which} for a d`
  return "gets shorter"
}

/** `verb` in a lesson's tense, cut into the part that carries the meaning and the part that says who. */
export function buildForm(verb: string, tense: TenseId, person: Person): BuiltForm {
  const form = conjugate(verb, tense, person)
  const ending = TENSE_LESSONS[tense]?.endings[person]
  if (!ending || !form.endsWith(ending)) throw new Error(`No ${tense} breakdown for ${verb}`)
  const stem = form.slice(0, -ending.length)
  return { stem, ending, irregular: stem === verb ? undefined : stemChange(verb, stem) }
}
