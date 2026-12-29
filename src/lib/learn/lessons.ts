/**
 * Mini lessons: one grammar idea, a couple of teaching screens, then practice.
 *
 * Written as data so a new lesson is just text. Inline markup in any text field:
 * `**word**` highlights a form (the thing being taught), `_phrase_` sets the target language in italics.
 * Typed steps name verb + tense + person; the expected form comes from conjugation.ts.
 */
import type { Person, TenseId } from "@/lib/learn/conjugation"
import type { LearningLanguage } from "@/lib/storage/language-learning-preferences"

export type TeachBlock =
  | { type: "text"; text: string }
  | { type: "pattern"; parts: { text: string; key?: boolean }[] }
  /** `target` is the line in the language being learned; `en` its English meaning. */
  | { type: "example"; label?: string; target: string; en: string }
  | { type: "note"; text: string }

export type LessonStep =
  | { kind: "teach"; title: string; blocks: TeachBlock[] }
  /** Options can be written in any order: the page shuffles them. */
  | { kind: "choice"; text: string; options: { text: string; right?: boolean; why: string }[] }
  /** Graded by the Spanish conjugation engine, so only Spanish lessons use typed steps. */
  | { kind: "type"; prompt: string; text: string; verb: string; tense: TenseId; person: Person }

export const LESSON_LEVELS = ["beginner", "intermediate", "advanced"] as const
export type LessonLevel = (typeof LESSON_LEVELS)[number]

export const LESSON_LEVEL_NAME: Record<LessonLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
}

/** Languages with their own lesson list. */
export type LessonLanguage = "spanish" | "french"

export type Lesson = {
  id: string
  language: LessonLanguage
  title: string
  level: LessonLevel
  /** One line in the lesson's language that shows what the lesson is about. */
  sample: string
  minutes: number
  steps: LessonStep[]
  /** `drill` hands off to a one-off conjugation round of these tenses. */
  finish: { title: string; recap: string[]; drill?: { tenses: TenseId[]; label: string } }
}

const SI_CLAUSES: Lesson = {
  id: "si-clauses",
  language: "spanish",
  level: "advanced",
  title: "If I had…",
  sample: "Si tuviera tiempo, viajaría.",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "Talking about what isn't true",
      blocks: [
        { type: "text", text: "To imagine a situation that isn't real right now, Spanish uses two parts." },
        {
          type: "pattern",
          parts: [{ text: "si" }, { text: "imperfect subjunctive", key: true }, { text: "conditional", key: true }],
        },
        { type: "example", target: "Si **tuviera** más tiempo, **leería** más.", en: "If I had more time, I'd read more." },
        {
          type: "example",
          target: "Si **viviéramos** en Madrid, **iríamos** al Prado cada semana.",
          en: "If we lived in Madrid, we'd go to the Prado every week.",
        },
        { type: "note", text: "The order can flip: _Leería más si tuviera tiempo._" },
      ],
    },
    {
      kind: "teach",
      title: "Possible or imagined?",
      blocks: [
        { type: "text", text: "If the situation could really happen, keep it simple: present after _si_, then future or present." },
        { type: "example", label: "Possible", target: "Si **tengo** tiempo, **leeré**.", en: "If I have time, I'll read. (I might.)" },
        { type: "example", label: "Imagined", target: "Si **tuviera** tiempo, **leería**.", en: "If I had time, I'd read. (I don't.)" },
        { type: "note", text: "One rule that never bends: the conditional never comes right after _si_." },
      ],
    },
    {
      kind: "choice",
      text: "Si yo ___ rico, viajaría por todo el mundo.",
      options: [
        { text: "fuera", right: true, why: "An imagined situation, so imperfect subjunctive after si." },
        { text: "era", why: "Era is the imperfect indicative: it describes the past, not something imagined." },
        { text: "sería", why: "The conditional belongs in the other half (viajaría). It never comes right after si." },
      ],
    },
    {
      kind: "choice",
      text: "Si mañana hace sol, ___ a la playa.",
      options: [
        { text: "iremos", right: true, why: "Hace (present) means a real possibility, so the result is plain future." },
        { text: "iríamos", why: "The conditional is for imagined situations. Hace sol is a real possibility, so use the future." },
        { text: "fuéramos", why: "The subjunctive goes after si, and only for something imagined. Here the result needs the future." },
      ],
    },
    { kind: "type", prompt: "Your turn", text: "Si nosotros ___ cerca del mar, nadaríamos cada día.", verb: "vivir", tense: "impsubj", person: 3 },
    { kind: "type", prompt: "Your turn", text: "Si ella ___, te ayudaría.", verb: "poder", tense: "impsubj", person: 2 },
    { kind: "type", prompt: "Now the other half", text: "Si tuviera hambre, ___ algo.", verb: "comer", tense: "conditional", person: 0 },
  ],
  finish: {
    title: "You can talk about what isn't true",
    recap: [
      "Imagined: _si_ + imperfect subjunctive, then conditional.",
      "Possible: _si_ + present, then future or present.",
      "Never put the conditional right after _si_.",
    ],
    drill: { tenses: ["impsubj"], label: "Drill the imperfect subjunctive" },
  },
}

