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
    /** Who does it, and its English in this sentence, for the lesson's picture. */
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
