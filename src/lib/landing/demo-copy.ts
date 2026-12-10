/**
 * Text around the first-visit demo (landing hero + demo controls), in the reader's own language:
 * English for Spanish/French learners, Spanish or French for English learners.
 */

import type {
  LanguageLearningPreferences,
  LearningLanguage,
  NativeLanguage,
} from "@/lib/storage/language-learning-preferences"
import type { DemoLevel } from "@/lib/landing/demo-passages"

export interface DemoCopy {
  /** HTML lang attribute for this copy. */
  lang: string
  languageName: Record<LearningLanguage, string>
  /** "For Spanish learners" — eyebrow, before the desktop/mobile tails. Given every language
   *  the demo offers when they're all equally the visitor's pick ("Spanish or French"). */
  eyebrow: (languages: LearningLanguage[]) => string
  eyebrowDesktopTail: string
  eyebrowMobileTail: string
  /** "Read real Spanish." / "Read real Spanish or French." (see eyebrow) */
  readReal: (languages: LearningLanguage[]) => string
  hoverVerb: string
  tapVerb: string
  /** "to see what it means" (follows the verb), then ", and why" on desktop. */
  seeMeaning: string
  andWhy: string
  sub: (language: LearningLanguage) => string
  freeNote: string
  /** Composer placeholder under the demo: "Paste your own Spanish…" */
  pasteOwn: (language: LearningLanguage) => string
  tryIt: string
  languageGroup: string
  levelGroup: string
  levels: Record<DemoLevel, string>
  /** Phone reveal card under the demo: "Literally" / "Really" rows. */
  literally: string
  really: string
  /** Mini-game score: "1 of 4 hidden meanings found", then the all-found line. */
  found: (n: number, total: number) => string
  allFound: (total: number) => string
}

const ENGLISH: DemoCopy = {
  lang: "en",
  languageName: { spanish: "Spanish", french: "French", english: "English" },
  eyebrow: (ls) => `For ${ls.map((l) => ENGLISH.languageName[l]).join(" & ")} learners`,
  eyebrowDesktopTail: ", from first sentences to full novels",
  eyebrowMobileTail: ", any level",
  readReal: (ls) => `Read real ${ls.map((l) => ENGLISH.languageName[l]).join(" or ")}.`,
  hoverVerb: "Hover any phrase",
  tapVerb: "Slide over any phrase",
  seeMeaning: "to see what it means",
  andWhy: ", and why",
  sub: (l) => {
    const name = ENGLISH.languageName[l]
    return `Not a word-by-word translation. LexaLens breaks each sentence into the chunks ${name} speakers actually think in, so you keep reading in ${name}.`
  },
  freeNote: "Free · No account needed",
  pasteOwn: (l) => `Paste your own ${ENGLISH.languageName[l]}…`,
  tryIt: "Try it",
  literally: "Literally",
  really: "Really",
  found: (n, total) => `${n} of ${total} hidden meanings found`,
  allFound: (total) => `${total === 2 ? "Both" : `All ${total}`} found! Now try a real story`,
  languageGroup: "Language",
  levelGroup: "Level",
  levels: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
}

const SPANISH: DemoCopy = {
  lang: "es",
  languageName: { spanish: "español", french: "francés", english: "inglés" },
  eyebrow: (ls) => `Para quienes aprenden ${ls.map((l) => SPANISH.languageName[l]).join(" o ")}`,
  eyebrowDesktopTail: ", de las primeras frases a novelas enteras",
  eyebrowMobileTail: ", cualquier nivel",
  readReal: (ls) => `Lee ${ls.map((l) => SPANISH.languageName[l]).join(" o ")} de verdad.`,
  hoverVerb: "Pasa el cursor por una frase",
  tapVerb: "Desliza el dedo por una frase",
  seeMeaning: "para ver qué significa",
  andWhy: " y por qué",
  sub: (l) => {
    const name = SPANISH.languageName[l]
    return `No es una traducción palabra por palabra. LexaLens divide cada oración en los bloques con los que piensa quien habla ${name}, para que sigas leyendo en ${name}.`
  },
  freeNote: "Gratis · Sin crear cuenta",
  pasteOwn: (l) => `Pega tu propio texto en ${SPANISH.languageName[l]}…`,
  tryIt: "Pruébalo",
  literally: "Literal",
  really: "En realidad",
  found: (n, total) => `${n} de ${total} sentidos ocultos encontrados`,
  allFound: (total) => `¡Los ${total === 2 ? "dos" : total} encontrados! Ahora prueba una historia`,
  languageGroup: "Idioma",
  levelGroup: "Nivel",
  levels: { beginner: "Principiante", intermediate: "Intermedio", advanced: "Avanzado" },
}