const SER_ESTAR: Lesson = {
  id: "ser-estar",
  language: "spanish",
  level: "beginner",
  title: "Ser or estar",
  sample: "Es aburrido / está aburrido.",
  minutes: 5,
  steps: [
    {
      kind: "teach",
      title: "Two verbs for “to be”",
      blocks: [
        {
          type: "text",
          text: "Spanish splits “to be” in two. **Ser** says what something is: identity, origin, job, time, what it's made of. **Estar** says where it is or how it is right now.",
        },
        { type: "example", label: "Ser", target: "Mi madre **es** médica.", en: "My mother is a doctor." },
        { type: "example", label: "Estar", target: "Mi madre **está** cansada.", en: "My mother is tired." },
        { type: "note", text: "A quick test: is it what the thing is, or how it's doing?" },
      ],
    },
    {
      kind: "teach",
      title: "Same word, different meaning",
      blocks: [
        { type: "text", text: "Some adjectives change meaning depending on which verb they follow." },
        { type: "example", target: "La película **es** aburrida.", en: "The film is boring." },
        { type: "example", target: "**Estoy** aburrido.", en: "I'm bored." },
        { type: "example", target: "Juan **es** listo. / Juan **está** listo.", en: "Juan is clever. / Juan is ready." },
        {
          type: "note",
          text: "Two exceptions to memorize: where an event takes place uses ser (_La fiesta es en mi casa_), and _muerto_ takes estar (_El pez está muerto_).",
        },
      ],
    },
    {
      kind: "choice",
      text: "Madrid ___ en España.",
      options: [
        { text: "está", right: true, why: "Where a place is: estar." },
        { text: "es", why: "Ser says what something is. For where something is, use estar." },
      ],
    },
    {
      kind: "choice",
      text: "La fiesta ___ en mi casa el sábado.",
      options: [
        { text: "es", right: true, why: "Where an event takes place uses ser. It's the classic exception." },
        { text: "está", why: "Estar is for where things and people are. Events are the exception: they take ser." },
      ],
    },
    {
      kind: "choice",
      text: "No puedo salir hoy, ___ enferma.",
      options: [
        { text: "estoy", right: true, why: "Being sick is a condition, so estar." },
        { text: "soy", why: "Ser would make being sick part of who you are. A condition takes estar." },
      ],
    },
    {
      kind: "choice",
      text: "Mi hermano ___ muy listo: siempre saca buenas notas.",
      options: [
        { text: "es", right: true, why: "Ser + listo means clever, which fits the good grades." },
        { text: "está", why: "Estar + listo means ready. Good grades point to clever, which takes ser." },
      ],
    },
    { kind: "type", prompt: "Your turn", text: "Mis padres ___ de Colombia.", verb: "ser", tense: "present", person: 5 },
    { kind: "type", prompt: "Your turn", text: "¿Dónde ___ las llaves?", verb: "estar", tense: "present", person: 5 },
  ],
  finish: {
    title: "You can choose between ser and estar",
    recap: [
      "_Ser_: identity, origin, job, time, and where events happen.",
      "_Estar_: location and how things are right now.",
      "Some adjectives change meaning: _es listo_ (clever), _está listo_ (ready).",
    ],
    drill: { tenses: ["present"], label: "Drill the present tense" },
  },
}

const PRETERITE_IMPERFECT: Lesson = {
  id: "preterite-imperfect",
  language: "spanish",
  level: "intermediate",
  title: "Preterite or imperfect",
  sample: "Llovía cuando salí.",
  minutes: 5,
  steps: [
    {
      kind: "teach",
      title: "Two pasts, two jobs",
      blocks: [
        {
          type: "text",
          text: "Spanish has two simple past tenses. The **preterite** tells what happened: finished events. The **imperfect** sets the scene: what was going on, what used to happen, what things were like.",
        },
        { type: "example", label: "Preterite", target: "Ayer **comí** paella.", en: "Yesterday I ate paella." },
        {
          type: "example",
          label: "Imperfect",
          target: "De niño **comía** paella los domingos.",
          en: "As a kid I used to eat paella on Sundays.",
        },
        { type: "note", text: "Think of a film: the imperfect is the background, the preterite is the action." },
      ],
    },
    {
      kind: "teach",
      title: "Together in one sentence",
      blocks: [
        { type: "text", text: "They often meet: the imperfect sets up what was going on, and the preterite interrupts it." },
        { type: "example", target: "**Llovía** cuando **salí** de casa.", en: "It was raining when I left the house." },
        { type: "example", target: "Mientras **leía**, **sonó** el teléfono.", en: "While I was reading, the phone rang." },
        {
          type: "note",
          text: "Clue words help: _ayer, anoche, de repente_ point to the preterite; _siempre, de niño, mientras_ to the imperfect.",
        },
      ],
    },
    {
      kind: "choice",
      text: "Cuando era pequeña, ___ en un pueblo.",
      options: [
        { text: "vivía", right: true, why: "How things used to be is background, so imperfect." },
        { text: "viví", why: "The preterite makes it one finished event. Cuando era pequeña describes a stretch of time." },
      ],
    },
    {
      kind: "choice",
      text: "Anoche ___ una película muy buena.",
      options: [
        { text: "vi", right: true, why: "Anoche marks one finished event: preterite." },
        { text: "veía", why: "The imperfect describes something ongoing or habitual, not one film last night." },
      ],
    },
    {
      kind: "choice",
      text: "Mientras yo ___, mi hermano cocinaba.",
      options: [
        { text: "trabajaba", right: true, why: "Two actions in progress side by side: both imperfect." },
        { text: "trabajé", why: "The preterite would make your work a finished event. Mientras sets up something in progress." },
      ],
    },
    { kind: "type", prompt: "Your turn", text: "De repente, alguien ___ a la puerta.", verb: "llamar", tense: "preterite", person: 2 },
    { kind: "type", prompt: "Your turn", text: "Todos los veranos mis abuelos nos ___ a la playa.", verb: "llevar", tense: "imperfect", person: 5 },
    { kind: "type", prompt: "Your turn", text: "Ayer ___ tarde al trabajo.", verb: "llegar", tense: "preterite", person: 0 },
  ],
  finish: {
    title: "You can tell the two pasts apart",
    recap: [
      "Preterite: finished events, often with a clear time (_ayer, anoche_).",
      "Imperfect: background, habits and descriptions (_siempre, de niño, mientras_).",
      "Together: the imperfect sets the scene, the preterite interrupts it.",
    ],
    drill: { tenses: ["preterite", "imperfect"], label: "Drill both pasts" },
  },
}

const POR_PARA: Lesson = {
  id: "por-para",
  language: "spanish",
  level: "beginner",
  title: "Por or para",
  sample: "Gracias por todo. Es para ti.",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "Two ways to say “for”",
      blocks: [
        {
          type: "text",
          text: "**Para** points ahead: a goal, a recipient, a destination, a deadline. **Por** explains why or how: a cause, an exchange, a route, a means.",
        },
        { type: "example", label: "Para", target: "Este regalo es **para** ti.", en: "This gift is for you." },
        { type: "example", label: "Para", target: "Estudio **para** aprender.", en: "I study (in order) to learn." },
        { type: "example", label: "Por", target: "Gracias **por** todo.", en: "Thanks for everything." },
        { type: "example", label: "Por", target: "Caminamos **por** el parque.", en: "We walked through the park." },
      ],
    },
    {
      kind: "teach",
      title: "A few more of each",
      blocks: [
        { type: "example", label: "Exchange", target: "Pagué diez euros **por** el libro.", en: "I paid ten euros for the book." },
        { type: "example", label: "Means", target: "Te llamo **por** teléfono.", en: "I'll call you on the phone." },
        { type: "example", label: "Deadline", target: "El informe es **para** el lunes.", en: "The report is due Monday." },
        { type: "example", label: "Destination", target: "Mañana salgo **para** Lima.", en: "Tomorrow I leave for Lima." },
        { type: "note", text: "Quick check: is it pointing ahead (_para_) or explaining why or how (_por_)?" },
      ],
    },
    {
      kind: "choice",
      text: "Salimos ___ Madrid mañana por la mañana.",
      options: [
        { text: "para", right: true, why: "A destination: para." },
        { text: "por", why: "Por Madrid would mean through or around Madrid, not heading there." },
      ],
    },
    {
      kind: "choice",
      text: "Muchas gracias ___ tu ayuda.",
      options: [
        { text: "por", right: true, why: "Thanks look back at the cause: por." },
        { text: "para", why: "Para points to a goal or recipient. What you're thankful for is a cause, so por." },
      ],
    },
    {
      kind: "choice",
      text: "Necesito el informe ___ el viernes.",
      options: [
        { text: "para", right: true, why: "A deadline: para." },
        { text: "por", why: "Por with a time gives a rough period, not a deadline. “By Friday” is para." },
      ],
    },
    {
      kind: "choice",
      text: "Cambié mi bicicleta ___ una guitarra.",
      options: [
        { text: "por", right: true, why: "A swap or exchange: por." },
        { text: "para", why: "Para would mean the bike was meant for a guitar. An exchange takes por." },
      ],
    },
  ],
  finish: {
    title: "You can choose between por and para",
    recap: [
      "_Para_: goals, recipients, destinations, deadlines.",
      "_Por_: causes and thanks, exchanges, routes, means.",
      "Pointing ahead is _para_; explaining why or how is _por_.",
    ],
  },
}

