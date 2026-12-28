/**
 * Sentences for "Write it": read the English, write the Spanish.
 *
 * Each one is an exact quote from a Discover book (write-sentences.test.ts checks them against the
 * seeded text), cut into phrases like the reader cuts them. The nudges are written by hand, so
 * getting help never costs an AI call.
 */
export type WritePhrase = {
  en: string
  es: string
  /** First step of help. Left out for names and other phrases that don't need any. */
  nudge?: string
  /** Other wordings that are just as right. */
  also?: string[]
  /** The subject pronoun Spanish leaves out here. Writing it anyway is just as right. */
  who?: string
}

export type WriteSentence = {
  id: string
  book: string
  /** One line on what's going on, so "he" or "it" isn't a mystery. */
  setup: string
  phrases: WritePhrase[]
}

const ROSA = "El gato de la señora Rosa"
const TORTILLA = "La tortilla de la abuela"
const SELVA = "Cuentos de la selva"
const VENENO = "El Capitán Veneno"

const BUT: WritePhrase = { en: "but", es: "pero", nudge: "Four letters. One more r and it would be a dog." }

/** Easiest first: rounds work through the list in this order. */
export const WRITE_SENTENCES: WriteSentence[] = [
  {
    id: "familia-ocho",
    book: TORTILLA,
    setup: "Lucía is running out of time before dinner.",
    phrases: [
      { en: "The family", es: "La familia" },
      { en: "arrives", es: "llega", nudge: "The verb is llegar, in the present." },
      { en: "at eight.", es: "a las ocho.", nudge: "Spanish says “at the eight,” and the hours are feminine and plural." },
    ],
  },
  {
    id: "donde-hombre",
    book: SELVA,
    setup: "The stingrays hear that their friend is hurt.",
    phrases: [
      { en: "Where", es: "¿Dónde", nudge: "A question word, so it has an accent." },
      { en: "is", es: "está", nudge: "This is about where someone is, so it's estar and not ser." },
      { en: "the man?", es: "el hombre?", nudge: "The word starts with a silent h." },
    ],
  },
  {
    id: "sabado-supermercado",
    book: TORTILLA,
    setup: "Lucía needs ingredients for a birthday dinner.",
    phrases: [
      {
        en: "On Saturday morning,",
        es: "El sábado por la mañana,",
        nudge: "Spanish says “the Saturday by the morning.”",
        also: ["El sábado en la mañana", "El sábado a la mañana"],
      },
      { en: "Lucía", es: "Lucía" },
      {
        en: "goes to the supermarket.",
        es: "va al supermercado.",
        nudge: "The verb is ir. “To the” shrinks into one short word.",
        also: ["va al súper"],
      },
    ],
  },
  {
    id: "tranquilo-contento",
    book: ROSA,
    setup: "The missing cat turns up in a wooden box at the market.",
    phrases: [
      { en: "He's very calm", es: "Está muy tranquilo", nudge: "How he is right now, so it's estar and not ser.", also: ["Está muy calmado"], who: "él" },
      { en: "and", es: "y" },
      { en: "very happy.", es: "muy contento.", nudge: "The book uses a word close to “content.”", also: ["muy feliz", "feliz", "contento"] },
    ],
  },
  {
    id: "empieza-cocinar",
    book: TORTILLA,
    setup: "Lucía is back from the supermarket.",
    phrases: [
      { en: "At home,", es: "En casa,", nudge: "Spanish says “in house.” Two words." },
      { en: "Lucía", es: "Lucía" },
      {
        en: "starts to cook.",
        es: "empieza a cocinar.",
        nudge: "The verb is empezar, and its middle e changes to ie. It needs a small word before “cook.”",
        also: ["comienza a cocinar", "se pone a cocinar"],
      },
    ],
  },
  {
    id: "siempre-ventana",
    book: ROSA,
    setup: "Señora Rosa explains why she's worried about her cat.",
    phrases: [
      { en: "He's always", es: "Siempre está", nudge: "Where he is, so it's estar. “Always” goes first.", also: ["Está siempre", "Siempre él está"], who: "él" },
      { en: "at the window", es: "en la ventana", nudge: "Spanish says “in the window.”" },
      { en: "in the morning.", es: "por la mañana.", nudge: "Not en. Parts of the day take por.", also: ["en la mañana", "por las mañanas"] },
    ],
  },
  {
    id: "le-gusta-trabajo",
    book: TORTILLA,
    setup: "Meet Lucía. She works in an office in Madrid.",
    phrases: [
      { en: "She likes", es: "Le gusta", nudge: "Spanish turns it around: “to her it pleases.”", also: ["A ella le gusta"] },
      { en: "her job,", es: "su trabajo,", nudge: "“His” and “her” are the same little word.", also: ["su empleo"] },
      BUT,
      {
        en: "she doesn't much like",
        es: "no le gusta mucho",
        nudge: "The same “it pleases” pattern, with a no in front.",
        also: ["no le gusta demasiado"],
      },
      { en: "cooking.", es: "cocinar.", nudge: "English uses -ing. Spanish uses the plain verb." },
    ],
  },
  {
    id: "triste-llorar",
    book: TORTILLA,
    setup: "The omelet has just landed on the floor.",
    phrases: [
      { en: "Lucía", es: "Lucía" },
      { en: "is sad,", es: "está triste,", nudge: "A feeling right now, so it's estar and not ser." },
      BUT,
      { en: "she doesn't have time", es: "no tiene tiempo", nudge: "The verb is tener. “No” goes right before it.", who: "ella" },
      { en: "to cry.", es: "para llorar.", nudge: "Spanish says “for” and then the plain verb.", also: ["de llorar"] },
    ],
  },
  {
    id: "bonita-entera",
    book: TORTILLA,
    setup: "Lucía looks at her second omelet.",
    phrases: [
      {
        en: "It isn't very pretty,",
        es: "No es muy bonita,",
        nudge: "What it's like, so ser. An omelet is feminine: la tortilla.",
        also: ["No es muy linda"],
      },
      BUT,
      { en: "it's in one piece.", es: "está entera.", nudge: "The state it's in, so estar. The word is close to “entire.”" },
    ],
  },
  {
    id: "madre-no-sabia",
    book: SELVA,
    setup: "A young deer has been stung and can't see.",
    phrases: [
      { en: "The mother", es: "La madre", also: ["La mamá"] },
      {
        en: "didn't know",
        es: "no sabía",
        nudge: "The verb is saber. A state of mind in the past takes the imperfect.",
      },
      { en: "what to do.", es: "qué hacer.", nudge: "Just “what” and the plain verb, with an accent on “what.”" },
    ],
  },
  {
    id: "te-voy-a-comer",
    book: SELVA,
    setup: "A snake finds a bee sheltering in its hole.",
    phrases: [
      {
        en: "I'm going to eat you,",
        es: "Te voy a comer,",
        nudge: "Ir + a + the plain verb. The small word for “you” can go before all of it.",
        also: ["Voy a comerte", "Yo te voy a comer"],
      },
      { en: "bee.", es: "abeja.", nudge: "It starts with a and ends with a." },
    ],
  },
  {
    id: "no-habia-pescados",
    book: SELVA,
    setup: "A steamboat has scared off everything in the river.",
    phrases: [
      { en: "There were no more", es: "No había más", nudge: "“There is” is hay. This is its past, the same for one or many.", also: ["Ya no había más", "Ya no había"] },
      { en: "fish.", es: "pescados.", nudge: "The book uses the word for fish on a plate, in the plural.", also: ["peces"] },
    ],
  },
  {
    id: "nada-que-comer",
    book: SELVA,
    setup: "The old alligator breaks the news to the others.",
    phrases: [
      { en: "We have nothing left", es: "Ya no tenemos nada", nudge: "Spanish says “now we don't have nothing.” Two negatives are fine.", also: ["No nos queda nada", "Ya no nos queda nada"], who: "nosotros" },
      { en: "to eat.", es: "que comer.", nudge: "Spanish says “that” here, then the plain verb.", also: ["para comer"] },
    ],
  },
  {
    id: "gato-de-la-calle",
    book: ROSA,
    setup: "The fishmonger explains why he's been feeding the cat.",
    phrases: [
      {
        en: "I thought",
        es: "Pensaba",
        nudge: "The verb is pensar. What was on his mind at the time takes the imperfect.",
        also: ["Yo pensaba", "Pensé", "Creía", "Yo creía"],
      },
      { en: "he was", es: "que era", nudge: "Spanish needs “that” here. What he is, so ser.", also: ["que él era"] },
      { en: "a street cat.", es: "un gato de la calle.", nudge: "Spanish says “a cat of the street.”", also: ["un gato callejero"] },
    ],
  },
  {
    id: "cunada-lechuza",
    book: SELVA,
    setup: "The flamingos want striped stockings. An owl has an idea.",
    phrases: [
      { en: "My sister-in-law,", es: "Mi cuñada,", nudge: "One word, with an ñ. Your brother-in-law would be your cuñado." },
      { en: "the owl,", es: "la lechuza,", nudge: "This is the barn owl. It starts like leche.", also: ["el búho"] },
      { en: "has stockings like that.", es: "tiene medias así.", nudge: "“Like that” is one short word, at the end." },
    ],
  },
  {
    id: "tortuga-tan-grande",
    book: SELVA,
    setup: "A mouse meets the giant tortoise.",
    phrases: [
      { en: "I've never seen", es: "Nunca he visto", nudge: "Haber + the past form of ver, which is irregular.", also: ["Yo nunca he visto", "No he visto nunca", "Nunca vi", "Jamás he visto"] },
      { en: "such a big tortoise.", es: "una tortuga tan grande.", nudge: "Spanish says “a tortoise so big.”" },
    ],
  },
  {
    id: "tortuga-sano",
    book: SELVA,
    setup: "A man has been nursing a wounded tortoise.",
    phrases: [
      { en: "The tortoise", es: "La tortuga" },
      {
        en: "got better",
        es: "sanó",
        nudge: "One verb, sanar. It's over and done, so preterite.",
        also: ["se curó", "se recuperó", "mejoró", "se mejoró"],
      },
      { en: "at last.", es: "por fin.", nudge: "Two short words. The second one looks like the end of a film.", also: ["al fin", "finalmente"] },
    ],
  },
  {
    id: "pescado-y-duerme",
    book: ROSA,
    setup: "What the cat gets up to every Monday, says the fishmonger.",
    phrases: [
      { en: "I give him", es: "Le doy", nudge: "The verb is dar. “To him” goes in front of it.", who: "yo" },
      { en: "a bit of fish", es: "un poco de pescado" },
      { en: "and then", es: "y después", nudge: "Spanish says “and afterwards.”", also: ["y luego", "y entonces"] },
      { en: "he sleeps here", es: "duerme aquí", nudge: "The verb is dormir, and its o changes to ue.", who: "él" },
      { en: "all morning.", es: "toda la mañana.", nudge: "Spanish says “all the morning.”" },
    ],
  },
  {
    id: "vivira-aqui",
    book: VENENO,
    setup: "A gruff captain lays down the rules, very politely.",
    phrases: [
      { en: "You will live here,", es: "Usted vivirá aquí,", nudge: "A formal “you,” and the future: the ending goes on the whole verb.", also: ["Vivirá aquí", "Usted va a vivir aquí"] },
      { en: "and I", es: "y yo" },
      { en: "in my own house.", es: "en mi casa.", nudge: "Spanish just says “in my house.”", also: ["en mi propia casa"] },
    ],
  },
  {
    id: "peleado-tigre",
    book: SELVA,
    setup: "A fox runs up with news about a man.",
    phrases: [
      { en: "He has fought", es: "¡Ha peleado", nudge: "Haber + the past form of pelear.", also: ["Ha luchado"], who: "él" },
      { en: "a tiger!", es: "con un tigre!", nudge: "Spanish fights “with” someone.", also: ["contra un tigre"] },
    ],
  },
  {
    id: "no-pudo-levantarse",
    book: SELVA,
    setup: "Now it's the man who has fallen ill.",
    phrases: [
      { en: "After that", es: "Después", nudge: "One word, with an accent.", also: ["Después de eso", "Luego"] },
      { en: "he couldn't get up", es: "no pudo levantarse", nudge: "Poder in the preterite, then levantar with -se on the end.", also: ["no se pudo levantar"], who: "él" },
      { en: "anymore.", es: "más.", nudge: "Spanish just says “more.”" },
    ],
  },
  {
    id: "cansados-playa",
    book: SELVA,
    setup: "The alligators have spent the whole day building a dam.",
    phrases: [
      { en: "And since", es: "Y como", nudge: "Spanish says “and as.”", also: ["Y ya que", "Y puesto que"] },
      { en: "they were very tired,", es: "estaban muy cansados,", nudge: "How they were feeling: estar, in the imperfect.", who: "ellos" },
      { en: "they lay down to sleep", es: "se acostaron a dormir", nudge: "The verb is acostarse. One finished action, so preterite.", also: ["se echaron a dormir", "se tumbaron a dormir"] },
      { en: "on the beach.", es: "en la playa." },
    ],
  },
  {
    id: "moriremos-de-hambre",
    book: SELVA,
    setup: "The alligators ask the great Surubí for help.",
    phrases: [
      { en: "The fish", es: "Los pescados", nudge: "More than one of them.", also: ["Los peces"] },
      { en: "have gone,", es: "se han ido,", nudge: "The verb is irse, “to go away.” Haber + the past form.", also: ["se fueron"] },
      { en: "and we will starve.", es: "y nos moriremos de hambre.", nudge: "Spanish says “we'll die of hunger.”", also: ["y moriremos de hambre", "y nos vamos a morir de hambre", "y vamos a morir de hambre"] },
    ],
  },
  {
    id: "cosa-que-nadie-hace",
    book: SELVA,
    setup: "The bee has one trick the snake can't match.",
    phrases: [
      { en: "I can't do that,", es: "Yo no puedo hacer eso;", nudge: "Poder + the plain verb. Its o changes to ue.", also: ["No puedo hacer eso", "No puedo hacerlo"] },
      BUT,
      { en: "I do something", es: "hago una cosa", nudge: "The verb is hacer, irregular for yo. The book says “a thing.”", also: ["hago algo", "yo hago algo", "yo hago una cosa"] },
      { en: "nobody else does.", es: "que no hace nadie.", nudge: "Spanish says “that doesn't do nobody.”", also: ["que nadie hace", "que nadie más hace", "que no hace nadie más"] },
    ],
  },
]

/** Every wording of a phrase that counts as right, the book's first. */
export function wordingsOf(p: WritePhrase): string[] {
  const all = [p.es, ...(p.also ?? [])]
  return p.who ? [...all, ...all.map((w) => `${p.who} ${w}`)] : all
}

export const quoteOf = (s: WriteSentence) => s.phrases.map((p) => p.es).join(" ")
export const englishOf = (s: WriteSentence) => s.phrases.map((p) => p.en).join(" ")

export const WRITE_ROUND_SIZE = 5

/** The next round: sentences not written yet, in order; once all are done, the oldest ones again. */
export function pickWriteRound(done: string[], size = WRITE_ROUND_SIZE): WriteSentence[] {
  const fresh = WRITE_SENTENCES.filter((s) => !done.includes(s.id))
  const again = done.map((id) => WRITE_SENTENCES.find((s) => s.id === id)).filter((s): s is WriteSentence => s != null)
  return [...fresh, ...again].slice(0, size)
}

/** The sentence shown once the free round is used up; the locked page works through this same one. */
export const WRITE_EXAMPLE = WRITE_SENTENCES.find((s) => s.id === "bonita-entera")!
