/**
 * Common spoken words and phrases, mixed into Words practice so readers find the everyday ones
 * they're missing, not only the literary ones they save from books.
 *
 * There's no "do you know this?" step: being able to work a word out when you see it isn't the same
 * as coming up with it, so the fill-in-the-blank itself is the test. A new word that's answered
 * right goes away for weeks; one that's missed joins the normal schedule. New words come from
 * wherever this reader's gaps seem to be (`pickNewCommon`).
 *
 * Progress is in `common_word_reviews` (supabase/migrations/0047_common_word_reviews.sql).
 */
import { COMMON_PHRASES, COMMON_WORD_BANDS } from "@/lib/common-words-data"
import { COMMON_WORD_NOTES } from "@/lib/common-words-notes"
import {
  checkAnswer,
  NEW_REVIEW_STATE,
  scheduleReview,
  STAGE_INTERVAL_DAYS,
  type AnswerMatch,
  type Outcome,
  type PracticeWord,
  type ReviewState,
} from "@/lib/practice"
import type { LearningLanguage } from "@/lib/storage/language-learning-preferences"
import { supabase } from "@/lib/supabase"

export type CommonWord = {
  id: string
  meaning: string
  /** English for exactly what's in the blank ("weigh", where the meaning is "to weigh"). */
  cue: string
  before: string
  answer: string
  after: string
  /** Other answers that are right in this sentence. */
  others: string[]
  /** Index into COMMON_WORD_BANDS; null for a phrase. */
  band: number | null
}

/**
 * `was_known`: answered right the first time it came up. `gave_other`: last answered with a
 * different word that fits, which is right but doesn't show they can come up with this one.
 */
export type CommonReview = ReviewState & { was_known: boolean; gave_other: boolean }
export type CommonReviews = ReadonlyMap<string, CommonReview>

function parse(lines: string, band: number | null): CommonWord[] {
  return lines.split("\n").map((line) => {
    const [id, meaning, sentence, cue, others] = line.split("|")
    const [before, answer, after] = sentence.split(/[[\]]/)
    return { id, meaning, cue: cue || meaning, before, answer, after, others: others ? others.split(",") : [], band }
  })
}

export const COMMON_WORDS: readonly CommonWord[] = [
  ...COMMON_WORD_BANDS.flatMap((lines, band) => parse(lines, band)),
  ...parse(COMMON_PHRASES, null),
]

export const hasCommonWords = (language: LearningLanguage) => language === "spanish"

const BAND_LABEL = ["top 500", "top 1,000", "top 2,000", "top 3,500"]

export function commonLabel({ band }: CommonWord): string {
  if (band == null) return "Common phrase"
  return BAND_LABEL[band] ? `Common word, in the ${BAND_LABEL[band]}` : "Common word"
}

/** A common word as a practice card, alongside the saved ones. */
export function toPracticeWord(common: CommonWord, reviews: CommonReviews): PracticeWord {
  return {
    id: `common:${common.id}`,
    user_id: "",
    language: "spanish",
    word: common.id,
    meaning: common.meaning,
    literal: null,
    sentence: null,
    source_title: null,
    created_at: "",
    review: reviews.get(common.id) ?? NEW_REVIEW_STATE,
    common,
    pointed: reviews.get(common.id)?.gave_other ?? false,
  }
}

// ─── Choosing new words ─────────────────────────────────────────────────────

/** How much a gap in each band matters: one in the top 500 comes up far more often than a rare one. */
const BAND_WEIGHT = [1, 0.95, 0.85, 0.75, 0.6]
/** One phrase for every three words. */
const WORDS_PER_PHRASE = 3

/**
 * `count` words this reader hasn't been asked yet, from the bands where they've missed the most so
 * far. A right answer makes a band look less promising, so someone who knows the basics is on to
 * rarer words within a few answers, and a miss keeps them where it happened. `skip`: ids to leave
 * out (already in the round, or saved from a book).
 */
export function pickNewCommon(reviews: CommonReviews, skip: ReadonlySet<string>, count: number): CommonWord[] {
  const seen = COMMON_WORD_BANDS.map(() => 0)
  const missed = COMMON_WORD_BANDS.map(() => 0)
  let words = 0
  let phrases = 0
  const fresh: CommonWord[] = []
  for (const w of COMMON_WORDS) {
    const review = reviews.get(w.id)
    if (!review) {
      if (!skip.has(w.id)) fresh.push(w)
    } else if (w.band == null) phrases++
    else {
      words++
      seen[w.band]++
      if (!review.was_known) missed[w.band]++
    }
  }
  const promise = (band: number) => (BAND_WEIGHT[band] * (missed[band] + 1)) / (seen[band] + 2)

  const picked: CommonWord[] = []
  while (picked.length < count && fresh.length > 0) {
    const wantsPhrase = phrases * WORDS_PER_PHRASE <= words
    let best = 0
    fresh.forEach((w, i) => {
      const score = (x: CommonWord) => (x.band == null ? (wantsPhrase ? 2 : -1) : promise(x.band))
      if (score(w) > score(fresh[best])) best = i
    })
    const [word] = fresh.splice(best, 1)
    if (word.band == null) phrases++
    else words++
    picked.push(word)
  }
  return picked
}