const OJALA: Lesson = {
  id: "ojala",
  language: "spanish",
  level: "intermediate",
  title: "Wishes and hopes",
  sample: "Ojalá que llueva.",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "Ojalá: I hope, if only",
      blocks: [
        {
          type: "text",
          text: "_Ojalá_ means “I hope” or “if only.” It comes from Arabic (“God willing”), it never changes form, and the verb after it is always subjunctive.",
        },
        { type: "example", target: "Ojalá **llueva** mañana.", en: "I hope it rains tomorrow." },
        { type: "example", target: "Ojalá que **puedas** venir.", en: "I hope you can come." },
        { type: "note", text: "The _que_ is optional: _Ojalá venga_ and _Ojalá que venga_ mean the same." },
      ],
    },
    {
      kind: "teach",
      title: "A hope or a wish?",
      blocks: [
        { type: "text", text: "The subjunctive's tense shows how likely you think it is." },
        { type: "example", label: "Possible", target: "Ojalá **tenga** tiempo.", en: "I hope I have time." },
        { type: "example", label: "Unlikely", target: "Ojalá **tuviera** tiempo.", en: "I wish I had time." },
        {
          type: "note",
          text: "_Espero que_ (I hope that) works the same way for real hopes: _Espero que estés bien._",
        },
      ],
    },
    {
      kind: "choice",
      text: "Ojalá ___ buen tiempo el fin de semana.",
      options: [
        { text: "haga", right: true, why: "Ojalá always takes the subjunctive, and this is a real hope, so present." },
        { text: "hace", why: "Hace is indicative. After ojalá the verb is always subjunctive." },
        { text: "hará", why: "The future is indicative too. Ojalá needs the subjunctive." },
      ],
    },
    {
      kind: "choice",
      text: "No tengo coche. ¡Ojalá ___ uno!",
      options: [
        { text: "tuviera", right: true, why: "You don't have one, so it's a wish about what isn't so: imperfect subjunctive." },
        { text: "tenga", why: "Tenga hopes for something possible. You've just said you don't have a car." },
      ],
    },
    { kind: "type", prompt: "Your turn", text: "Espero que ___ bien.", verb: "estar", tense: "subj", person: 1 },
    { kind: "type", prompt: "Your turn", text: "Ojalá que ellos ___ pronto.", verb: "volver", tense: "subj", person: 5 },
    { kind: "type", prompt: "Now a wish", text: "Ojalá ___ hablar japonés.", verb: "saber", tense: "impsubj", person: 0 },
  ],
  finish: {
    title: "You can hope and wish in Spanish",
    recap: [
      "_Ojalá (que)_ is always followed by the subjunctive.",
      "Present subjunctive for real hopes: _Ojalá tenga tiempo._",
      "Imperfect subjunctive for wishes about what isn't so: _Ojalá tuviera tiempo._",
    ],
    drill: { tenses: ["subj", "impsubj"], label: "Drill the subjunctive" },
  },
}

const GUSTAR: Lesson = {
  id: "gustar",
  language: "spanish",
  level: "beginner",
  title: "Me gusta",
  sample: "Me gustan los libros.",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "It pleases me",
      blocks: [
        {
          type: "text",
          text: "Spanish doesn't say “I like the book.” It says the book **is pleasing** to me. So the verb matches the thing you like, not you.",
        },
        { type: "example", label: "One thing", target: "Me **gusta** este libro.", en: "I like this book." },
        { type: "example", label: "More than one", target: "Me **gustan** los libros.", en: "I like books." },
        { type: "example", label: "An activity", target: "Me **gusta** leer.", en: "I like reading." },
        { type: "note", text: "With activities it's always _gusta_, even for two of them: _Me gusta leer y escribir._" },
      ],
    },
    {
      kind: "teach",
      title: "Who likes it?",
      blocks: [
        {
          type: "text",
          text: "The little word in front says who: **me** (I), **te** (you), **le** (he, she, usted), **nos** (we), **os** (you all, in Spain), **les** (they, ustedes).",
        },
        { type: "example", target: "¿**Te** gustan los gatos?", en: "Do you like cats?" },
        { type: "example", target: "A Ana **le** gusta el café.", en: "Ana likes coffee." },
        { type: "text", text: "Other verbs work the same way: _encantar_ (to love), _doler_ (to hurt), _parecer_ (to seem)." },
        { type: "example", target: "Me **duele** la cabeza.", en: "My head hurts." },
        { type: "example", target: "¿Qué te **parece** la idea?", en: "What do you think of the idea?" },
        { type: "note", text: "Naming the person doesn't replace the little word. You need both: _A Ana le gusta._" },
      ],
    },
    {
      kind: "choice",
      text: "Me ___ las películas antiguas.",
      options: [
        { text: "gustan", right: true, why: "The films do the pleasing, and there's more than one: gustan." },
        { text: "gusta", why: "Gusta is for one thing or an activity. Películas is plural." },
        { text: "gusto", why: "The verb matches what you like, not you. Películas is plural, so gustan." },
      ],
    },
    {
      kind: "choice",
      text: "A mi hermana ___ gusta cantar.",
      options: [
        { text: "le", right: true, why: "One person who isn't you or me: le. It stays even though you've said a mi hermana." },
        { text: "se", why: "Se isn't one of the words that go with gustar. For he or she, it's le." },
        { text: "la", why: "La stands for a thing or person directly affected. With gustar, he and she are both le." },
      ],
    },
    {
      kind: "choice",
      text: "Nos ___ nadar y correr.",
      options: [
        { text: "gusta", right: true, why: "Activities always take gusta, even two of them." },
        { text: "gustan", why: "Gustan is for plural things. Activities always take gusta." },
        { text: "gustamos", why: "The verb doesn't match us. Nos already says who likes it." },
      ],
    },
    {
      kind: "choice",
      text: "He caminado mucho y me ___ los pies.",
      options: [
        { text: "duelen", right: true, why: "Doler works like gustar, and pies is plural: duelen." },
        { text: "duele", why: "Duele is for one thing, like la cabeza. Pies is plural." },
      ],
    },
    { kind: "type", prompt: "Your turn", text: "¿Qué te ___ estos zapatos?", verb: "parecer", tense: "present", person: 5 },
  ],
  finish: {
    title: "You can say what you like",
    recap: [
      "The verb matches the thing you like: _me gusta el libro_, _me gustan los libros_.",
      "Activities always take _gusta_.",
      "_Me, te, le, nos, os, les_ say who likes it.",
      "_Encantar_, _doler_ and _parecer_ work the same way.",
    ],
  },
}