const FRENCH: DemoCopy = {
  lang: "fr",
  languageName: { spanish: "espagnol", french: "français", english: "anglais" },
  eyebrow: (ls) =>
    `Pour celles et ceux qui apprennent ${ls
      .map((l) => ({ english: "l'anglais", spanish: "l'espagnol", french: "le français" })[l])
      .join(" ou ")}`,
  eyebrowDesktopTail: ", des premières phrases aux romans entiers",
  eyebrowMobileTail: ", tous niveaux",
  readReal: (ls) => `Lisez du vrai ${ls.map((l) => FRENCH.languageName[l]).join(" ou du vrai ")}.`,
  hoverVerb: "Survolez une expression",
  tapVerb: "Glissez le doigt sur une expression",
  seeMeaning: "pour voir ce qu'elle veut dire",
  andWhy: ", et pourquoi",
  sub: (l) => {
    const name = FRENCH.languageName[l]
    return `Pas une traduction mot à mot. LexaLens découpe chaque phrase en blocs, tels que les pense quelqu'un qui parle ${name}, pour que vous continuiez à lire en ${name}.`
  },
  freeNote: "Gratuit · Sans compte",
  pasteOwn: (l) => `Collez votre propre texte en ${FRENCH.languageName[l]}…`,
  tryIt: "Essayez",
  literally: "Littéral",
  really: "En vrai",
  found: (n, total) => `${n} sur ${total} sens cachés trouvés`,
  allFound: (total) => `Les ${total === 2 ? "deux" : total} trouvés ! Essayez une vraie histoire`,
  languageGroup: "Langue",
  levelGroup: "Niveau",
  levels: { beginner: "Débutant", intermediate: "Intermédiaire", advanced: "Avancé" },
}

const COPY: Record<NativeLanguage, DemoCopy> = { english: ENGLISH, spanish: SPANISH, french: FRENCH }

/** The reader's own language is the one their explanations come in. */
export function demoCopyFor(prefs: LanguageLearningPreferences): DemoCopy {
  return COPY[prefs.native]
}

/**
 * The languages the hero headline names: both demo languages when the visitor could equally
 * want either (an English speaker choosing Spanish or French) -- naming only the selected one
 * read as "Spanish only" -- otherwise just the selected one (a Spanish speaker's English demo).
 */
export function headlineLanguages(
  options: LanguageLearningPreferences[],
  selected: LearningLanguage,
): LearningLanguage[] {
  const sameNative = options.length > 1 && options.every((o) => o.native === options[0].native)
  return sameNative ? options.map((o) => o.learning) : [selected]
}

/**
 * The demo's two language buttons. An English-speaking visitor picks Spanish or French. A
 * Spanish- or French-speaking one (by their choice so far, or their browser's language) gets
 * English, plus their own language for learners who set their phone to it for practice.
 */
export function demoLanguageOptions(
  prefs: LanguageLearningPreferences,
  browserNative: NativeLanguage,
): LanguageLearningPreferences[] {
  const visitor = prefs.learning === "english" ? prefs.native : browserNative
  if (visitor === "english") {
    return [
      { learning: "spanish", native: "english" },
      { learning: "french", native: "english" },
    ]
  }
  return [
    { learning: "english", native: visitor },
    { learning: visitor, native: "english" },
  ]
}
