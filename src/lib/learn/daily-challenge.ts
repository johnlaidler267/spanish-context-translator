/**
 * The home page's daily challenge: one real sentence from a Discover book, read in three taps.
 *
 * First a word, then what the verb's tense says, then the whole sentence. It asks the reader to
 * recognize forms rather than type them, because recognizing is what reading takes. The sentences
 * are written out here (no AI call per reader per day) and quoted exactly from the book text
 * seeded in supabase/migrations/0039, so "Read the book" leads to the page they came from.
 */
import type { Person, TenseId } from "@/lib/learn/conjugation"

export type ChallengeOption = { text: string; right?: boolean }

export type DailyChallenge = {
  id: string
  book: { id: string; title: string; author: string }
  /** One line of English that says what's going on, so the sentence isn't read cold. */
  setup: string
  sentence: string
  english: string
  /** `text` is the piece of the sentence being asked about. */
  word: { text: string; options: ChallengeOption[]; why: string }
  verb: {
    text: string
    verb: string
    tense: TenseId
    person: Person
  
    who: string
    label: string
    options: ChallengeOption[]
    why: string
  }
  reading: { question: string; options: ChallengeOption[] }
  /** What makes them want the next page. */
  next: string
}

const SELVA = { id: "c0000001-0000-4000-8000-000000000001", title: "Cuentos de la selva", author: "Horacio Quiroga" }
const LOCURA = {
  id: "c0000001-0000-4000-8000-000000000005",
  title: "Cuentos de amor, de locura y de muerte",
  author: "Horacio Quiroga",
}

const EDAD = { id: "c0000001-0000-4000-8000-000000000002", title: "La Edad de Oro", author: "José Martí" }
const PLATERO = { id: "c0000001-0000-4000-8000-000000000003", title: "Platero y yo", author: "Juan Ramón Jiménez" }
const VENENO = {
  id: "c0000001-0000-4000-8000-000000000004",
  title: "El Capitán Veneno",
  author: "Pedro Antonio de Alarcón",
}