const LO_LE: Lesson = {
  id: "lo-le",
  language: "spanish",
  level: "intermediate",
  title: "Lo, la, le",
  sample: "Se lo di ayer.",
  minutes: 5,
  steps: [
    {
      kind: "teach",
      title: "Instead of repeating the noun",
      blocks: [
        {
          type: "text",
          text: "Once everyone knows what you're talking about, **lo, la, los, las** stand in for it. **Le** and **les** stand for the person on the receiving end: to him, to her, to them.",
        },
        { type: "example", target: "¿El libro? **Lo** leí ayer.", en: "The book? I read it yesterday." },
        { type: "example", target: "¿Las llaves? No **las** veo.", en: "The keys? I don't see them." },
        { type: "example", target: "**Le** escribí una carta.", en: "I wrote him (or her) a letter." },
        { type: "note", text: "They go before the verb, or on the end of an infinitive: _Lo quiero leer_ or _Quiero leerlo_." },
        { type: "note", text: "In books from Spain you'll often see _le_ for a man where you'd expect _lo_: _Le vi en la calle_ (I saw him in the street)." },
      ],
    },
    {
      kind: "teach",
      title: "Both at once",
      blocks: [
        { type: "text", text: "When you need two, the person comes first, then the thing." },
        { type: "example", target: "**Me lo** contó ayer.", en: "She told me about it yesterday." },
        { type: "text", text: "There's one twist: before lo, la, los or las, **le and les turn into se**." },
        { type: "example", label: "One", target: "**Le** di el libro.", en: "I gave her the book." },
        { type: "example", label: "Both", target: "**Se lo** di.", en: "I gave it to her." },
        { type: "note", text: "So _se lo_ can mean it to him, to her, to you (usted) or to them. The rest of the sentence tells you which." },
      ],
    },
    {
      kind: "choice",
      text: "Esta carta ___ escribí anoche.",
      options: [
        { text: "la", right: true, why: "It stands for la carta, the thing written: la." },
        { text: "lo", why: "Lo is for masculine things. Carta is feminine." },
        { text: "le", why: "Le is the person who receives something. Here you need the letter itself." },
      ],
    },
    {
      kind: "choice",
      text: "Vi a Pedro y ___ di las gracias.",
      options: [
        { text: "le", right: true, why: "You gave thanks, and Pedro received them: le." },
        { text: "lo", why: "Lo would make Pedro the thing you gave. He's the one receiving, so le." },
        { text: "se", why: "Le only turns into se before lo, la, los or las. Here it's followed by the verb." },
      ],
    },
    {
      kind: "choice",
      text: "Marta quería el libro, así que ___ lo di.",
      options: [
        { text: "se", right: true, why: "It's le (to her), and before lo it turns into se." },
        { text: "le", why: "Right idea, but le lo never happens. Before lo, le turns into se." },
        { text: "la", why: "Marta receives the book, so you'd start from le, which turns into se before lo." },
      ],
    },
    {
      kind: "choice",
      text: "Necesitamos los billetes. Voy a ___ mañana.",
      options: [
        { text: "comprarlos", right: true, why: "Los stands for los billetes, attached to the infinitive. Los voy a comprar works too." },
        { text: "los comprar", why: "Before an infinitive it can't stand alone. Attach it (comprarlos), or put it before voy." },
        { text: "comprarles", why: "Les would be the people you're buying for. The tickets are los." },
      ],
    },
  ],
  finish: {
    title: "You can follow lo, la and le",
    recap: [
      "_Lo, la, los, las_: the thing or person itself.",
      "_Le, les_: the person who receives something.",
      "Person first, then thing: _me lo contó_.",
      "_Le_ + _lo_ becomes _se lo_.",
    ],
  },
}