/** "h… c…" for "hacer caso". */
export const firstLetters = (answer: string) =>
  answer
    .split(" ")
    .map((w) => `${w[0].toLowerCase()}…`)
    .join(" ")

// ─── Answers ────────────────────────────────────────────────────────────────

/** The same word in another gender or spelling ("harta" for "harto", "quizá" for "quizás"). */
function isSameWord(typed: string, answer: string, match: AnswerMatch): boolean {
  const stem = (s: string) => s.trim().toLowerCase().replace(/[oa]$/, "")
  return match === "typo" || stem(typed) === stem(answer)
}

/** Like `checkAnswer`, but knows the word's other forms of right: "form" and "other". */
export function checkCommonAnswer(typed: string, word: CommonWord): AnswerMatch {
  const match = checkAnswer(typed, [word.answer])
  if (match === "exact" || match === "accent") return match
  // These come before the typo allowance, which would call "enojada" a misspelling of "enojado".
  const other = checkAnswer(typed, word.others)
  if (other === "exact" || other === "accent") return isSameWord(typed, word.answer, match) ? "exact" : "other"
  const base = checkAnswer(typed, [word.id])
  return base === "exact" || base === "accent" ? "form" : match
}

/** A word they had without practicing needn't be back for this many stages' worth of days. */
const DAY_MS = 24 * 60 * 60 * 1000
const KNOWN_STAGE = STAGE_INTERVAL_DAYS.indexOf(35)

export function scheduleCommon(
  previous: CommonReview | undefined,
  outcome: Outcome,
  match: AnswerMatch,
  now: Date,
): CommonReview {
  const known = previous ? previous.was_known : outcome === "correct"
  if (match === "other") {
    // Right, but it says nothing about this word: back tomorrow, however far along it was, rather
    // than climbing the ladder on the strength of a word they already had.
    return {
      ...(previous ?? NEW_REVIEW_STATE),
      review_stage: 1,
      due_at: new Date(now.getTime() + STAGE_INTERVAL_DAYS[1] * DAY_MS).toISOString(),
      last_reviewed_at: now.toISOString(),
      review_count: (previous?.review_count ?? 0) + 1,
      was_known: known,
      gave_other: true,
    }
  }
  const next = { ...scheduleReview(previous ?? NEW_REVIEW_STATE, outcome, now), was_known: known, gave_other: false }
  // Asked for in particular and missed again: keep asking for it that way.
  if (previous?.gave_other && outcome === "missed") next.gave_other = true
  if (previous || !known) return next
  const due = now.getTime() + STAGE_INTERVAL_DAYS[KNOWN_STAGE] * DAY_MS
  return { ...next, review_stage: KNOWN_STAGE, due_at: new Date(due).toISOString() }
}

// ─── Persistence ────────────────────────────────────────────────────────────

const COLUMNS = "word_id, was_known, gave_other, review_stage, due_at, last_reviewed_at, review_count, lapse_count"

/** `saves: false` when progress can't be read: practice still runs, but isn't kept. */
export async function loadCommonReviews(
  userId: string,
  language: string,
): Promise<{ states: Map<string, CommonReview>; saves: boolean }> {
  const { data, error } = await supabase
    .from("common_word_reviews")
    .select(COLUMNS)
    .eq("user_id", userId)
    .eq("language", language)
  if (error || !data) {
    console.warn("[common-words] load failed:", error?.message)
    return { states: new Map(), saves: false }
  }
  return { states: new Map(data.map(({ word_id, ...review }) => [word_id, review])), saves: true }
}

export async function saveCommonReview(userId: string, language: string, wordId: string, review: CommonReview) {
  const { error } = await supabase
    .from("common_word_reviews")
    .upsert({ user_id: userId, language, word_id: wordId, ...review }, { onConflict: "user_id,language,word_id" })
  if (error) console.warn("[common-words] save failed:", error.message)
}

// ─── What to practice ───────────────────────────────────────────────────────

export type PracticeMode = "both" | "common" | "books"
export const PRACTICE_MODE_KEY = "lexalens-practice-mode"

export function loadPracticeMode(): PracticeMode {
  try {
    const mode = localStorage.getItem(PRACTICE_MODE_KEY)
    return mode === "common" || mode === "books" ? mode : "both"
  } catch {
    return "both"
  }
}

export function savePracticeMode(mode: PracticeMode) {
  try {
    localStorage.setItem(PRACTICE_MODE_KEY, mode)
  } catch {
    // Storage blocked: the choice lasts as long as the page.
  }
}

/** For an answer that's right but isn't the card's word: which one it was, and how the two differ. */
export function differenceFrom(typed: string, word: CommonWord): { other: string; note: string } | null {
  const matches = (kind: AnswerMatch) => word.others.find((o) => checkAnswer(typed, [o]) === kind)
  const other = matches("exact") ?? matches("accent")
  if (!other) return null
  for (const line of COMMON_WORD_NOTES.split("\n")) {
    const [id, others, note] = line.split("|")
    if (id === word.id && others.split(",").includes(other)) return { other, note }
  }
  return null
}