export const DAILY_CHALLENGES: DailyChallenge[] = [
  {
    id: "leia-en-el-comedor",
    book: SELVA,
    setup: "It's bedtime. The children are jumping from bed to bed.",
    sentence: "El padre, que leía en el comedor, los dejaba hacer.",
    english: "Their father, who was reading in the dining room, let them carry on.",
    word: {
      text: "comedor",
      options: [{ text: "the dining room", right: true }, { text: "the food" }, { text: "the bedroom" }],
      why: "Comer is to eat, and -dor can name the place: comedor, the room you eat in.",
    },
    verb: {
      text: "leía",
      verb: "leer",
      tense: "imperfect",
      person: 2,
      who: "he",
      label: "was reading",
      options: [{ text: "he was reading", right: true }, { text: "he will read" }, { text: "he has read" }],
      why: "The imperfect sets the scene. He's in the middle of reading while the children jump.",
    },
    reading: {
      question: "What does the father do about the noise?",
      options: [
        { text: "Nothing. He lets them carry on.", right: true },
        { text: "He gives them something to do." },
        { text: "He leaves them and goes out." },
      ],
    },
    next: "A moment later, the trap he set outside goes off.",
  },
  {
    id: "no-quisieron-comer",
    book: SELVA,
    setup: "The alligators have just sunk a warship. The crew floats past them.",
    sentence: "No quisieron comer a ningún hombre, aunque bien lo merecían.",
    english: "They refused to eat a single man, although the men well deserved it.",
    word: {
      text: "merecían",
      options: [{ text: "deserved", right: true }, { text: "needed" }, { text: "feared" }],
      why: "Merecer is to deserve. Its cousin in English is “merit.”",
    },
    verb: {
      text: "quisieron",
      verb: "querer",
      tense: "preterite",
      person: 5,
      who: "they",
      label: "refused",
      options: [{ text: "they refused to", right: true }, { text: "they don't want to" }, { text: "they wouldn't want to" }],
      why: "The preterite makes it a decision, made and finished. No quiso is stronger than “didn't want to”: it's “refused.”",
    },
    reading: {
      question: "What happens to the men?",
      options: [
        { text: "They're spared, but they had it coming.", right: true },
        { text: "They're spared, because they did nothing wrong." },
        { text: "They're eaten, because they deserved it." },
      ],
    },
    next: "The oldest alligator is about to make one exception.",
  },
  {
    id: "dias-y-dias-sin-moverse",
    book: SELVA,
    setup: "A man has carried a wounded giant tortoise back to his hut.",
    sentence: "La tortuga quedó arrimada a un rincón, y allí pasó días y días sin moverse.",
    english: "The tortoise was left tucked against a corner, and there she spent days and days without moving.",
    word: {
      text: "rincón",
      options: [{ text: "a corner", right: true }, { text: "a blanket" }, { text: "a river" }],
      why: "Rincón is the inside corner of a room. The outside corner of a street is an esquina.",
    },
    verb: {
      text: "pasó",
      verb: "pasar",
      tense: "preterite",
      person: 2,
      who: "she",
      label: "spent",
      options: [{ text: "she spent", right: true }, { text: "she was spending" }, { text: "she would spend" }],
      why: "Days and days is a long time, but it's over. A finished stretch takes the preterite, however long it was.",
    },
    reading: {
      question: "How does the tortoise spend those days?",
      options: [
        { text: "In one spot, completely still.", right: true },
        { text: "Moving from corner to corner." },
        { text: "Waiting for someone to move her." },
      ],
    },
    next: "She gets better. Then the man falls ill, and it's her turn.",
  },
  {
    id: "subio-a-su-canoa",
    book: LOCURA,
    setup: "Deep in the jungle, a snake has bitten a man. His leg is swelling.",
    sentence: "Pero el hombre no quería morir, y descendiendo hasta la costa subió a su canoa.",
    english: "But the man did not want to die, and going down to the riverbank he got into his canoe.",
    word: {
      text: "subió a",
      options: [{ text: "got into", right: true }, { text: "went up to" }, { text: "lifted up" }],
      why: "Subir is to go up, but with a boat, a bus or a train, subir a means to get in or on.",
    },
    verb: {
      text: "quería",
      verb: "querer",
      tense: "imperfect",
      person: 2,
      who: "he",
      label: "wanted",
      options: [{ text: "he wanted", right: true }, { text: "he would want" }, { text: "he has wanted" }],
      why: "A feeling with no clear end takes the imperfect. What he does about it, subió, is one finished action.",
    },
    reading: {
      question: "Why does he get in the canoe?",
      options: [
        { text: "To try to save himself.", right: true },
        { text: "To die out on the river." },
        { text: "To go after the snake." },
      ],
    },
    next: "The nearest town is five hours downriver.",
  },
  {
    id: "tail-like-a-rudder",
    book: SELVA,
    setup: "A tiger has just torn out all the parrot's tail feathers.",
    sentence: "Pero no podía volar bien, porque le faltaba la cola, que es como el timón de los pájaros.",
    english: "But he couldn't fly well, because he was missing his tail, which is like a bird's rudder.",
    word: {
      text: "le faltaba",
      options: [{ text: "he was missing", right: true }, { text: "he was hurt by" }, { text: "he was hiding" }],
      why: "With faltar, the missing thing is the subject: le faltaba la cola, “the tail was missing to him.”",
    },
    verb: {
      text: "podía",
      verb: "poder",
      tense: "imperfect",
      person: 2,
      who: "he",
      label: "could",
      options: [{ text: "he could", right: true }, { text: "he will be able to" }, { text: "he has been able to" }],
      why: "The imperfect says how things were, not what happened once. From then on, flying was hard.",
    },
    reading: {
      question: "Why does the parrot fly badly?",
      options: [{ text: "He has no tail to steer with.", right: true }, { text: "He never learned how." }, { text: "His tail is too heavy." }],
    },
    next: "He's so ashamed that he hides, and the family starts to worry.",
  },
  {
    id: "light-the-fire",
    book: EDAD,
    setup: "A giant wants his dinner. Tiny Meñique refuses to carry the water.",
    sentence: "Enciende el fuego, que yo traeré el agua.",
    english: "Light the fire, and I'll bring the water.",
    word: {
      text: "Enciende",
      options: [{ text: "light", right: true }, { text: "put out" }, { text: "understand" }],
      why: "Encender is to light or switch on: a fire, a lamp, the television.",
    },
    verb: {
      text: "traeré",
      verb: "traer",
      tense: "future",
      person: 0,
      who: "I",
      label: "will bring",
      options: [{ text: "I will bring", right: true }, { text: "I brought" }, { text: "I would bring" }],
      why: "Keep the whole verb and add -é. The giant is making an offer about what comes next.",
    },
    reading: {
      question: "Who is going to carry the water?",
      options: [{ text: "The giant.", right: true }, { text: "Meñique." }, { text: "Both of them." }],
    },
    next: "The giant thinks he has won. Then they sit down to eat.",
  },
  {
    id: "followed-him-de-reojo",
    book: LOCURA,
    setup: "On a ship, a passenger tells a strange story and walks away.",
    sentence: "El capitán lo siguió un rato de reojo.",
    english: "The captain followed him for a while out of the corner of his eye.",
    word: {
      text: "de reojo",
      options: [{ text: "out of the corner of his eye", right: true }, { text: "with his eyes closed" }, { text: "with red eyes" }],
      why: "Ojo is eye. To look de reojo is to look sideways, without turning your head.",
    },
    verb: {
      text: "siguió",
      verb: "seguir",
      tense: "preterite",
      person: 2,
      who: "he",
      label: "followed",
      options: [{ text: "he followed", right: true }, { text: "he was following" }, { text: "he would follow" }],
      why: "Un rato, “a while,” closes it off: it lasted a bit and ended. The e of seguir becomes i here.",
    },
    reading: {
      question: "What does the captain do?",
      options: [{ text: "He watches him without turning his head.", right: true }, { text: "He walks after him down the deck." }, { text: "He looks away." }],
    },
    next: "“What a faker,” he mutters.",
  },
  {
    id: "brought-me-chocolate",
    book: VENENO,
    setup: "The captain is well again, and Angustias no longer sits with him.",
    sentence: "¡Qué tiempos aquellos en que me traía el chocolate y jugábamos al tute!",
    english: "Those were the days, when she brought me my chocolate and we played cards!",
    word: {
      text: "Qué tiempos aquellos",
      options: [{ text: "those were the days", right: true }, { text: "what awful weather" }, { text: "what time was it" }],
      why: "Literally “what times, those!” Tiempo can also be the weather, but not here. Tute is a card game.",
    },
    verb: {
      text: "traía",
      verb: "traer",
      tense: "imperfect",
      person: 2,
      who: "she",
      label: "used to bring",
      options: [{ text: "she used to bring", right: true }, { text: "she will bring" }, { text: "she has brought" }],
      why: "A habit in the past takes the imperfect. She brought it day after day.",
    },
    reading: {
      question: "How does the captain feel?",
      options: [{ text: "He misses her company.", right: true }, { text: "He's glad to be left alone." }, { text: "He's tired of chocolate." }],
    },
    next: "These days, when he calls, somebody else comes.",
  },
  {
    id: "flower-few-days",
    book: PLATERO,
    setup: "A poet shows his donkey a small flower growing by the path.",
    sentence: "Esta flor vivirá pocos días, Platero, pero su recuerdo ha de ser eterno.",
    english: "This flower will live only a few days, Platero, but its memory will be eternal.",
    word: {
      text: "recuerdo",
      options: [{ text: "memory", right: true }, { text: "color" }, { text: "scent" }],
      why: "From recordar, to remember. A recuerdo is a memory, or a souvenir.",
    },
    verb: {
      text: "vivirá",
      verb: "vivir",
      tense: "future",
      person: 2,
      who: "it",
      label: "will live",
      options: [{ text: "it will live", right: true }, { text: "it lived" }, { text: "it would live" }],
      why: "The whole verb plus -á. That accent on the end is the sign of the future.",
    },
    reading: {
      question: "What will last, he says?",
      options: [{ text: "The memory of the flower.", right: true }, { text: "The flower itself." }, { text: "Nothing at all." }],
    },
    next: "He wonders what he could offer autumn to let him keep it.",
  },
  {
    id: "searched-everywhere",
    book: SELVA,
    setup: "The parrot is hiding, ashamed of how he looks without his feathers.",
    sentence: "Lo buscaron por todas partes, pero el loro no apareció.",
    english: "They looked for him everywhere, but the parrot did not turn up.",
    word: {
      text: "por todas partes",
      options: [{ text: "everywhere", right: true }, { text: "in pieces" }, { text: "at every party" }],
      why: "Literally “through all parts.” As a phrase, it just means everywhere.",
    },
    verb: {
      text: "buscaron",
      verb: "buscar",
      tense: "preterite",
      person: 5,
      who: "they",
      label: "looked for",
      options: [{ text: "they looked for", right: true }, { text: "they will look for" }, { text: "they would look for" }],
      why: "A finished search with a finished result. They looked, he didn't appear, and both are preterite.",
    },
    reading: {
      question: "How does the search end?",
      options: [{ text: "They don't find him.", right: true }, { text: "They find him in the garden." }, { text: "He comes out by himself." }],
    },
    next: "They think he's dead. He's in a hollow tree, waiting for his feathers.",
  },
  {
    id: "light-from-the-roof",
    book: EDAD,
    setup: "This is how the Assyrians built their houses.",
    sentence: "No tenían ventanas, sino que les venía la luz del techo.",
    english: "They had no windows; instead, the light came in from the roof.",
    word: {
      text: "techo",
      options: [{ text: "the roof", right: true }, { text: "the floor" }, { text: "the door" }],
      why: "Techo is the roof, or the ceiling when you see it from inside.",
    },
    verb: {
      text: "venía",
      verb: "venir",
      tense: "imperfect",
      person: 2,
      who: "it",
      label: "came",
      options: [{ text: "it came", right: true }, { text: "it will come" }, { text: "it has come" }],
      why: "This is how things used to be, with no end point, so it takes the imperfect.",
    },
    reading: {
      question: "How did light get into the house?",
      options: [{ text: "From above.", right: true }, { text: "Through the windows." }, { text: "Through the door." }],
    },
    next: "Over their doors they carved bulls with human heads.",
  },
  {
    id: "nobody-on-deck",
    book: LOCURA,
    setup: "Eight sailors took over an empty ship. By nightfall it had pulled ahead.",
    sentence: "Al día siguiente lo alcanzamos, pero no vimos a nadie sobre el puente.",
    english: "The next day we caught up with it, but we saw no one on deck.",
    word: {
      text: "puente",
      options: [{ text: "the deck", right: true }, { text: "the river crossing" }, { text: "the mast" }],
      why: "Puente is a bridge. On a ship it can mean the deck.",
    },
    verb: {
      text: "vimos",
      verb: "ver",
      tense: "preterite",
      person: 3,
      who: "we",
      label: "saw",
      options: [{ text: "we saw", right: true }, { text: "we were seeing" }, { text: "we would see" }],
      why: "One look, one result: preterite. No and nadie go together, because Spanish doubles its negatives.",
    },
    reading: {
      question: "What do they find?",
      options: [{ text: "A ship with nobody in sight.", right: true }, { text: "A crew waiting on a bridge." }, { text: "No ship at all." }],
    },
    next: "In the kitchen, a pot of potatoes is still boiling.",
  },
  {
    id: "snakes-gave-a-ball",
    book: SELVA,
    setup: "This is how the story of the flamingos' red legs begins.",
    sentence: "Cierta vez las víboras dieron un gran baile.",
    english: "Once upon a time, the snakes gave a great ball.",
    word: {
      text: "baile",
      options: [{ text: "a dance", right: true }, { text: "a bath" }, { text: "a fight" }],
      why: "From bailar, to dance. Un baile is a dance, or a whole evening of it.",
    },
    verb: {
      text: "dieron",
      verb: "dar",
      tense: "preterite",
      person: 5,
      who: "they",
      label: "gave",
      options: [{ text: "they gave", right: true }, { text: "they were giving" }, { text: "they will give" }],
      why: "It happened once, so preterite. Dar is an -ar verb that borrows -er endings here: dieron.",
    },
    reading: {
      question: "Who is giving the party?",
      options: [{ text: "The snakes.", right: true }, { text: "The flamingos." }, { text: "The frogs." }],
    },
    next: "Everyone dresses up. The flamingos feel plain, and go looking for stockings.",
  },
  {
    id: "dont-marry-me",
    book: VENENO,
    setup: "The captain is in love, and terrified of marriage.",
    sentence: "¡No se case conmigo, aunque yo quiera!",
    english: "Don't marry me, even if I want you to!",
    word: {
      text: "se case",
      options: [{ text: "marry", right: true }, { text: "get tired" }, { text: "go home" }],
      why: "Casarse con is to marry someone. It has casa, house, inside it.",
    },
    verb: {
      text: "quiera",
      verb: "querer",
      tense: "subj",
      person: 0,
      who: "I",
      label: "want",
      options: [{ text: "I may want", right: true }, { text: "I wanted" }, { text: "I will want" }],
      why: "After aunque, the subjunctive says “even if.” He isn't admitting that he does want to.",
    },
    reading: {
      question: "What is he asking her to do?",
      options: [{ text: "Turn him down, whatever he says.", right: true }, { text: "Marry him at once." }, { text: "Go home without him." }],
    },
    next: "She asks what makes him think she'd say yes.",
  },
  {
    id: "slept-the-rest",
    book: EDAD,
    setup: "The king has just thought of a way to get rid of Meñique.",
    sentence: "Y durmió muy tranquilo lo que faltaba de la noche.",
    english: "And he slept very peacefully for the rest of the night.",
    word: {
      text: "lo que faltaba de",
      options: [{ text: "the rest of", right: true }, { text: "the worst of" }, { text: "the first half of" }],
      why: "Faltar is to be missing, or still to come: “what was left of the night.”",
    },
    verb: {
      text: "durmió",
      verb: "dormir",
      tense: "preterite",
      person: 2,
      who: "he",
      label: "slept",
      options: [{ text: "he slept", right: true }, { text: "he was sleeping" }, { text: "he would sleep" }],
      why: "One night's sleep, start to finish, takes the preterite. The o of dormir becomes u here.",
    },
    reading: {
      question: "How does the king sleep?",
      options: [{ text: "Soundly, until morning.", right: true }, { text: "Badly, full of worries." }, { text: "Not at all." }],
    },
    next: "At sunrise he sends for Meñique, in front of the whole court.",
  },
  {
    id: "dawn-was-coming",
    book: SELVA,
    setup: "An anteater has given a mother deer something to show the hunter.",
    sentence: "Y salió corriendo, porque era muy tarde y pronto iba a amanecer.",
    english: "And she ran off, because it was very late and it would soon be dawn.",
    word: {
      text: "amanecer",
      options: [{ text: "to get light", right: true }, { text: "to get dark" }, { text: "to rain" }],
      why: "Amanecer is what the day does at dawn. Its opposite is anochecer.",
    },
    verb: {
      text: "salió",
      verb: "salir",
      tense: "preterite",
      person: 2,
      who: "she",
      label: "left",
      options: [{ text: "she left", right: true }, { text: "she was leaving" }, { text: "she would leave" }],
      why: "Salió is the one finished action. The reasons around it, era and iba, are imperfect.",
    },
    reading: {
      question: "Why does she hurry?",
      options: [{ text: "It will soon be daylight.", right: true }, { text: "It's about to rain." }, { text: "Someone is chasing her." }],
    },
    next: "She's taking her daughter to the one man who may be able to help.",
  },
  {
    id: "turned-my-head",
    book: LOCURA,
    setup: "At the opera, he has seen the woman he lost ten years ago.",
    sentence: "En el segundo o tercer acto no pude más y volví la cabeza.",
    english: "In the second or third act I couldn't take it any longer, and I turned my head.",
    word: {
      text: "no pude más",
      options: [{ text: "I couldn't take any more", right: true }, { text: "I couldn't see any more" }, { text: "I couldn't do any better" }],
      why: "Literally “I could no more.” You say it when you've reached your limit.",
    },
    verb: {
      text: "volví",
      verb: "volver",
      tense: "preterite",
      person: 0,
      who: "I",
      label: "turned",
      options: [{ text: "I turned", right: true }, { text: "I was turning" }, { text: "I would turn" }],
      why: "Volver is usually to return, but volver la cabeza is to turn your head. One movement, so preterite.",
    },
    reading: {
      question: "Why does he turn around?",
      options: [{ text: "He can't resist any longer.", right: true }, { text: "Someone calls his name." }, { text: "He can't see the stage." }],
    },
    next: "She is already looking at him.",
  },
  {
    id: "girls-ate-boys-argued",
    book: PLATERO,
    setup: "A family is at dinner, and the little ones are acting grown up.",
    sentence: "Las niñas comían como mujeres; los niños discutían como algunos hombres.",
    english: "The little girls were eating like women; the little boys were arguing like some men.",
    word: {
      text: "discutían",
      options: [{ text: "were arguing", right: true }, { text: "were chatting" }, { text: "were laughing" }],
      why: "It looks like “discuss,” but discutir usually means to argue.",
    },
    verb: {
      text: "comían",
      verb: "comer",
      tense: "imperfect",
      person: 5,
      who: "they",
      label: "were eating",
      options: [{ text: "they were eating", right: true }, { text: "they will eat" }, { text: "they have eaten" }],
      why: "The imperfect paints the scene at the table, before anything happens.",
    },
    reading: {
      question: "What are the boys doing?",
      options: [{ text: "Quarreling like grown men.", right: true }, { text: "Talking quietly about their day." }, { text: "Eating with the men." }],
    },
    next: "Suddenly one of the girls runs to her mother.",
  },
  {
    id: "friends-if-a-man",
    book: VENENO,
    setup: "The captain says that if Angustias were a man, he'd fight her. She answers.",
    sentence: "Y, sin embargo, seríamos buenos amigos.",
    english: "And yet we would be good friends.",
    word: {
      text: "sin embargo",
      options: [{ text: "and yet", right: true }, { text: "without a doubt" }, { text: "right away" }],
      why: "An embargo holds something back. “Without” one, it means “however” or “and yet.”",
    },
    verb: {
      text: "seríamos",
      verb: "ser",
      tense: "conditional",
      person: 3,
      who: "we",
      label: "would be",
      options: [{ text: "we would be", right: true }, { text: "we will be" }, { text: "we used to be" }],
      why: "It's imagined, since she isn't a man, so it takes the conditional: the whole verb plus -íamos.",
    },
    reading: {
      question: "What does she think of his idea?",
      options: [{ text: "They'd get along anyway.", right: true }, { text: "They'd fight every day." }, { text: "They're friends already." }],
    },
    next: "“Friends, you and I? Impossible!”",
  },
  {
    id: "hungry-alligators",
    book: SELVA,
    setup: "A noisy steamboat has just gone by, and the alligators aren't worried yet.",
    sentence: "Y como tenían hambre se pusieron a buscar pescados.",
    english: "And since they were hungry, they started looking for fish.",
    word: {
      text: "se pusieron a",
      options: [{ text: "they started to", right: true }, { text: "they put on" }, { text: "they refused to" }],
      why: "Poner is to put, but ponerse a plus a verb is to start doing it.",
    },
    verb: {
      text: "tenían",
      verb: "tener",
      tense: "imperfect",
      person: 5,
      who: "they",
      label: "had",
      options: [{ text: "they had", right: true }, { text: "they will have" }, { text: "they would have" }],
      why: "Spanish “has” hunger: tenían hambre. The imperfect gives the reason in the background.",
    },
    reading: {
      question: "What do the alligators do?",
      options: [{ text: "They look for something to eat.", right: true }, { text: "They share the fish they caught." }, { text: "They chase the boat." }],
    },
    next: "There isn't a single fish left in the river.",
  },
  {
    id: "queen-for-a-wish",
    book: EDAD,
    setup: "A woodcutter tells a magic shrimp that his wife wants to be queen.",
    sentence: "Me salvaste la vida, y tu mujer tendrá lo que desea.",
    english: "You saved my life, and your wife will have what she wishes for.",
    word: {
      text: "mujer",
      options: [{ text: "wife", right: true }, { text: "mother" }, { text: "daughter" }],
      why: "Mujer is woman, and also the everyday word for wife.",
    },
    verb: {
      text: "tendrá",
      verb: "tener",
      tense: "future",
      person: 2,
      who: "she",
      label: "will have",
      options: [{ text: "she will have", right: true }, { text: "she had" }, { text: "she would have" }],
      why: "In the future, tener swaps its e for a d: tendr-. Then the usual ending, -á.",
    },
    reading: {
      question: "Why is the wish granted?",
      options: [{ text: "He once saved the shrimp's life.", right: true }, { text: "His wife saved the shrimp's life." }, { text: "He paid for it." }],
    },
    next: "He gets home, and the castle has turned into a palace.",
  },
  {
    id: "go-there-again",
    book: LOCURA,
    setup: "A sick, jealous man wants his friend to visit his fiancée's house.",
    sentence: "Lo que quiero es que vayas otra vez allá.",
    english: "What I want is for you to go there again.",
    word: {
      text: "otra vez",
      options: [{ text: "again", right: true }, { text: "some other day" }, { text: "instead" }],
      why: "Literally “another time,” but it means again.",
    },
    verb: {
      text: "vayas",
      verb: "ir",
      tense: "subj",
      person: 1,
      who: "you",
      label: "go",
      options: [{ text: "you should go", right: true }, { text: "you went" }, { text: "you will go" }],
      why: "Wanting someone to do something isn't a fact yet, so the verb after que is subjunctive.",
    },
    reading: {
      question: "What does he want?",
      options: [{ text: "For his friend to go back.", right: true }, { text: "To go there himself." }, { text: "For his friend to stay away." }],
    },
    next: "His friend says no, and that only feeds the suspicion.",
  },
  {
    id: "nests-in-the-open",
    book: SELVA,
    setup: "A mother coatí tells her young where to find food. One eats only eggs.",
    sentence: "Pero que no vaya nunca a buscar nidos al campo, porque es peligroso.",
    english: "But he must never go looking for nests in the open country, because it is dangerous.",
    word: {
      text: "nidos",
      options: [{ text: "nests", right: true }, { text: "nuts" }, { text: "roots" }],
      why: "Nido is a bird's nest, which is where the eggs are.",
    },
    verb: {
      text: "vaya",
      verb: "ir",
      tense: "subj",
      person: 2,
      who: "he",
      label: "goes",
      options: [{ text: "he should go", right: true }, { text: "he goes" }, { text: "he went" }],
      why: "Que plus the subjunctive gives an order about someone else: “let him never go.”",
    },
    reading: {
      question: "What must he not do?",
      options: [{ text: "Look for nests in the open.", right: true }, { text: "Climb trees to reach nests." }, { text: "Eat eggs in the forest." }],
    },
    next: "You can guess where he goes first.",
  },
  {
    id: "she-laughed-too",
    book: LOCURA,
    setup: "A newlywed has asked whether eagles could have carried off a ship's crew.",
    sentence: "Todos se rieron y la joven hizo lo mismo, un poco avergonzada.",
    english: "Everyone laughed, and the young woman did the same, a little embarrassed.",
    word: {
      text: "avergonzada",
      options: [{ text: "embarrassed", right: true }, { text: "pregnant" }, { text: "tired" }],
      why: "From vergüenza, shame. Careful: embarazada is the one that means pregnant.",
    },
    verb: {
      text: "hizo",
      verb: "hacer",
      tense: "preterite",
      person: 2,
      who: "she",
      label: "did",
      options: [{ text: "she did", right: true }, { text: "she was doing" }, { text: "she would do" }],
      why: "One reaction, over in a moment: preterite. Hacer becomes hic-, and hiz- before the o.",
    },
    reading: {
      question: "How does she react?",
      options: [{ text: "She laughs along.", right: true }, { text: "She walks out." }, { text: "She gets angry." }],
    },
    next: "Then a quiet passenger turns out to know something about it.",
  },
  {
    id: "ill-go-im-faster",
    book: VENENO,
    setup: "A wounded man needs a doctor, and there's shooting in the street.",
    sentence: "¡Iré yo, que soy más joven y ando más de prisa!",
    english: "I'll go! I'm younger, and I walk faster!",
    word: {
      text: "de prisa",
      options: [{ text: "quickly", right: true }, { text: "under pressure" }, { text: "in prison" }],
      why: "Prisa is hurry, so de prisa is quickly. You'll also see it as one word, deprisa.",
    },
    verb: {
      text: "Iré",
      verb: "ir",
      tense: "future",
      person: 0,
      who: "I",
      label: "will go",
      options: [{ text: "I will go", right: true }, { text: "I went" }, { text: "I would go" }],
      why: "The whole verb, ir, plus -é. Putting yo after it adds “I'm the one who'll go.”",
    },
    reading: {
      question: "Why should she be the one to go?",
      options: [{ text: "She's faster than her mother.", right: true }, { text: "She knows the doctor." }, { text: "She's been to prison before." }],
    },
    next: "Her mother won't hear of it.",
  },
  {
    id: "no-ship-could-pass",
    book: SELVA,
    setup: "The alligators have built a dam of tree trunks across the river.",
    sentence: "Ningún buque podía pasar por allí, ni grande ni chico.",
    english: "No ship could get through there, big or small.",
    word: {
      text: "buque",
      options: [{ text: "ship", right: true }, { text: "wave" }, { text: "fish" }],
      why: "Buque is a ship. Barco is the everyday word for boats of any size.",
    },
    verb: {
      text: "podía",
      verb: "poder",
      tense: "imperfect",
      person: 2,
      who: "it",
      label: "could",
      options: [{ text: "it could", right: true }, { text: "it will be able to" }, { text: "it has been able to" }],
      why: "Not one attempt, but how things stood: with the dam there, nothing could pass.",
    },
    reading: {
      question: "What does the dam do?",
      options: [{ text: "It stops every boat.", right: true }, { text: "It lets small boats through." }, { text: "It stops only the big boats." }],
    },
    next: "The next morning they wake to the sound of an engine.",
  },
  {
    id: "toys-that-night",
    book: EDAD,
    setup: "It's the night before Piedad's birthday.",
    sentence: "Todos sus juguetes se los dieron aquella noche, todos.",
    english: "They gave her all her toys that night, every one of them.",
    word: {
      text: "juguetes",
      options: [{ text: "toys", right: true }, { text: "jewels" }, { text: "juices" }],
      why: "From jugar, to play.",
    },
    verb: {
      text: "dieron",
      verb: "dar",
      tense: "preterite",
      person: 5,
      who: "they",
      label: "gave",
      options: [{ text: "they gave", right: true }, { text: "they were giving" }, { text: "they would give" }],
      why: "One night, done: preterite. Se los is “them, to her.”",
    },
    reading: {
      question: "When does she get her toys?",
      options: [{ text: "That same night.", right: true }, { text: "On her birthday." }, { text: "One each night." }],
    },
    next: "Her father gets home early, in time to see her asleep.",
  },
  {
    id: "dull-buzzing",
    book: LOCURA,
    setup: "Benincasa is out walking in the jungle. Nothing around him is moving.",
    sentence: "Benincasa volvía, cuando un sordo zumbido le llamó la atención.",
    english: "Benincasa was on his way back when a dull buzzing caught his attention.",
    word: {
      text: "zumbido",
      options: [{ text: "buzzing", right: true }, { text: "shadow" }, { text: "smell" }],
      why: "Zumbar is what bees do. Sordo is deaf, but for a sound it means dull or muffled.",
    },
    verb: {
      text: "volvía",
      verb: "volver",
      tense: "imperfect",
      person: 2,
      who: "he",
      label: "was going back",
      options: [{ text: "he was going back", right: true }, { text: "he will go back" }, { text: "he has gone back" }],
      why: "The imperfect is what was going on; the preterite, llamó, is what interrupts it.",
    },
    reading: {
      question: "What makes him stop?",
      options: [{ text: "A sound.", right: true }, { text: "A deaf man." }, { text: "A call from a friend." }],
    },
    next: "It's wild honey. He should leave it alone.",
  },
  {
    id: "big-as-a-house",
    book: SELVA,
    setup: "Some men fish by throwing dynamite into the river.",
    sentence: "Todos los pescados que están cerca mueren, aunque sean grandes como una casa.",
    english: "All the fish that are nearby die, even if they're as big as a house.",
    word: {
      text: "aunque",
      options: [{ text: "even if", right: true }, { text: "because" }, { text: "unless" }],
      why: "With the subjunctive, aunque is “even if.” With a plain fact, it's “although.”",
    },
    verb: {
      text: "sean",
      verb: "ser",
      tense: "subj",
      person: 5,
      who: "they",
      label: "are",
      options: [{ text: "they may be", right: true }, { text: "they were" }, { text: "they will be" }],
      why: "Their size isn't stated as a fact. It's “however big they may be,” so subjunctive.",
    },
    reading: {
      question: "Which fish does the dynamite kill?",
      options: [{ text: "Every one nearby, whatever its size.", right: true }, { text: "Only the big ones." }, { text: "Only the small ones." }],
    },
    next: "Then a man moves in who won't allow it.",
  },
  {
    id: "stopped-playing-cards",
    book: VENENO,
    setup: "The captain sees that he has fallen in love with Angustias.",
    sentence: "¡Por algo dejé de jugar al tute con ella!",
    english: "There was a reason I stopped playing cards with her!",
    word: {
      text: "Por algo",
      options: [{ text: "for a reason", right: true }, { text: "for money" }, { text: "by accident" }],
      why: "Literally “for something.” It means “there was a reason for it.”",
    },
    verb: {
      text: "dejé",
      verb: "dejar",
      tense: "preterite",
      person: 0,
      who: "I",
      label: "stopped",
      options: [{ text: "I stopped", right: true }, { text: "I was stopping" }, { text: "I would stop" }],
      why: "Dejar is to leave, but dejar de plus a verb is to stop doing it. One decision, so preterite.",
    },
    reading: {
      question: "Why did he stop playing cards with her?",
      options: [{ text: "He was falling for her.", right: true }, { text: "She always won." }, { text: "He lost too much money." }],
    },
    next: "That isn't all. He hasn't been sleeping, either.",
  },
  {
    id: "if-i-behaved",
    book: SELVA,
    setup: "A young coatí lives in a cage with a family. He tells his mother he's staying.",
    sentence: "Hoy me dijeron que si me portaba bien me iban a dejar suelto muy pronto.",
    english: "Today they told me that if I behaved, they were going to let me loose very soon.",
    word: {
      text: "me portaba bien",
      options: [{ text: "I behaved", right: true }, { text: "I felt well" }, { text: "I ate well" }],
      why: "Portarse is to behave, the way English says “to carry yourself.”",
    },
    verb: {
      text: "dijeron",
      verb: "decir",
      tense: "preterite",
      person: 5,
      who: "they",
      label: "told",
      options: [{ text: "they told", right: true }, { text: "they were telling" }, { text: "they would tell" }],
      why: "One conversation, over: preterite. Decir becomes dij- here.",
    },
    reading: {
      question: "What have they promised him?",
      options: [{ text: "His freedom, if he's good.", right: true }, { text: "More food, if he stays." }, { text: "A visit from his mother." }],
    },
    next: "So his family starts coming to see him, every night.",
  },
  {
    id: "not-even-a-fifth",
    book: LOCURA,
    setup: "Two workers check how much of their pay is already gone.",
    sentence: "No recordaban haber gastado ni la quinta parte.",
    english: "They couldn't remember having spent even a fifth of it.",
    word: {
      text: "ni la quinta parte",
      options: [{ text: "not even a fifth", right: true }, { text: "only five parts" }, { text: "the fifth time" }],
      why: "Quinta is fifth, and quinta parte is one fifth. Ni adds “not even.”",
    },
    verb: {
      text: "recordaban",
      verb: "recordar",
      tense: "imperfect",
      person: 5,
      who: "they",
      label: "remembered",
      options: [{ text: "they remembered", right: true }, { text: "they will remember" }, { text: "they have remembered" }],
      why: "A state of mind has no clear start or end, so it takes the imperfect.",
    },
    reading: {
      question: "What surprises them?",
      options: [{ text: "They've spent far more than they thought.", right: true }, { text: "They've spent less than they thought." }, { text: "A fifth of it was stolen." }],
    },
    next: "One of them starts planning his escape.",
  },
]