const SE: Lesson = {
  id: "se",
  language: "spanish",
  level: "intermediate",
  title: "The little word se",
  sample: "La puerta se abrió.",
  minutes: 5,
  steps: [
    {
      kind: "teach",
      title: "Doing it to yourself",
      blocks: [
        { type: "text", text: "**Se** is on almost every page, and it has a few jobs. The first: someone does something to themselves." },
        { type: "example", target: "Ana **se** lava las manos.", en: "Ana washes her hands." },
        { type: "text", text: "With some verbs, adding se shifts the meaning." },
        { type: "example", label: "Dormir", target: "Duerme ocho horas.", en: "She sleeps eight hours." },
        { type: "example", label: "Dormirse", target: "**Se** duerme en el sofá.", en: "She falls asleep on the sofa." },
        { type: "note", text: "Se is for él, ella, usted and the plurals. For the rest it's me, te, nos, os: _me lavo_, _nos lavamos_." },
      ],
    },
    {
      kind: "teach",
      title: "When nobody is named",
      blocks: [
        { type: "text", text: "Spanish also uses **se** when who did it is unknown, or doesn't matter." },
        { type: "example", label: "It just happened", target: "La puerta **se** abrió.", en: "The door opened." },
        { type: "example", label: "People in general", target: "Aquí **se** come bien.", en: "You eat well here." },
        { type: "example", label: "For sale", target: "**Se venden** libros.", en: "Books for sale." },
        { type: "example", label: "By accident", target: "**Se me** cayó el vaso.", en: "I dropped the glass. (It fell, and it happened to me.)" },
        { type: "note", text: "With things, the verb matches: _se vende pan_, _se venden libros_." },
      ],
    },
    {
      kind: "choice",
      text: "Estaba muy cansada y ___ durmió en el tren.",
      options: [
        { text: "se", right: true, why: "She fell asleep: dormirse, so se durmió." },
        { text: "la", why: "La would be someone else she put to sleep. She fell asleep herself: se." },
        { text: "le", why: "Le is someone who receives something. Falling asleep is dormirse, with se." },
      ],
    },
    {
      kind: "choice",
      text: "En este pueblo ___ vive muy bien.",
      options: [
        { text: "se", right: true, why: "People in general live well here: se vive." },
        { text: "lo", why: "Lo stands for a thing. For people in general, use se." },
        { text: "le", why: "Le is someone who receives something. For people in general, use se." },
      ],
    },
    {
      kind: "choice",
      text: "En esta tienda se ___ libros antiguos.",
      options: [
        { text: "venden", right: true, why: "The verb matches the things sold, and libros is plural." },
        { text: "vende", why: "Vende goes with one thing: se vende pan. Libros is plural." },
        { text: "vendo", why: "Vendo means I sell. With se, nobody in particular is selling." },
      ],
    },
    {
      kind: "choice",
      text: "¡Perdón! Se ___ cayó el vaso.",
      options: [
        { text: "me", right: true, why: "The glass fell, and it happened to you: se me cayó." },
        { text: "yo", why: "The glass is what fell, not you. The person it happened to is me." },
        { text: "lo", why: "Lo would be a thing. Here you need who it happened to: me." },
      ],
    },
  ],
  finish: {
    title: "You can read se when you meet it",
    recap: [
      "To yourself: _se lava las manos_.",
      "A shift in meaning: _dormir_ (sleep), _dormirse_ (fall asleep).",
      "Nobody named: _se abrió_, _se come bien_, _se venden libros_.",
      "By accident: _se me cayó_.",
      "Before lo or la, it can be _le_ in disguise: _se lo di_.",
    ],
  },
}

const CUANDO: Lesson = {
  id: "cuando",
  language: "spanish",
  level: "advanced",
  title: "When it happens",
  sample: "Cuando llegue, te llamo.",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "It hasn't happened yet",
      blocks: [
        {
          type: "text",
          text: "When _cuando_ points to something still to come, the verb after it goes in the **present subjunctive**. English just uses the present.",
        },
        { type: "example", target: "Cuando **llegue** a casa, te llamo.", en: "When I get home, I'll call you." },
        { type: "example", target: "Cuando **sea** mayor, seré médica.", en: "When I grow up, I'll be a doctor." },
        {
          type: "note",
          text: "The future tense doesn't go here: not _cuando llegaré_. It's fine in a question, where cuándo has an accent: _¿Cuándo llegarás?_",
        },
      ],
    },
    {
      kind: "teach",
      title: "Habit, past, or still to come?",
      blocks: [
        { type: "text", text: "If it happens regularly or already happened, there's no subjunctive." },
        { type: "example", label: "Habit", target: "Cuando **llego** a casa, ceno.", en: "When I get home, I have dinner." },
        { type: "example", label: "Past", target: "Cuando **llegué** a casa, cené.", en: "When I got home, I had dinner." },
        { type: "example", label: "Still to come", target: "Cuando **llegue** a casa, cenaré.", en: "When I get home, I'll have dinner." },
        { type: "text", text: "_Hasta que_ (until) and _en cuanto_ (as soon as) follow the same rule." },
        { type: "example", target: "Espera aquí hasta que **vuelva**.", en: "Wait here until I come back." },
        { type: "note", text: "_Antes de que_ (before) always takes the subjunctive: by definition, it hasn't happened yet." },
      ],
    },
    {
      kind: "choice",
      text: "Cuando ___ a Madrid mañana, te escribiré.",
      options: [
        { text: "llegue", right: true, why: "Tomorrow is still to come, so present subjunctive." },
        { text: "llego", why: "Llego is for a habit. Mañana hasn't happened yet, so llegue." },
        { text: "llegaré", why: "The future goes in the other half (escribiré), not after cuando." },
      ],
    },
    {
      kind: "choice",
      text: "Cuando ___ a casa, siempre me quito los zapatos.",
      options: [
        { text: "llego", right: true, why: "Siempre makes it a habit, so plain present." },
        { text: "llegue", why: "The subjunctive is for something still to come. Siempre makes this a habit." },
      ],
    },
    {
      kind: "choice",
      text: "Anoche, cuando ___, ya dormían todos.",
      options: [
        { text: "llegué", right: true, why: "Last night already happened: preterite, with the accent." },
        { text: "llegue", why: "One accent apart. Llegue is still to come; llegué already happened." },
        { text: "llego", why: "Llego is for a habit. Anoche is one night in the past." },
      ],
    },
    { kind: "type", prompt: "Your turn", text: "Cuando ___ tiempo, leeré ese libro.", verb: "tener", tense: "subj", person: 0 },
    { kind: "type", prompt: "Your turn", text: "No me iré hasta que me ___ la verdad.", verb: "decir", tense: "subj", person: 1 },
    { kind: "type", prompt: "Your turn", text: "En cuanto lo ___, te llamaré.", verb: "saber", tense: "subj", person: 0 },
  ],
  finish: {
    title: "You can talk about what's still to come",
    recap: [
      "Still to come: _cuando_ + present subjunctive.",
      "Habits and the past: no subjunctive.",
      "_Hasta que_ and _en cuanto_ follow the same rule.",
      "_Antes de que_ always takes the subjunctive.",
    ],
    drill: { tenses: ["subj"], label: "Drill the present subjunctive" },
  },
}

