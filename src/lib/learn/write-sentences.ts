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
  /** What's going on, for the AI check only. Readers skipped it, so the English has to stand alone. */
  context: string
  phrases: WritePhrase[]
}

const ROSA = "El gato de la señora Rosa"
const TORTILLA = "La tortilla de la abuela"
const SELVA = "Cuentos de la selva"
const VENENO = "El Capitán Veneno"
const ORO = "La Edad de Oro"
const PLATERO = "Platero y yo"
const QUIROGA = "Cuentos de amor, de locura y de muerte"

const BUT: WritePhrase = { en: "but", es: "pero", nudge: "Four letters. One more r and it would be a dog." }

/** Rounds work through the list in this order, starting with the easiest. */
export const WRITE_SENTENCES: WriteSentence[] = [
  {
    id: "familia-ocho",
    book: TORTILLA,
    context: "Lucía is running out of time before dinner.",
    phrases: [
      { en: "The family", es: "La familia" },
      { en: "arrives", es: "llega", nudge: "The verb is llegar, in the present." },
      { en: "at eight.", es: "a las ocho.", nudge: "Spanish says “at the eight,” and the hours are feminine and plural." },
    ],
  },
  {
    id: "donde-hombre",
    book: SELVA,
    context: "The stingrays hear that their friend is hurt.",
    phrases: [
      { en: "Where", es: "¿Dónde", nudge: "A question word, so it has an accent." },
      { en: "is", es: "está", nudge: "This is about where someone is, so it's estar and not ser." },
      { en: "the man?", es: "el hombre?", nudge: "The word starts with a silent h." },
    ],
  },
  {
    id: "sabado-supermercado",
    book: TORTILLA,
    context: "Lucía needs ingredients for a birthday dinner.",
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
    context: "The missing cat turns up in a wooden box at the market.",
    phrases: [
      { en: "He's very calm", es: "Está muy tranquilo", nudge: "How he is right now, so it's estar and not ser.", also: ["Está muy calmado"], who: "él" },
      { en: "and", es: "y" },
      { en: "very happy.", es: "muy contento.", nudge: "The book uses a word close to “content.”", also: ["muy feliz", "feliz", "contento"] },
    ],
  },
  {
    id: "empieza-cocinar",
    book: TORTILLA,
    context: "Lucía is back from the supermarket.",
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
    context: "Señora Rosa explains why she's worried about her cat.",
    phrases: [
      { en: "He's always", es: "Siempre está", nudge: "Where he is, so it's estar. “Always” goes first.", also: ["Está siempre", "Siempre él está"], who: "él" },
      { en: "at the window", es: "en la ventana", nudge: "Spanish says “in the window.”" },
      { en: "in the morning.", es: "por la mañana.", nudge: "Not en. Parts of the day take por.", also: ["en la mañana", "por las mañanas"] },
    ],
  },
  {
    id: "le-gusta-trabajo",
    book: TORTILLA,
    context: "Meet Lucía. She works in an office in Madrid.",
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
    context: "The omelet has just landed on the floor.",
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
    context: "Lucía looks at her second omelet.",
    phrases: [
      {
        en: "It (the omelet) isn't very pretty,",
        es: "No es muy bonita,",
        nudge: "What it's like, so ser. An omelet is feminine: la tortilla.",
        also: ["No es muy linda", "La tortilla no es muy bonita", "La tortilla no es muy linda"],
      },
      BUT,
      { en: "it's in one piece.", es: "está entera.", nudge: "The state it's in, so estar. The word is close to “entire.”" },
    ],
  },
  {
    id: "madre-no-sabia",
    book: SELVA,
    context: "A young deer has been stung and can't see.",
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
    context: "A snake finds a bee sheltering in its hole.",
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
    context: "A steamboat has scared off everything in the river.",
    phrases: [
      { en: "There were no more", es: "No había más", nudge: "“There is” is hay. This is its past, the same for one or many.", also: ["Ya no había más", "Ya no había"] },
      { en: "fish.", es: "pescados.", nudge: "The book uses the word for fish on a plate, in the plural.", also: ["peces"] },
    ],
  },
  {
    id: "nada-que-comer",
    book: SELVA,
    context: "The old alligator breaks the news to the others.",
    phrases: [
      { en: "We have nothing left", es: "Ya no tenemos nada", nudge: "Spanish says “now we don't have nothing.” Two negatives are fine.", also: ["No nos queda nada", "Ya no nos queda nada"], who: "nosotros" },
      { en: "to eat.", es: "que comer.", nudge: "Spanish says “that” here, then the plain verb.", also: ["para comer"] },
    ],
  },
  {
    id: "gato-de-la-calle",
    book: ROSA,
    context: "The fishmonger explains why he's been feeding the cat.",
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
    context: "The flamingos want striped stockings. An owl has an idea.",
    phrases: [
      { en: "My sister-in-law,", es: "Mi cuñada,", nudge: "One word, with an ñ. Your brother-in-law would be your cuñado." },
      { en: "the owl,", es: "la lechuza,", nudge: "This is the barn owl. It starts like leche.", also: ["el búho"] },
      { en: "has stockings like that.", es: "tiene medias así.", nudge: "“Like that” is one short word, at the end." },
    ],
  },
  {
    id: "tortuga-tan-grande",
    book: SELVA,
    context: "A mouse meets the giant tortoise.",
    phrases: [
      { en: "I've never seen", es: "Nunca he visto", nudge: "Haber + the past form of ver, which is irregular.", also: ["Yo nunca he visto", "No he visto nunca", "Nunca vi", "Jamás he visto"] },
      { en: "such a big tortoise.", es: "una tortuga tan grande.", nudge: "Spanish says “a tortoise so big.”" },
    ],
  },
  {
    id: "tortuga-sano",
    book: SELVA,
    context: "A man has been nursing a wounded tortoise.",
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
    context: "What the cat gets up to every Monday, says the fishmonger.",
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
    context: "A gruff captain lays down the rules, very politely.",
    phrases: [
      { en: "You will live here,", es: "Usted vivirá aquí,", nudge: "A formal “you,” and the future: the ending goes on the whole verb.", also: ["Vivirá aquí", "Usted va a vivir aquí", "Vivirás aquí", "Tú vivirás aquí", "Vas a vivir aquí"] },
      { en: "and I", es: "y yo" },
      { en: "in my own house.", es: "en mi casa.", nudge: "Spanish just says “in my house.”", also: ["en mi propia casa"] },
    ],
  },
  {
    id: "peleado-tigre",
    book: SELVA,
    context: "A fox runs up with news about a man.",
    phrases: [
      { en: "He has fought", es: "¡Ha peleado", nudge: "Haber + the past form of pelear.", also: ["Ha luchado"], who: "él" },
      { en: "a tiger!", es: "con un tigre!", nudge: "Spanish fights “with” someone.", also: ["contra un tigre"] },
    ],
  },
  {
    id: "no-pudo-levantarse",
    book: SELVA,
    context: "Now it's the man who has fallen ill.",
    phrases: [
      { en: "After that", es: "Después", nudge: "One word, with an accent.", also: ["Después de eso", "Luego"] },
      { en: "he couldn't get up", es: "no pudo levantarse", nudge: "Poder in the preterite, then levantar with -se on the end.", also: ["no se pudo levantar"], who: "él" },
      { en: "anymore.", es: "más.", nudge: "Spanish just says “more.”" },
    ],
  },
  {
    id: "cansados-playa",
    book: SELVA,
    context: "The alligators have spent the whole day building a dam.",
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
    context: "The alligators ask the great Surubí for help.",
    phrases: [
      { en: "The fish", es: "Los pescados", nudge: "More than one of them.", also: ["Los peces"] },
      { en: "have gone,", es: "se han ido,", nudge: "The verb is irse, “to go away.” Haber + the past form.", also: ["se fueron"] },
      { en: "and we will starve.", es: "y nos moriremos de hambre.", nudge: "Spanish says “we'll die of hunger.”", also: ["y moriremos de hambre", "y nos vamos a morir de hambre", "y vamos a morir de hambre"] },
    ],
  },
  {
    id: "cosa-que-nadie-hace",
    book: SELVA,
    context: "The bee has one trick the snake can't match.",
    phrases: [
      { en: "I can't do that,", es: "Yo no puedo hacer eso;", nudge: "Poder + the plain verb. Its o changes to ue.", also: ["No puedo hacer eso", "No puedo hacerlo"] },
      BUT,
      { en: "I do something", es: "hago una cosa", nudge: "The verb is hacer, irregular for yo. The book says “a thing.”", also: ["hago algo", "yo hago algo", "yo hago una cosa"] },
      { en: "nobody else does.", es: "que no hace nadie.", nudge: "Spanish says “that doesn't do nobody.”", also: ["que nadie hace", "que nadie más hace", "que no hace nadie más"] },
    ],
  },

  // Books alternate from here on, so a round isn't five lines of the same story.
  {
    id: "no-es-ballena",
    book: SELVA,
    context: "Alligators watch a steamboat go by.",
    phrases: [
      { en: "That", es: "¡Eso", nudge: "The neutral one, for a thing with no name yet.", also: ["Esa", "Ese"] },
      { en: "isn't", es: "no es" },
      { en: "a whale!", es: "una ballena!", nudge: "It starts with ba- and has a double l." },
    ],
  },
  {
    id: "todo-va-bien",
    book: TORTILLA,
    context: "Lucía is cooking.",
    phrases: [
      { en: "Everything", es: "Todo", nudge: "One word. It also means “all.”" },
      { en: "is going well.", es: "va bien.", nudge: "The verb is ir. Spanish just says “goes well.”", also: ["está yendo bien", "marcha bien"] },
    ],
  },
  {
    id: "europa-ahora",
    book: QUIROGA,
    context: "News about an acquaintance.",
    phrases: [
      { en: "Now he's", es: "Ahora está", nudge: "Where someone is, so estar.", also: ["Ahora él está", "Él ahora está", "Está ahora"] },
      { en: "in Europe.", es: "en Europa." },
    ],
  },
  {
    id: "ojos-dormir-rey",
    book: ORO,
    context: "From the story of a king.",
    phrases: [
      { en: "The king", es: "El rey" },
      { en: "couldn't sleep", es: "no pudo dormir", nudge: "Poder, in the preterite.", also: ["no podía dormir"] },
      { en: "that night.", es: "aquella noche.", nudge: "The “that” for something long ago.", also: ["esa noche"] },
    ],
  },
  {
    id: "no-hay-respuesta",
    book: ROSA,
    context: "Señora Rosa calls her cat in the garden.",
    phrases: [
      { en: "There's no", es: "No hay", nudge: "“There is” is one short word: hay.", also: ["No hay ninguna"] },
      { en: "answer.", es: "respuesta.", nudge: "It's close to “response.”", also: ["contestación"] },
    ],
  },
  {
    id: "yo-se-lo-que-es",
    book: SELVA,
    context: "A strange noise is coming down the river.",
    phrases: [
      { en: "I know", es: "¡Yo sé", nudge: "Saber, irregular for yo.", also: ["Sé"] },
      { en: "what it is!", es: "lo que es!", nudge: "Inside a sentence, “what” is two words: “that which.”", also: ["qué es"] },
    ],
  },
  {
    id: "seis-tarde",
    book: TORTILLA,
    context: "The first omelet has just fallen on the floor.",
    phrases: [
      { en: "It's six", es: "Son las seis", nudge: "Hours are plural, so not es. Spanish says “they are the six.”" },
      { en: "in the evening.", es: "de la tarde.", nudge: "After a clock time it's de. Tarde covers afternoon and early evening.", also: ["en la tarde"] },
    ],
  },
  {
    id: "que-te-pasa",
    book: PLATERO,
    context: "Someone notices his friend is upset.",
    phrases: [
      { en: "But, man,", es: "Pero, hombre," },
      { en: "what's the matter with you?", es: "¿qué te pasa?", nudge: "Three short words: “what happens to you?”", also: ["¿qué te ocurre", "¿qué te sucede", "¿qué tienes", "¿qué le pasa"] },
    ],
  },
  {
    id: "quien-hablando",
    book: SELVA,
    context: "Someone hears a parrot talking up in a tree.",
    phrases: [
      { en: "Who", es: "¿Con quién", nudge: "The “with” from the end of the question goes first in Spanish." },
      { en: "are you talking to?", es: "estás hablando?", nudge: "Estar + the -ando form.", also: ["hablas", "está hablando", "estás hablando tú"] },
    ],
  },
  {
    id: "sabe-usted-por-que",
    book: VENENO,
    context: "A polite but heated conversation.",
    phrases: [
      { en: "Do you", es: "¿Sabe usted", nudge: "A formal “you.” The verb is saber.", also: ["¿Sabe", "¿Usted sabe", "¿Sabes", "¿Tú sabes"] },
      { en: "know why?", es: "por qué?", nudge: "Two words, with an accent." },
    ],
  },
  {
    id: "ninos-en-cocina",
    book: QUIROGA,
    context: "Someone is looking for the children.",
    phrases: [
      { en: "The children are here,", es: "Los niños están aquí,", nudge: "Where they are, so estar.", also: ["Los niños están acá"] },
      { en: "in the kitchen.", es: "en la cocina." },
    ],
  },
  {
    id: "mas-fuerte",
    book: ORO,
    context: "A boy boasts to a giant.",
    phrases: [
      { en: "I'm stronger", es: "Soy más fuerte", nudge: "What someone is like, so ser.", who: "yo" },
      { en: "than you.", es: "que tú.", nudge: "“Than” is que.", also: ["que usted"] },
    ],
  },
  {
    id: "buena-persona",
    book: SELVA,
    context: "A deer asks for a hunter's help, and gets a kind word.",
    phrases: [
      { en: "You're also", es: "Usted también es", nudge: "A formal “you.” What someone is, so ser.", also: ["También es usted", "También es", "Tú también eres", "También eres"] },
      { en: "a good person.", es: "una buena persona.", nudge: "“Good” goes before the noun here." },
    ],
  },
  {
    id: "ventana-vacia",
    book: ROSA,
    context: "The cat normally sleeps there.",
    phrases: [
      { en: "But one Monday morning,", es: "Pero un lunes por la mañana,", nudge: "Spanish says “a Monday by the morning.”", also: ["Pero un lunes en la mañana"] },
      { en: "the window", es: "la ventana" },
      { en: "is empty.", es: "está vacía.", nudge: "A state, so estar. The word starts with vac-, like “vacant.”" },
    ],
  },
  {
    id: "sabado-especial",
    book: TORTILLA,
    context: "It's Lucía's grandmother's birthday.",
    phrases: [
      { ...BUT, en: "But", es: "Pero" },
      { en: "this Saturday", es: "este sábado" },
      { en: "is special.", es: "es especial.", nudge: "What it's like, so ser and not estar." },
    ],
  },
  {
    id: "se-han-ido-pescados",
    book: SELVA,
    context: "Something scared everything in the river.",
    phrases: [
      { en: "All the fish", es: "Todos los pescados", nudge: "The book uses the word for fish on a plate, in the plural.", also: ["Todos los peces"] },
      { en: "have gone.", es: "se han ido.", nudge: "The verb is irse, “to go away.” Haber + the past form.", also: ["se fueron"] },
    ],
  },
  {
    id: "buque-nadie",
    book: QUIROGA,
    context: "Sailors board a drifting ship.",
    phrases: [
      { en: "There was no one on the ship.", es: "En el buque no había nadie.", nudge: "The book starts with “on the ship.” Then Spanish says “there wasn't nobody.”", also: ["No había nadie en el buque", "En el barco no había nadie", "No había nadie en el barco", "No había nadie a bordo"] },
    ],
  },
  {
    id: "oficina-lunes-viernes",
    book: TORTILLA,
    context: "About Lucía, who lives in Madrid.",
    phrases: [
      { en: "She works", es: "Trabaja", nudge: "The verb is trabajar, in the present.", who: "ella" },
      { en: "in an office,", es: "en una oficina," },
      { en: "Monday to Friday.", es: "de lunes a viernes.", nudge: "Spanish says “from Monday to Friday,” with no capitals." },
    ],
  },
  {
    id: "tigre-corriendo",
    book: SELVA,
    context: "A fox runs up with a warning.",
    phrases: [
      { en: "The tiger", es: "¡El tigre" },
      { en: "is coming", es: "viene", nudge: "The verb is venir. The simple present is enough.", also: ["está viniendo"] },
      { en: "running!", es: "corriendo!", nudge: "The verb is correr. English -ing is -iendo here." },
    ],
  },
  {
    id: "porque-gusta-mucho",
    book: ORO,
    context: "A child explains why.",
    phrases: [
      { en: "Because", es: "Porque", nudge: "One word, no accent." },
      { en: "I like it a lot.", es: "me gusta mucho.", nudge: "Spanish says “it pleases me much.”" },
    ],
  },
  {
    id: "come-pescado-cocina",
    book: ROSA,
    context: "A cat's daily routine.",
    phrases: [
      { en: "Every afternoon,", es: "Todas las tardes,", nudge: "Spanish says “all the afternoons.”", also: ["Cada tarde"] },
      { en: "he eats fish", es: "come pescado", nudge: "The verb is comer. On a plate it isn't pez.", who: "él" },
      { en: "in the kitchen.", es: "en la cocina." },
    ],
  },
  {
    id: "papa-no-lo-mates",
    book: SELVA,
    context: "The children want to save a small animal.",
    phrases: [
      { en: "Dad,", es: "¡Papá,", nudge: "The accent matters: without it, it's a potato." },
      { en: "don't kill him!", es: "no lo mates!", nudge: "The verb is matar. Telling someone not to do something takes the subjunctive.", also: ["no le mates", "no lo mate"] },
    ],
  },
  {
    id: "busca-receta",
    book: TORTILLA,
    context: "Lucía doesn't know how to make an omelet.",
    phrases: [
      { en: "She looks for", es: "Busca", nudge: "One verb, buscar. The “for” is already inside it.", also: ["Está buscando"], who: "ella" },
      { en: "a recipe", es: "una receta", nudge: "It starts like “receipt.”" },
      { en: "on the internet.", es: "en internet.", nudge: "Spanish uses en, and no “the.”", also: ["en el internet", "en la internet", "por internet"] },
    ],
  },
  {
    id: "ido-a-misa",
    book: PLATERO,
    context: "The village is empty on a Sunday.",
    phrases: [
      { en: "They've all gone", es: "Todos se han ido", nudge: "The verb is irse. Haber + the past form.", also: ["Se han ido todos", "Todos se fueron", "Todos han ido"] },
      { en: "to mass.", es: "a misa.", nudge: "No “the.”" },
    ],
  },
  {
    id: "no-mucha-luz",
    book: QUIROGA,
    context: "A dim room.",
    phrases: [
      { en: "There wasn't", es: "No había", nudge: "“There is” is hay. This is its past." },
      { en: "much light.", es: "mucha luz.", nudge: "Luz is feminine." },
    ],
  },
  {
    id: "queremos-ir",
    book: SELVA,
    context: "Their father is going outside.",
    phrases: [
      { en: "We want to go too,", es: "¡Nosotros también queremos ir,", nudge: "Querer + the plain verb.", also: ["También queremos ir", "Nosotros queremos ir también", "Queremos ir también"] },
      { en: "Dad!", es: "papá!", nudge: "The accent matters: without it, it's a potato." },
    ],
  },
  {
    id: "libro-en-el-suelo",
    book: ORO,
    context: "A little girl drags a heavy book off a chair.",
    phrases: [
      { en: "Now", es: "Ya", nudge: "A tiny word that also means “already.”", also: ["Ahora"] },
      { en: "the book is", es: "está el libro", nudge: "Where it is, so estar. The book puts it before “the book.”", also: ["el libro está"] },
      { en: "on the floor.", es: "en el suelo.", also: ["en el piso"] },
    ],
  },
  {
    id: "cocina-huele",
    book: TORTILLA,
    context: "Lucía is frying potatoes.",
    phrases: [
      { en: "The kitchen", es: "La cocina" },
      { en: "smells", es: "huele", nudge: "The verb is oler, and it's odd: this form starts with hue." },
      { en: "very good.", es: "muy bien.", nudge: "With smells, Spanish uses the word for “well.”", also: ["riquísimo", "muy rico"] },
    ],
  },
  {
    id: "buscarlo-juntos",
    book: ROSA,
    context: "A neighbor offers to help find a missing cat.",
    phrases: [
      { en: "Let's look for him", es: "Vamos a buscarlo", nudge: "Spanish says “we're going to,” and “him” sticks to the end of the verb.", also: ["Busquémoslo", "Lo vamos a buscar", "Vamos a buscarle"] },
      { en: "together.", es: "juntos.", nudge: "It starts with j, and it's plural." },
    ],
  },
  {
    id: "comieron-acostaron",
    book: SELVA,
    context: "A family's evening at home.",
    phrases: [
      { en: "Then they ate", es: "Después comieron", nudge: "One finished event, so preterite.", also: ["Luego comieron", "Entonces comieron", "Después cenaron"] },
      { en: "and went to bed.", es: "y se acostaron.", nudge: "The verb is acostarse, also in the preterite.", also: ["y se fueron a la cama", "y se fueron a dormir"] },
    ],
  },
  {
    id: "siente-usted-mal",
    book: VENENO,
    context: "Someone has suddenly turned pale.",
    phrases: [
      { en: "Do you feel", es: "¿Se siente usted", nudge: "The verb is sentirse. A formal “you.”", also: ["¿Se siente", "¿Usted se siente", "¿Te sientes", "¿Tú te sientes"] },
      { en: "ill?", es: "mal?", nudge: "Spanish says “badly.”", also: ["enfermo", "enferma"] },
    ],
  },
  {
    id: "caminar-despacio",
    book: QUIROGA,
    context: "One person can't keep up with another.",
    phrases: [
      { en: "Can't you walk", es: "¿No puedes caminar", nudge: "Poder + the plain verb. Its o changes to ue.", also: ["¿No puedes andar", "¿No puede caminar", "¿Tú no puedes caminar"] },
      { en: "more slowly?", es: "más despacio?", nudge: "Spanish says “more slow.”", also: ["más lento", "más lentamente"] },
    ],
  },
  {
    id: "mucha-paciencia",
    book: SELVA,
    context: "A hunter explains how to cure a deer.",
    phrases: [
      { en: "But you have to have", es: "Pero hay que tener", nudge: "“You” is anyone here. Hay que + the plain verb.", also: ["Pero tienes que tener", "Pero se debe tener", "Pero tiene que tener"] },
      { en: "a lot of patience.", es: "mucha paciencia.", nudge: "No “of”: just “much patience.”" },
    ],
  },
  {
    id: "cae-al-suelo",
    book: TORTILLA,
    context: "Lucía tries to flip the omelet.",
    phrases: [
      { en: "The omelet", es: "La tortilla" },
      { en: "falls", es: "cae", nudge: "The verb is caer, in the present.", also: ["se cae"] },
      { en: "on the floor.", es: "al suelo.", nudge: "Spanish says “to the floor,” and “to the” shrinks into one word.", also: ["al piso", "en el suelo"] },
    ],
  },
  {
    id: "nina-despertado",
    book: ORO,
    context: "A little girl is ill.",
    phrases: [
      { en: "But the little girl", es: "Pero la niña", also: ["Pero la niñita"] },
      { en: "hasn't woken up.", es: "no se ha despertado.", nudge: "The verb is despertarse. Haber + the past form.", also: ["no se despertó"] },
    ],
  },
  {
    id: "morian-de-risa",
    book: SELVA,
    context: "The parrot tells how he tricked a tiger.",
    phrases: [
      { en: "And everyone", es: "Y todos", nudge: "Spanish uses a plural: “all.”" },
      { en: "was dying laughing.", es: "se morían de risa.", nudge: "Spanish says “died of laughter,” in the imperfect.", also: ["se estaban muriendo de risa"] },
    ],
  },
  {
    id: "caminan-calle",
    book: ROSA,
    context: "Two neighbors are looking for a cat.",
    phrases: [
      { en: "Then", es: "Después,", nudge: "One word, with an accent.", also: ["Luego", "Entonces"] },
      { en: "they walk", es: "caminan", nudge: "The verb is caminar.", also: ["andan"], who: "ellos" },
      { en: "down the street.", es: "por la calle.", nudge: "Moving along a place takes por." },
    ],
  },
  {
    id: "hablar-con-el",
    book: QUIROGA,
    context: "A visitor asks to see someone.",
    phrases: [
      { en: "Can I", es: "¿Puedo", nudge: "The verb is poder, and its o changes to ue." },
      { en: "talk to him?", es: "hablar con él?", nudge: "Spanish talks “with” someone. The accent makes it “him,” not “the.”", also: ["hablar con ella", "hablarle"] },
    ],
  },
  {
    id: "cierra-los-ojos",
    book: TORTILLA,
    context: "The grandmother tastes the omelet.",
    phrases: [
      { en: "She closes", es: "Cierra", nudge: "The verb is cerrar, and its e changes to ie.", who: "ella" },
      { en: "her eyes.", es: "los ojos.", nudge: "With parts of the body, Spanish says “the,” not “her.”", also: ["sus ojos"] },
    ],
  },
  {
    id: "tiene-miedo",
    book: SELVA,
    context: "Little alligators think they have seen a whale.",
    phrases: [
      { en: "She's afraid", es: "¡Ella tiene miedo", nudge: "Spanish doesn't “be” afraid. It “has” fear.", also: ["Tiene miedo", "Ella está asustada"] },
      { en: "of us!", es: "de nosotros!", nudge: "After de it's the same word as “we.”" },
    ],
  },
  {
    id: "tantas-rosas",
    book: PLATERO,
    context: "A poet's garden is overflowing.",
    phrases: [
      { en: "What will I do", es: "¿Qué haré yo", nudge: "The verb is hacer, irregular in the future.", also: ["¿Qué haré", "¿Qué voy a hacer", "¿Qué voy a hacer yo"] },
      { en: "with so many", es: "con tantas", nudge: "One word for “so many,” matching what you count." },
      { en: "roses?", es: "rosas?" },
    ],
  },
  {
    id: "hacer-un-trato",
    book: ORO,
    context: "Two characters bargain.",
    phrases: [
      { en: "Let's make", es: "Vamos a hacer", nudge: "Spanish says “we're going to make.”", also: ["Hagamos"] },
      { en: "a deal.", es: "un trato.", nudge: "It starts with tr-, like “treaty.”", also: ["un acuerdo"] },
    ],
  },
  {
    id: "flamencos-no-murieron",
    book: SELVA,
    context: "Snakes have bitten the flamingos' legs.",
    phrases: [
      { en: "But the flamingos", es: "Pero los flamencos", nudge: "It's the same word as the music." },
      { en: "didn't die.", es: "no murieron.", nudge: "The verb is morir, and in this past form its o changes to u.", also: ["no se murieron"] },
    ],
  },
  {
    id: "sientan-mesa",
    book: TORTILLA,
    context: "The family has arrived for dinner.",
    phrases: [
      { en: "They all", es: "Todos", nudge: "One word: “all.”", also: ["Todos ellos", "Ellos todos"] },
      { en: "sit down", es: "se sientan", nudge: "The verb is sentarse, and its e changes to ie." },
      { en: "at the table.", es: "a la mesa.", nudge: "Spanish says “to the table.”", also: ["en la mesa"] },
    ],
  },
  {
    id: "tampoco-ve-gato",
    book: ROSA,
    context: "They ask a woman about a missing cat.",
    phrases: [
      { en: "She doesn't see the cat either.", es: "Ella tampoco ve al gato.", nudge: "“Not ... either” is one word, tampoco, and it goes before the verb.", also: ["Tampoco ve al gato", "Ella no ve al gato tampoco", "No ve al gato tampoco", "Ella tampoco ve el gato"] },
    ],
  },
  {
    id: "miras-asi",
    book: QUIROGA,
    context: "An uncomfortable silence between two people.",
    phrases: [
      { en: "Well then,", es: "Y bueno,", nudge: "The book says “and good.”", also: ["Bueno", "Entonces", "Pues bien", "Y bien"] },
      { en: "why are you looking at me like that?", es: "¿por qué me miras así?", nudge: "The verb is mirar. “At me” is one small word in front of it.", also: ["¿por qué me mira así", "¿por qué me estás mirando así", "¿por qué estás mirándome así"] },
    ],
  },
  {
    id: "un-solo-pescado",
    book: SELVA,
    context: "The alligators went looking for food.",
    phrases: [
      { en: "They didn't find", es: "No encontraron", nudge: "The verb is encontrar. A finished search, so preterite.", also: ["No hallaron"], who: "ellos" },
      { en: "a single fish.", es: "un solo pescado.", nudge: "“Single” here is the word for “alone,” before the noun.", also: ["ni un solo pescado", "ni un pescado", "un solo pez", "ni un solo pez"] },
    ],
  },
  {
    id: "sin-zapatos",
    book: ORO,
    context: "Someone notices a barefoot child.",
    phrases: [
      { en: "And why", es: "¿Y por qué", nudge: "Two words, with an accent." },
      { en: "is she without", es: "está sin", nudge: "A state right now, so estar.", also: ["está ella sin", "va sin"] },
      { en: "shoes?", es: "zapatos?" },
    ],
  },
  {
    id: "defender-amigo",
    book: SELVA,
    context: "The stingrays are protecting a man.",
    phrases: [
      { en: "We have to defend", es: "¡Tenemos que defender", nudge: "Tener que + the plain verb.", also: ["Hay que defender", "Debemos defender"], who: "nosotros" },
      { en: "our friend!", es: "a nuestro amigo!", nudge: "When a person is on the receiving end, Spanish puts a small a in front." },
    ],
  },
  {
    id: "corta-patatas",
    book: TORTILLA,
    context: "Lucía is making an omelet.",
    phrases: [
      { en: "She cuts", es: "Corta", nudge: "The verb is cortar.", also: ["Está cortando"], who: "ella" },
      { en: "the potatoes", es: "las patatas", nudge: "In Spain it's not papas.", also: ["las papas"] },
      { en: "and the onion.", es: "y la cebolla.", nudge: "It starts with c and has a double l." },
    ],
  },
  {
    id: "herido-no-respondio",
    book: VENENO,
    context: "Someone is speaking to a wounded man.",
    phrases: [
      { en: "The wounded man", es: "El herido", nudge: "One word does it: “the wounded.”", also: ["El hombre herido"] },
      { en: "didn't answer.", es: "no respondió.", nudge: "The verb is responder. Finished, so preterite.", also: ["no contestó"] },
    ],
  },
  {
    id: "y-si-gano",
    book: SELVA,
    context: "A bee agrees to a contest with a snake.",
    phrases: [
      { en: "And what if", es: "¿Y si", nudge: "Just two words. Spanish leaves out “what.”", also: ["¿Y qué si", "¿Y qué pasa si"] },
      { en: "I win?", es: "gano yo?", nudge: "The verb is ganar. The book puts “I” last, to stress it.", also: ["gano", "yo gano"] },
    ],
  },
  {
    id: "no-verguenza",
    book: QUIROGA,
    context: "Someone is scolding another person.",
    phrases: [
      { en: "And aren't you ashamed?", es: "¿Y no te da vergüenza?", nudge: "Spanish says “and doesn't it give you shame?”", also: ["¿Y no tienes vergüenza", "¿Y no te avergüenzas", "¿Y no estás avergonzado", "¿Y no estás avergonzada", "¿Y no le da vergüenza"] },
    ],
  },
  {
    id: "debajo-arboles",
    book: ROSA,
    context: "They are searching a garden.",
    phrases: [
      { en: "They look", es: "Miran", nudge: "The verb is mirar.", who: "ellos" },
      { en: "under the trees", es: "debajo de los árboles", nudge: "“Under” is two words: debajo de.", also: ["bajo los árboles"] },
      { en: "and behind the flowers.", es: "y detrás de las flores.", nudge: "“Behind” is two words: detrás de.", also: ["y tras las flores"] },
    ],
  },
  {
    id: "padre-pide-receta",
    book: TORTILLA,
    context: "Everyone liked Lucía's omelet.",
    phrases: [
      { en: "Her father", es: "Su padre", also: ["Su papá"] },
      { en: "asks for", es: "pide", nudge: "One verb, pedir, and its e changes to i." },
      { en: "the recipe.", es: "la receta.", nudge: "It starts like “receipt.”" },
    ],
  },
  {
    id: "mas-inteligentes",
    book: SELVA,
    context: "A snake asks why humans get to decide what's fair.",
    phrases: [
      { en: "Because", es: "Porque", nudge: "One word, no accent." },
      { en: "they're smarter.", es: "son más inteligentes.", nudge: "Spanish says “more intelligent.” What they're like, so ser.", also: ["son más listos", "ellos son más inteligentes"] },
    ],
  },
  {
    id: "luz-el-sol",
    book: ORO,
    context: "A child's question.",
    phrases: [
      { en: "Why", es: "¿Por qué", nudge: "Two words, with an accent." },
      { en: "does the sun have light?", es: "tiene luz el sol?", nudge: "The verb is tener. Spanish puts it first, and the book leaves “the sun” for last.", also: ["el sol tiene luz", "tiene el sol luz"] },
    ],
  },
  {
    id: "darle-agua",
    book: PLATERO,
    context: "Platero is a donkey.",
    phrases: [
      { en: "I've gone", es: "He ido", nudge: "Haber + the past form of ir.", also: ["Fui"], who: "yo" },
      { en: "to give Platero some water.", es: "a darle agua a Platero.", nudge: "Dar, with a small “to him” stuck on the end. There's no word for “some.”", also: ["a darle a Platero agua", "a dar agua a Platero", "para darle agua a Platero"] },
    ],
  },
  {
    id: "no-me-vas-a-hacer",
    book: SELVA,
    context: "A bee has just won a contest against a snake.",
    phrases: [
      { en: "You're not going to do", es: "¿No me vas a hacer", nudge: "Ir + a + the plain verb. The small word for “me” goes first.", also: ["¿No vas a hacerme", "¿Tú no me vas a hacer", "¿No me va a hacer"] },
      { en: "anything to me?", es: "nada?", nudge: "After a “no,” Spanish says “nothing.”" },
    ],
  },
  {
    id: "abuela-abraza",
    book: TORTILLA,
    context: "The end of the birthday dinner.",
    phrases: [
      { en: "The grandmother", es: "La abuela", also: ["Su abuela"] },
      { en: "hugs", es: "abraza", nudge: "The verb is abrazar. It has the word for “arm” inside." },
      { en: "Lucía.", es: "a Lucía.", nudge: "When a person is on the receiving end, Spanish puts a small a in front." },
    ],
  },
  {
    id: "no-quieres-ir",
    book: QUIROGA,
    context: "Someone has turned down an invitation.",
    phrases: [
      { en: "Why", es: "¿Por qué", nudge: "Two words, with an accent." },
      { en: "don't you want", es: "no quieres", nudge: "The verb is querer, and its e changes to ie.", also: ["no quiere", "tú no quieres"] },
      { en: "to go?", es: "ir?" },
    ],
  },
  {
    id: "gracias-ayuda",
    book: ROSA,
    context: "Señora Rosa thanks a boy.",
    phrases: [
      { en: "Thank you", es: "Gracias", also: ["Muchas gracias"] },
      { en: "for your help.", es: "por tu ayuda", nudge: "After gracias it's por, never para.", also: ["por su ayuda", "por ayudarme"] },
    ],
  },
  {
    id: "vuelvo-enseguida",
    book: SELVA,
    context: "An owl goes to fetch something.",
    phrases: [
      { en: "Wait a second,", es: "Esperen un segundo,", nudge: "The verb is esperar. The owl is talking to several people.", also: ["Espera un segundo", "Espere un segundo", "Esperad un segundo"] },
      { en: "and I'll be right back.", es: "y vuelvo enseguida.", nudge: "The verb is volver, and the present is enough.", also: ["y ya vuelvo", "y ahora vuelvo", "y vuelvo en seguida", "y enseguida vuelvo"] },
    ],
  },
  {
    id: "palacio-rey",
    book: ORO,
    context: "Three brothers on a journey.",
    phrases: [
      { en: "At last", es: "Por fin", nudge: "Two short words. The second one looks like the end of a film.", also: ["Al fin", "Finalmente"] },
      { en: "they arrived", es: "llegaron", nudge: "The verb is llegar. Finished, so preterite.", who: "ellos" },
      { en: "at the king's palace.", es: "al palacio del rey.", nudge: "You arrive “to” a place, and Spanish says “the palace of the king.”" },
    ],
  },
  {
    id: "mejor-regalo",
    book: TORTILLA,
    context: "The grandmother thanks Lucía for the dinner.",
    phrases: [
      { en: "It's", es: "Es", nudge: "What it is, so ser.", also: ["Este es"] },
      { en: "the best", es: "el mejor", nudge: "One word for “best,” the same as for “better.”" },
      { en: "gift.", es: "regalo", nudge: "It starts with reg-." },
    ],
  },
  {
    id: "suerte-nada-mas",
    book: SELVA,
    context: "A deer warns her child about bees.",
    phrases: [
      { en: "You were lucky today,", es: "Hoy has tenido suerte,", nudge: "Spanish “has” luck. “Today” goes first.", also: ["Hoy tuviste suerte", "Has tenido suerte hoy", "Tuviste suerte hoy"] },
      { en: "that's all.", es: "nada más.", nudge: "Spanish says “nothing more.”", also: ["eso es todo"] },
    ],
  },
  {
    id: "eso-para-despues",
    book: QUIROGA,
    context: "Someone won't stop working.",
    phrases: [
      { en: "Leave that", es: "Deja eso", nudge: "The verb is dejar, as an order.", also: ["Deje eso"] },
      { en: "for later.", es: "para después.", nudge: "Spanish uses para here.", also: ["para luego", "para más tarde"] },
    ],
  },
  {
    id: "hecho-a-mi-madre",
    book: VENENO,
    context: "A daughter finds her mother in tears.",
    phrases: [
      { en: "What have you done", es: "¿Qué le ha hecho usted", nudge: "Haber + the past form of hacer, which is irregular. A small “to her” goes first.", also: ["¿Qué le ha hecho", "¿Qué le has hecho", "¿Qué le hiciste", "¿Qué le hizo usted"] },
      { en: "to my mother?", es: "a mi madre?", also: ["a mi mamá"] },
    ],
  },
  {
    id: "echo-escoba",
    book: SELVA,
    context: "Some flamingos kept asking a shopkeeper for strange stockings.",
    phrases: [
      { en: "And the man", es: "Y el hombre" },
      { en: "threw them out", es: "los echó", nudge: "The verb is echar. “Them” goes in front." },
      { en: "with the broom.", es: "con la escoba.", nudge: "It starts with esc-.", also: ["con una escoba", "a escobazos"] },
    ],
  },
  {
    id: "quiero-mercado",
    book: ROSA,
    context: "A boy talks about next Monday. Pimienta is a cat.",
    phrases: [
      { en: "I want to go", es: "Quiero ir", nudge: "Querer + the plain verb.", who: "yo" },
      { en: "to the market", es: "al mercado", nudge: "“To the” shrinks into one short word." },
      { en: "with Pimienta.", es: "con Pimienta." },
    ],
  },
  {
    id: "no-sabe-hacer-tortilla",
    book: TORTILLA,
    context: "Lucía wants to cook for her grandmother.",
    phrases: [
      { en: "Lucía", es: "Lucía" },
      { en: "doesn't know how to make", es: "no sabe hacer", nudge: "Saber + the plain verb. Spanish leaves out the “how to.”", also: ["no sabe cómo hacer", "no sabe preparar"] },
      { en: "potato omelet.", es: "tortilla de patatas.", nudge: "Spanish says “omelet of potatoes.”", also: ["tortilla de papas", "la tortilla de patatas", "una tortilla de patatas", "tortilla de patata"] },
    ],
  },
  {
    id: "hacha-menique",
    book: ORO,
    context: "Meñique is a tiny boy.",
    phrases: [
      { en: "The axe", es: "El hacha", nudge: "It's feminine, but it takes el because it starts with a stressed a." },
      { en: "was bigger", es: "era más grande", nudge: "Ser, in the imperfect. Spanish says “more big.”", also: ["era mayor"] },
      { en: "than Meñique.", es: "que Meñique.", nudge: "“Than” is que." },
    ],
  },
  {
    id: "fiebre-cuerpo",
    book: SELVA,
    context: "A man in the forest falls ill.",
    phrases: [
      { en: "He had a fever,", es: "Tuvo fiebre,", nudge: "Tener, in the preterite. No “a.”", also: ["Tenía fiebre"], who: "él" },
      { en: "and his whole body ached.", es: "y le dolía todo el cuerpo.", nudge: "Doler works like gustar. Spanish says “and it hurt him all the body.”", also: ["y todo el cuerpo le dolía", "y todo su cuerpo le dolía", "y le dolía todo su cuerpo"] },
    ],
  },
  {
    id: "aburrido-como-yo",
    book: PLATERO,
    context: "Platero is a donkey. It's a dull afternoon.",
    phrases: [
      { en: "Platero,", es: "Platero," },
      { en: "bored like me,", es: "aburrido como yo,", nudge: "After como, Spanish says “I,” not “me.”" },
      { en: "doesn't know what to do.", es: "no sabe qué hacer.", nudge: "Saber, then “what” and the plain verb, with an accent on “what.”" },
    ],
  },
  {
    id: "despues-almorzar",
    book: QUIROGA,
    context: "A family's day.",
    phrases: [
      { en: "After lunch,", es: "Después de almorzar,", nudge: "The book says “after to have lunch,” with the plain verb.", also: ["Después del almuerzo", "Después de comer"] },
      { en: "they all went out.", es: "salieron todos.", nudge: "The verb is salir, in the preterite. The book puts “all” last.", also: ["todos salieron"] },
    ],
  },
  {
    id: "lava-los-platos",
    book: TORTILLA,
    context: "After the party.",
    phrases: [
      { en: "That night,", es: "Esa noche,", nudge: "Noche is feminine, so “that” ends in a.", also: ["Aquella noche"] },
      { en: "Lucía", es: "Lucía" },
      { en: "washes the dishes", es: "lava los platos", nudge: "The verb is lavar. Spanish says “the plates.”", also: ["friega los platos", "lava los trastes"] },
      { en: "and smiles.", es: "y sonríe.", nudge: "The verb is sonreír." },
    ],
  },
  {
    id: "loro-no-aparecio",
    book: SELVA,
    context: "The family's parrot is missing.",
    phrases: [
      { en: "They looked for him", es: "Lo buscaron", nudge: "The verb is buscar. “Him” goes in front.", also: ["Le buscaron"], who: "ellos" },
      { en: "everywhere,", es: "por todas partes,", nudge: "Spanish says “through all parts.”", also: ["en todas partes", "por todos lados", "en todos lados"] },
      { en: "but the parrot", es: "pero el loro" },
      { en: "didn't turn up.", es: "no apareció.", nudge: "The verb is aparecer, close to “appear.”" },
    ],
  },
  {
    id: "mercado-plaza",
    book: ROSA,
    context: "Where they can find fish.",
    phrases: [
      { en: "The market", es: "El mercado" },
      { en: "is in the square,", es: "está en la plaza,", nudge: "Where it is, so estar." },
      { en: "five minutes away.", es: "a cinco minutos.", nudge: "Spanish says “at five minutes.”" },
    ],
  },
  {
    id: "pajaro-responde",
    book: ORO,
    context: "Morning in the woods.",
    phrases: [
      { en: "One bird", es: "Un pájaro" },
      { en: "calls,", es: "llama," },
      { en: "and another bird", es: "y otro pájaro", nudge: "Never “un otro.” Just the one word.", also: ["y otro"] },
      { en: "answers.", es: "responde.", nudge: "It's close to “responds.”", also: ["contesta"] },
    ],
  },
  {
    id: "huevos-conmigo",
    book: SELVA,
    context: "A young animal describes life with a human family.",
    phrases: [
      { en: "They give me", es: "Me dan", nudge: "The verb is dar. “Me” goes in front.", who: "ellos" },
      { en: "lots of eggs", es: "muchos huevos" },
      { en: "and they're very good to me.", es: "y son muy buenos conmigo.", nudge: "Spanish is good “with” someone, and “with me” is one word.", also: ["y son muy amables conmigo", "y ellos son muy buenos conmigo"] },
    ],
  },
  {
    id: "comida-favorita",
    book: TORTILLA,
    context: "Lucía phones her grandmother.",
    phrases: [
      { en: "Grandma,", es: "Abuela," },
      { en: "what's", es: "¿cuál es", nudge: "Spanish asks “which is” here." },
      { en: "your favorite food?", es: "tu comida favorita?", nudge: "Spanish says “your food favorite.”", also: ["tu plato favorito", "su comida favorita"] },
    ],
  },
  {
    id: "feliz-contigo",
    book: QUIROGA,
    context: "A bitter argument.",
    phrases: [
      { en: "Who can be", es: "¿Quién puede ser", nudge: "Poder + the plain verb." },
      { en: "happy", es: "feliz" },
      { en: "with you?", es: "contigo?", nudge: "“With you” is one word.", also: ["con usted", "con vos"] },
    ],
  },
  {
    id: "vapor-desaparecio",
    book: SELVA,
    context: "A steamboat on the river.",
    phrases: [
      { en: "The steamboat", es: "El vapor", nudge: "Just the word for “steam.”", also: ["El barco de vapor", "El barco"] },
      { en: "went by,", es: "pasó,", nudge: "The verb is pasar. Finished, so preterite." },
      { en: "moved off", es: "se alejó", nudge: "The verb is alejarse. It has lejos inside, the word for “far.”" },
      { en: "and disappeared.", es: "y desapareció.", nudge: "The verb is desaparecer." },
    ],
  },
  {
    id: "mejor-tortilla-mundo",
    book: TORTILLA,
    context: "The grandmother remembers how her husband cooked.",
    phrases: [
      { en: "And it was", es: "Y era", nudge: "Describing how things used to be: ser, in the imperfect." },
      { en: "the best omelet", es: "la mejor tortilla", nudge: "“Best” goes before the noun here." },
      { en: "in the world.", es: "del mundo.", nudge: "Spanish says “of the world.”" },
    ],
  },
  {
    id: "proximo-lunes",
    book: ROSA,
    context: "A boy talks to señora Rosa.",
    phrases: [
      { en: "But I have a question:", es: "Pero tengo una pregunta:" },
      { en: "can I come", es: "¿puedo venir", nudge: "Poder + the plain verb. Its o changes to ue." },
      { en: "next Monday?", es: "el próximo lunes?", nudge: "Spanish keeps “the”: “the next Monday.”", also: ["el lunes que viene", "el lunes próximo"] },
    ],
  },
  {
    id: "estos-dias",
    book: SELVA,
    context: "A lazy bee makes excuses about work.",
    phrases: [
      { en: "One of these days", es: "¡Uno de estos días", nudge: "Día ends in a but is masculine." },
      { en: "I'm going to do it!", es: "lo voy a hacer!", nudge: "Ir + a + the plain verb. The small word for “it” can go first.", also: ["voy a hacerlo", "lo haré", "yo lo voy a hacer"] },
    ],
  },
  {
    id: "padre-nene",
    book: ORO,
    context: "Nené is a little girl.",
    phrases: [
      { en: "Nené's father", es: "El padre de Nené", nudge: "Spanish has no 's. It says “the father of.”", also: ["El papá de Nené"] },
      { en: "loved her", es: "la quería", nudge: "The verb is querer. A feeling over time takes the imperfect.", also: ["la amaba"] },
      { en: "very much.", es: "mucho.", nudge: "One word." },
    ],
  },
  {
    id: "lo-que-puede-pasar",
    book: QUIROGA,
    context: "Someone is about to take a risk.",
    phrases: [
      { en: "Have you thought", es: "¿Has pensado", nudge: "Haber + the past form of pensar.", also: ["¿Ha pensado", "¿Pensaste", "¿Tú has pensado"] },
      { en: "about what", es: "en lo que", nudge: "Spanish thinks “in” things. “What” is two words here.", also: ["en qué"] },
      { en: "could happen?", es: "puede pasar?", nudge: "Poder + the plain verb. The book uses the present.", also: ["podría pasar", "puede suceder", "podría suceder", "puede ocurrir", "podría ocurrir"] },
    ],
  },
  {
    id: "donde-estoy",
    book: VENENO,
    context: "A wounded man wakes up in a strange house.",
    phrases: [
      { en: "I need to know", es: "Yo necesito saber", nudge: "Necesitar + the plain verb.", also: ["Necesito saber", "Tengo que saber"] },
      { en: "where I am", es: "dónde estoy", nudge: "The accent stays, even inside a sentence." },
      { en: "and who you are...", es: "y quiénes son ustedes...", nudge: "He's asking several people, so “who” is plural too.", also: ["y quiénes son", "y quién es usted", "y quién eres", "y quiénes sois"] },
    ],
  },
  {
    id: "hambre-y-sed",
    book: SELVA,
    context: "A man alone in the forest is too weak to stand.",
    phrases: [
      { en: "I'm going to die here", es: "Voy a morir aquí", nudge: "Ir + a + the plain verb.", also: ["Me voy a morir aquí", "Aquí voy a morir", "Voy a morirme aquí"] },
      { en: "of hunger and thirst.", es: "de hambre y de sed.", nudge: "The book repeats de. Hambre is hunger.", also: ["de hambre y sed"] },
    ],
  },
  {
    id: "solos-platero-yo",
    book: PLATERO,
    context: "Everyone else has left.",
    phrases: [
      { en: "Platero and I have been left alone.", es: "Nos hemos quedado solos Platero y yo.", nudge: "The verb is quedarse, for “we.” The book puts “Platero and I” last.", also: ["Platero y yo nos hemos quedado solos", "Platero y yo nos quedamos solos", "Nos quedamos solos Platero y yo"] },
    ],
  },
  {
    id: "lo-hiciste-tu",
    book: TORTILLA,
    context: "The grandmother explains why the dinner is the best gift.",
    phrases: [
      { en: "Do you know why?", es: "¿Sabes por qué?", nudge: "The verb is saber. “Why” is two words here, with an accent.", also: ["¿Sabe por qué?"] },
      { en: "Because", es: "Porque", nudge: "One word, no accent." },
      { en: "you made it.", es: "lo hiciste tú.", nudge: "Hacer, in the preterite. The book puts “you” last, to stress it.", also: ["lo hiciste", "tú lo hiciste", "lo has hecho tú"] },
    ],
  },
  {
    id: "corriendo-tarde",
    book: SELVA,
    context: "A deer hurries home at night.",
    phrases: [
      { en: "And she ran off,", es: "Y salió corriendo,", nudge: "Spanish says “went out running.”", also: ["Y se fue corriendo", "Y ella salió corriendo"] },
      { en: "because it was very late", es: "porque era muy tarde", nudge: "Telling the time in the past takes the imperfect of ser." },
      { en: "and soon the sun would come up.", es: "y pronto iba a amanecer.", nudge: "One verb for the whole idea: amanecer, “to dawn.” The book says “was going to dawn.”", also: ["y pronto amanecería", "y pronto saldría el sol", "y pronto iba a salir el sol"] },
    ],
  },
  {
    id: "tarta-manzana",
    book: ROSA,
    context: "Señora Rosa wants to thank a boy.",
    phrases: [
      { en: "That afternoon,", es: "Esa tarde,", nudge: "Tarde is feminine, so “that” ends in a.", also: ["Aquella tarde"] },
      { en: "señora Rosa", es: "la señora Rosa", nudge: "Talking about someone with a title, Spanish adds “the.”" },
      { en: "makes an apple cake", es: "hace una tarta de manzana", nudge: "The verb is hacer. Spanish says “a cake of apple.”", also: ["prepara una tarta de manzana", "hace un pastel de manzana", "hace una torta de manzana"] },
      { en: "for Mateo.", es: "para Mateo." },
    ],
  },
  {
    id: "fuego-agua",
    book: ORO,
    context: "Two people share the work.",
    phrases: [
      { en: "Light the fire,", es: "Enciende el fuego,", nudge: "The verb is encender, and its e changes to ie.", also: ["Prende el fuego", "Encienda el fuego"] },
      { en: "and I'll bring", es: "que yo traeré", nudge: "The verb is traer, in the future. The book links it with que.", also: ["y yo traeré", "y traeré", "y yo traigo", "que yo traigo"] },
      { en: "the water.", es: "el agua.", nudge: "It's feminine, but it takes el because it starts with a stressed a.", also: ["agua"] },
    ],
  },
  {
    id: "vamos-esta-noche",
    book: QUIROGA,
    context: "Two friends make plans.",
    phrases: [
      { en: "We're going", es: "Vamos", nudge: "The verb is ir.", also: ["Nosotros vamos"] },
      { en: "tonight", es: "esta noche", nudge: "Two words: “this night.”" },
      { en: "to his house.", es: "a su casa.", nudge: "“His” and “her” are the same little word." },
    ],
  },
  {
    id: "compra-pan-queso",
    book: TORTILLA,
    context: "Lucía is at the supermarket.",
    phrases: [
      { en: "She also buys", es: "También compra", nudge: "“Also” goes first.", also: ["Compra también", "Ella también compra"] },
      { en: "bread, cheese", es: "pan, queso" },
      { en: "and a chocolate cake.", es: "y una tarta de chocolate.", nudge: "Spanish says “a cake of chocolate.”", also: ["y un pastel de chocolate", "y una torta de chocolate"] },
    ],
  },
  {
    id: "como-tenian-hambre",
    book: SELVA,
    context: "The alligators are looking for something to eat.",
    phrases: [
      { en: "And since they were hungry", es: "Y como tenían hambre", nudge: "Spanish “has” hunger, here in the imperfect." },
      { en: "they started looking for", es: "se pusieron a buscar", nudge: "Ponerse a + the plain verb is “to start doing.”", also: ["empezaron a buscar", "comenzaron a buscar"] },
      { en: "fish.", es: "pescados.", nudge: "The book uses the word for fish on a plate, in the plural.", also: ["peces", "pescado"] },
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