/** Days since a fixed date on the reader's own calendar, so the challenge changes at their midnight. */
function dayNumber(now: Date): number {
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000)
}

export function challengeFor(now: Date): DailyChallenge {
  return DAILY_CHALLENGES[dayNumber(now) % DAILY_CHALLENGES.length]
}

export const DAILY_CHALLENGE_DONE_KEY = "lexalens-daily-challenge-done"

/** How many of today's three were right, or null when it hasn't been finished today. */
export function loadTodaysResult(now: Date): number | null {
  try {
    const saved = JSON.parse(localStorage.getItem(DAILY_CHALLENGE_DONE_KEY) ?? "null") as { day?: number; right?: number } | null
    return saved?.day === dayNumber(now) && typeof saved.right === "number" ? saved.right : null
  } catch {
    return null
  }
}

export function saveTodaysResult(now: Date, right: number) {
  try {
    localStorage.setItem(DAILY_CHALLENGE_DONE_KEY, JSON.stringify({ day: dayNumber(now), right }))
  } catch {
    // Storage blocked: the challenge still works, it just isn't remembered.
  }
}

/** The options in an order that's the same all day but doesn't always put the right one first. */
export function orderOptions(options: ChallengeOption[], seed: string): ChallengeOption[] {
  const turn = [...seed].reduce((sum, c) => sum + c.charCodeAt(0), 0) % options.length
  return [...options.slice(turn), ...options.slice(0, turn)]
}