const FR_TU_VOUS: Lesson = {
  id: "fr-tu-vous",
  language: "french",
  level: "beginner",
  title: "Tu or vous",
  sample: "Tu viens ? / Vous venez ?",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "Two ways to say “you”",
      blocks: [
        { type: "text", text: "French has two words for “you”, and picking one says how well you know the person." },
        {
          type: "text",
          text: "Use **tu** with one person you know well: a friend, family, a child. Use **vous** with someone you don't know well, or with any group.",
        },
        { type: "example", target: "**Tu** as faim ?", en: "Are you hungry? (to a friend)" },
        { type: "example", target: "**Vous** avez l'heure, s'il vous plaît ?", en: "Do you have the time, please? (to a stranger)" },
        { type: "example", target: "Les enfants, **vous** êtes prêts ?", en: "Kids, are you ready?" },
        { type: "note", text: "_Vous_ is also the plural: talking to a group, even of friends, always use _vous_." },
      ],
    },
    {
      kind: "teach",
      title: "The verb changes too",
      blocks: [
        { type: "text", text: "The verb ending follows the pronoun, so it's a second clue to which one you need." },
        { type: "example", target: "tu **parles** · vous **parlez**", en: "you speak" },
        { type: "example", target: "tu **es** · vous **êtes**", en: "you are" },
        { type: "example", target: "tu **as** · vous **avez**", en: "you have" },
        {
          type: "note",
          text: "With an adult you've just met, start with _vous_. If they'd rather use _tu_, they'll say so: _On peut se tutoyer ?_",
        },
      ],
    },
    {
      kind: "choice",
      text: "Bonjour madame, ___ cherchez quelque chose ?",
      options: [
        { text: "vous", right: true, why: "A shop assistant speaks to a customer with vous, and cherchez is the vous form." },
        { text: "tu", why: "Cherchez ends in -ez, which goes with vous. Staff also speak to customers with vous." },
      ],
    },
    {
      kind: "choice",
      text: "Maman, ___ veux un café ?",
      options: [
        { text: "tu", right: true, why: "Most families use tu with each other, and veux is the tu form." },
        { text: "vous", why: "Vous would need voulez. And with one parent you normally use tu." },
      ],
    },
    {
      kind: "choice",
      text: "Paul et Marie, ___ venez ce soir ?",
      options: [
        { text: "vous", right: true, why: "Two people, so vous, even though they're friends." },
        { text: "tu", why: "Tu is for one person only. Talking to Paul and Marie together takes vous." },
      ],
    },
    {
      kind: "choice",
      text: "Excusez-moi, monsieur, vous ___ anglais ?",
      options: [
        { text: "parlez", right: true, why: "Vous takes the -ez ending: vous parlez." },
        { text: "parles", why: "Parles is the tu form. With vous it's parlez." },
      ],
    },
  ],
  finish: {
    title: "You can choose between tu and vous",
    recap: [
      "_Tu_: one person you know well, or a child.",
      "_Vous_: someone you don't know well, or any group.",
      "The verb changes with it: _tu parles_, _vous parlez_.",
    ],
  },
}

const FR_ARTICLES: Lesson = {
  id: "fr-articles",
  language: "french",
  level: "beginner",
  title: "Le, la, les",
  sample: "le livre, la table, les clés",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "Every noun has a gender",
      blocks: [
        { type: "text", text: "Every French noun is masculine or feminine, and the word for “the” shows which." },
        { type: "example", label: "Masculine", target: "**le** livre", en: "the book" },
        { type: "example", label: "Feminine", target: "**la** table", en: "the table" },
        { type: "example", label: "Plural", target: "**les** livres, **les** tables", en: "the books, the tables" },
        { type: "note", text: "Before a vowel or a silent h, le and la both shorten to l': _l'ami_, _l'école_, _l'hôtel_." },
      ],
    },
    {
      kind: "teach",
      title: "“A” and “some”",
      blocks: [
        { type: "text", text: "“A” follows the gender too: **un** for masculine, **une** for feminine, and **des** (“some”) for plural." },
        { type: "example", target: "**un** chat et **une** souris", en: "a cat and a mouse" },
        { type: "example", target: "J'ai **des** amis à Paris.", en: "I have friends in Paris." },
        { type: "note", text: "English often leaves plurals bare, but French always puts a word in front: _des amis_." },
        { type: "note", text: "Learn each noun with its article: not just _livre_, but _le livre_." },
      ],
    },
    {
      kind: "choice",
      text: "J'ouvre ___ porte.",
      options: [
        { text: "la", right: true, why: "Porte is feminine, so “the door” is la porte." },
        { text: "le", why: "Le is for masculine nouns. Porte is feminine." },
        { text: "les", why: "Les is for more than one. Here it's a single door." },
      ],
    },
    {
      kind: "choice",
      text: "Il y a ___ chien dans le jardin.",
      options: [
        { text: "un", right: true, why: "Chien is masculine and there's one of it: un chien." },
        { text: "une", why: "Une is for feminine nouns. Chien is masculine." },
        { text: "des", why: "Des means “some”, for more than one. Here it's one dog." },
      ],
    },
    {
      kind: "choice",
      text: "Nous avons ___ questions.",
      options: [
        { text: "des", right: true, why: "More than one question, and no particular ones: des." },
        { text: "une", why: "Une is for one thing. Questions is plural." },
        { text: "la", why: "La is singular. Questions is plural, so it needs des (or les)." },
      ],
    },
    {
      kind: "choice",
      text: "Où sont ___ clés de la voiture ?",
      options: [
        { text: "les", right: true, why: "Particular keys (the car keys), and more than one: les." },
        { text: "la", why: "La is singular. Clés is plural." },
        { text: "des", why: "Des is “some”. These are particular keys, the car's, so it's les." },
      ],
    },
  ],
  finish: {
    title: "You can say “the” and “a” in French",
    recap: [
      "_le_ (masculine), _la_ (feminine), _les_ (plural): “the”.",
      "_un_, _une_, _des_: “a” and “some”.",
      "Before a vowel, le and la become l': _l'ami_, _l'école_.",
    ],
  },
}

const FR_NEGATION: Lesson = {
  id: "fr-negation",
  language: "french",
  level: "beginner",
  title: "Saying no",
  sample: "Je ne parle pas allemand.",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "Wrap the verb",
      blocks: [
        { type: "text", text: "To make a sentence negative, put **ne** before the verb and **pas** after it." },
        { type: "example", target: "Je **ne** parle **pas** allemand.", en: "I don't speak German." },
        { type: "example", target: "Elle **n'**aime **pas** le café.", en: "She doesn't like coffee." },
        { type: "note", text: "Ne becomes n' before a vowel: _je n'ai pas_." },
        { type: "note", text: "After a negative, un, une and des become de: _Je n'ai pas de voiture._" },
      ],
    },
    {
      kind: "teach",
      title: "Never, anymore, nothing",
      blocks: [
        { type: "text", text: "Swap pas for another word to change the meaning. Ne stays where it is." },
        { type: "example", target: "Il **ne** mange **jamais** de viande.", en: "He never eats meat." },
        { type: "example", target: "Je **ne** fume **plus**.", en: "I don't smoke anymore." },
        { type: "example", target: "Nous **ne** voyons **rien**.", en: "We can't see anything." },
        { type: "note", text: "In casual speech people often drop ne: _Je sais pas._ Keep it when you write." },
      ],
    },
    {
      kind: "choice",
      text: "Je ___ comprends pas.",
      options: [
        { text: "ne", right: true, why: "Pas comes after the verb, and ne goes before it." },
        { text: "pas", why: "Pas is already after the verb. The word before it is ne." },
        { text: "non", why: "Non answers a question on its own. Inside a sentence, use ne… pas." },
      ],
    },
    {
      kind: "choice",
      text: "J'ai arrêté de fumer : je ne fume ___.",
      options: [
        { text: "plus", right: true, why: "You used to smoke and stopped: ne… plus, “not anymore”." },
        { text: "jamais", why: "Ne… jamais means you never did. But you've just said you stopped." },
        { text: "rien", why: "Ne… rien means “nothing”. Here you need “not anymore”." },
      ],
    },
    {
      kind: "choice",
      text: "Désolé, je n'ai pas ___ voiture.",
      options: [
        { text: "de", right: true, why: "After a negative, une becomes de: pas de voiture." },
        { text: "une", why: "After pas, un and une usually become de." },
        { text: "la", why: "La would mean a particular car. “I don't have a car” is pas de voiture." },
      ],
    },
    {
      kind: "choice",
      text: "Il fait noir, on ne voit ___.",
      options: [
        { text: "rien", right: true, why: "It's dark, so you see nothing: ne… rien." },
        { text: "plus", why: "Ne… plus means “not anymore”. Possible, but the dark means you see nothing at all." },
        { text: "pas rien", why: "Rien takes the place of pas. It's never pas rien." },
      ],
    },
  ],
  finish: {
    title: "You can say no in French",
    recap: [
      "Wrap the verb: _ne_ + verb + _pas_.",
      "Swap pas for _jamais_ (never), _plus_ (anymore), _rien_ (nothing).",
      "After a negative, un, une and des become _de_.",
    ],
  },
}

const FR_AU_DU: Lesson = {
  id: "fr-au-du",
  language: "french",
  level: "beginner",
  title: "Au, du",
  sample: "Je vais au cinéma.",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "À + le = au",
      blocks: [
        { type: "text", text: "À (to, at) merges with le and les into one word: à + le = **au**, à + les = **aux**." },
        { type: "example", target: "Je vais **au** cinéma.", en: "I'm going to the cinema." },
        { type: "example", target: "Elle parle **aux** enfants.", en: "She's talking to the children." },
        { type: "example", target: "On va **à la** plage.", en: "We're going to the beach." },
        { type: "note", text: "Only le and les merge. _À la_ and _à l'_ never change: _à l'école_." },
      ],
    },
    {
      kind: "teach",
      title: "De + le = du",
      blocks: [
        { type: "text", text: "De (of, from) follows the same rule: de + le = **du**, de + les = **des**." },
        { type: "example", target: "Je reviens **du** marché.", en: "I'm coming back from the market." },
        { type: "example", target: "la chambre **des** enfants", en: "the children's room" },
        { type: "example", target: "la porte **de la** maison", en: "the door of the house" },
        { type: "note", text: "Again, _de la_ and _de l'_ stay as they are." },
      ],
    },
    {
      kind: "choice",
      text: "Ce soir, nous allons ___ restaurant.",
      options: [
        { text: "au", right: true, why: "Restaurant is masculine (le restaurant), and à + le makes au." },
        { text: "à le", why: "À le always merges into au." },
        { text: "à la", why: "Restaurant is masculine, so it's le, and à + le makes au." },
      ],
    },
    {
      kind: "choice",
      text: "Mon frère habite ___ États-Unis.",
      options: [
        { text: "aux", right: true, why: "It's les États-Unis, and à + les makes aux." },
        { text: "au", why: "Au is à + le. États-Unis is plural (les), so it's aux." },
        { text: "à les", why: "À les always merges into aux." },
      ],
    },
    {
      kind: "choice",
      text: "Elle sort ___ bureau à six heures.",
      options: [
        { text: "du", right: true, why: "Bureau is masculine (le bureau), and de + le makes du." },
        { text: "de le", why: "De le always merges into du." },
        { text: "de la", why: "Bureau is masculine, so de + le makes du." },
      ],
    },
    {
      kind: "choice",
      text: "Tu as le numéro ___ pharmacie ?",
      options: [
        { text: "de la", right: true, why: "Pharmacie is feminine. Only le and les merge, so de la stays." },
        { text: "du", why: "Du is de + le. Pharmacie is feminine (la pharmacie)." },
        { text: "des", why: "Des is de + les, for plural. Here it's one pharmacy." },
      ],
    },
  ],
  finish: {
    title: "You can use au and du",
    recap: [
      "_à + le = au_, _à + les = aux_.",
      "_de + le = du_, _de + les = des_.",
      "_À la_, _à l'_, _de la_ and _de l'_ never change.",
    ],
  },
}

const FR_PASSE_COMPOSE: Lesson = {
  id: "fr-passe-compose",
  language: "french",
  level: "intermediate",
  title: "What happened",
  sample: "J'ai mangé, puis je suis parti.",
  minutes: 5,
  steps: [
    {
      kind: "teach",
      title: "Two words for one past",
      blocks: [
        { type: "text", text: "To say what happened, French usually takes **avoir** in the present and adds a past form of the verb." },
        { type: "example", target: "J'**ai mangé** une pomme.", en: "I ate an apple." },
        { type: "example", target: "Nous **avons fini** le livre.", en: "We finished the book." },
        { type: "example", target: "Elle n'**a** pas **vu** le film.", en: "She didn't see the film." },
        { type: "note", text: "Verbs in -er end in -é (_mangé_), and most in -ir end in -i (_fini_). Some you learn one by one: _vu, fait, pris_." },
        { type: "note", text: "Novels often use a one-word past instead: _il mangea_ means the same as _il a mangé_." },
      ],
    },
    {
      kind: "teach",
      title: "Some verbs take être",
      blocks: [
        { type: "text", text: "A small group, mostly about coming, going and staying, uses **être** instead." },
        { type: "example", target: "Paul **est allé** au marché.", en: "Paul went to the market." },
        { type: "example", target: "Marie **est arrivée** hier.", en: "Marie arrived yesterday." },
        { type: "example", target: "Ils **sont partis** tôt.", en: "They left early." },
        { type: "note", text: "With être, the ending matches the person: add -e for a woman, -s for a group." },
        {
          type: "note",
          text: "Others in the group: _venir, entrer, sortir, rester, tomber, naître, mourir_, plus every verb with se: _elle s'est levée_.",
        },
      ],
    },
    {
      kind: "choice",
      text: "Hier soir, nous ___ regardé un film.",
      options: [
        { text: "avons", right: true, why: "Regarder isn't one of the coming and going verbs, so avoir." },
        { text: "sommes", why: "Sommes is être, for verbs like aller and partir. Regarder takes avoir." },
      ],
    },
    {
      kind: "choice",
      text: "Marie ___ tombée dans la rue.",
      options: [
        { text: "est", right: true, why: "Tomber is in the être group. The extra -e in tombée is a clue too." },
        { text: "a", why: "A is avoir. Tomber is one of the small group that takes être." },
      ],
    },
    {
      kind: "choice",
      text: "Mes parents sont ___ ce matin.",
      options: [
        { text: "partis", right: true, why: "With être the ending matches, and mes parents is plural: partis." },
        { text: "parti", why: "Parti is for one man. Mes parents is plural, so add -s." },
        { text: "partir", why: "Partir is “to leave”. After sont you need the past form: partis." },
      ],
    },
    {
      kind: "choice",
      text: "Paul n'a pas ___ son café.",
      options: [
        { text: "fini", right: true, why: "Verbs like finir end in -i in the past form: fini." },
        { text: "finir", why: "Finir is “to finish”. After a you need the past form: fini." },
        { text: "finit", why: "Finit already means “finishes”. After a you need the past form: fini." },
      ],
    },
  ],
  finish: {
    title: "You can say what happened in French",
    recap: [
      "Most verbs: _avoir_ + past form, _j'ai mangé_.",
      "Coming, going and staying: _être_ + past form, _il est parti_.",
      "With être, the ending matches the person: _elle est partie_.",
    ],
  },
}

const FR_LE_LUI: Lesson = {
  id: "fr-le-lui",
  language: "french",
  level: "intermediate",
  title: "Le, la, lui",
  sample: "Je le vois. Je lui parle.",
  minutes: 4,
  steps: [
    {
      kind: "teach",
      title: "Instead of repeating the noun",
      blocks: [
        {
          type: "text",
          text: "Before a noun, le, la and les mean “the”. Before a verb, **le, la, les** mean “him”, “her”, “it” or “them”.",
        },
        { type: "example", target: "Ce livre ? Je **le** lis.", en: "This book? I'm reading it." },
        { type: "example", target: "Marie ? Je **la** connais bien.", en: "Marie? I know her well." },
        { type: "example", target: "Tes clés ? Je ne **les** vois pas.", en: "Your keys? I don't see them." },
        { type: "note", text: "Before a vowel, le and la become l': _Je l'aime._" },
      ],
    },
    {
      kind: "teach",
      title: "To him, to her: lui",
      blocks: [
        { type: "text", text: "When the verb needs **à** before the person, use **lui** for one person and **leur** for several." },
        { type: "example", label: "Parler à", target: "Je parle à Marie. Je **lui** parle.", en: "I'm talking to Marie. I'm talking to her." },
        { type: "example", label: "Écrire à", target: "Il écrit à ses parents. Il **leur** écrit.", en: "He writes to his parents. He writes to them." },
        { type: "note", text: "Before a verb, _lui_ means both to him and to her." },
        {
          type: "note",
          text: "Some don't match English: _demander à_ (to ask someone) takes lui, but _écouter_ (to listen to) takes le or la.",
        },
      ],
    },
    {
      kind: "choice",
      text: "J'adore cette chanson. Je ___ chante souvent.",
      options: [
        { text: "la", right: true, why: "It stands for cette chanson, which is feminine: la." },
        { text: "le", why: "Le is for masculine things. Chanson is feminine." },
        { text: "lui", why: "Lui means to him or to her. You sing the song itself: la." },
      ],
    },
    {
      kind: "choice",
      text: "J'appelle ma sœur et je ___ demande son adresse.",
      options: [
        { text: "lui", right: true, why: "It's demander à quelqu'un, and she's one person: lui." },
        { text: "la", why: "English says “ask her”, but French says demander à, so it's lui." },
        { text: "leur", why: "Leur is for several people. Ma sœur is one person." },
      ],
    },
    {
      kind: "choice",
      text: "Tes amis sont là. Tu ___ vois ?",
      options: [
        { text: "les", right: true, why: "You see someone directly, with no à, and there are several: les." },
        { text: "leur", why: "Leur is for verbs with à, like parler à. Voir has no à." },
        { text: "le", why: "Le is for one. Tes amis is plural." },
      ],
    },
    {
      kind: "choice",
      text: "Nos voisins sont gentils. Nous ___ parlons souvent.",
      options: [
        { text: "leur", right: true, why: "It's parler à, and there are several neighbors: leur." },
        { text: "les", why: "Les is for verbs without à. You talk to people: parler à." },
        { text: "lui", why: "Lui is for one person. Nos voisins is plural." },
      ],
    },
  ],
  finish: {
    title: "You can follow le, la and lui",
    recap: [
      "_Le, la, les_ before a verb: him, her, it, them.",
      "_Lui, leur_: to him or her, to them, when the verb takes _à_.",
      "They go right before the verb: _je ne les vois pas_.",
    ],
  },
}

/**
 * Per language, in suggested order: easiest first, so the list's level groups read top to
 * bottom in this order, and the "Up next" lesson is the first one not finished yet.
 */
const LESSONS_BY_LANGUAGE: Record<LessonLanguage, Lesson[]> = {
  spanish: [SER_ESTAR, POR_PARA, GUSTAR, PRETERITE_IMPERFECT, LO_LE, SE, OJALA, CUANDO, SI_CLAUSES],
  french: [FR_TU_VOUS, FR_ARTICLES, FR_NEGATION, FR_AU_DU, FR_PASSE_COMPOSE, FR_LE_LUI],
}

export const LESSONS: Lesson[] = Object.values(LESSONS_BY_LANGUAGE).flat()

/** Learning languages that have lessons; the Learn hub and lesson list open for these. */
export const LESSON_LANGUAGES: LearningLanguage[] = ["spanish", "french"]

/** Lessons for the "I'm learning" language (none for a language without its own list). */
export function lessonsFor(learning: LearningLanguage): Lesson[] {
  return learning === "spanish" || learning === "french" ? LESSONS_BY_LANGUAGE[learning] : []
}

export function findLesson(id: string | undefined): Lesson | undefined {
  return LESSONS.find((l) => l.id === id)
}

export type InlineSegment = { text: string; style?: "highlight" | "target" }

/** Splits `**highlight**` and `_target-language_` markup into segments. */
export function parseInline(text: string): InlineSegment[] {
  const out: InlineSegment[] = []
  const re = /\*\*(.+?)\*\*|_(.+?)_/g
  let last = 0
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) })
    out.push(m[1] != null ? { text: m[1], style: "highlight" } : { text: m[2], style: "target" })
    last = re.lastIndex
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}
