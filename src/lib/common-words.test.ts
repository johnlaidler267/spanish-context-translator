import { describe, expect, it } from "vitest"
import {
  checkCommonAnswer,
  COMMON_WORDS,
  differenceFrom,
  pickNewCommon,
  scheduleCommon,
  type CommonReview,
  type CommonWord,
} from "@/lib/common-words"
import { COMMON_PHRASE_LITERALS, literalFor } from "@/lib/common-phrases-literal"
import { COMMON_WORD_NOTES } from "@/lib/common-words-notes"
import { COMMON_WORD_TRICKS, trickFor } from "@/lib/common-words-tricks"
import { checkAnswer, NEW_REVIEW_STATE } from "@/lib/practice"

const NOW = new Date("2026-06-01T12:00:00.000Z")
const DAY = 24 * 60 * 60 * 1000
const NONE = new Set<string>()
const byId = (id: string) => COMMON_WORDS.find((w) => w.id === id)!
const review = (was_known: boolean): CommonReview => ({ ...NEW_REVIEW_STATE, was_known, gave_other: false })

/** Answers `rounds` new words one at a time, the way a round re-picks after each. */
function simulate(rounds: number, knows: (w: CommonWord) => boolean) {
  const reviews = new Map<string, CommonReview>()
  const asked: CommonWord[] = []
  for (let i = 0; i < rounds; i++) {
    const [w] = pickNewCommon(reviews, NONE, 1)
    asked.push(w)
    reviews.set(w.id, review(knows(w)))
  }
  return asked
}

describe("the list", () => {
  it("has a blank, a cue and a savable id on every line, with no word twice", () => {
    expect(new Set(COMMON_WORDS.map((w) => w.id)).size).toBe(COMMON_WORDS.length)
    for (const w of COMMON_WORDS) {
      expect(w.answer, w.id).toBeTruthy()
      expect(w.after, w.id).toBeDefined()
      expect(w.cue, w.id).toBeTruthy()
      expect(w.id.length, w.id).toBeLessThanOrEqual(80)
      expect(`${w.before}${w.after}`, w.id).not.toMatch(/[|[\]]/)
      expect(checkCommonAnswer(w.answer, w), w.id).toBe("exact")
      for (const other of w.others) {
        expect(other, w.id).toBe(other.trim())
        expect(checkAnswer(other, [w.answer]), `${w.id}: ${other}`).not.toBe("exact")
        expect(checkCommonAnswer(other, w), `${w.id}: ${other}`).not.toBe("wrong")
      }
    }
  })
})

describe("pickNewCommon", () => {
  it("moves someone who knows the basics on to rarer words within a round", () => {
    const words = simulate(10, () => true).filter((w) => w.band != null)
    expect(words[0].band).toBe(0)
    expect(Math.max(...words.map((w) => w.band!))).toBeGreaterThanOrEqual(3)
  })

  it("spends most of its time where the gaps are", () => {
    const words = simulate(80, (w) => w.band !== 2).filter((w) => w.band != null)
    const inGap = words.filter((w) => w.band === 2).length
    expect(inGap).toBeGreaterThan(words.length / 2)
  })

  it("mixes in a phrase for every few words", () => {
    const phrases = simulate(40, () => true).filter((w) => w.band == null)
    expect(phrases).toHaveLength(10)
  })

  it("leaves out what's been asked or is saved already, and stops when the list runs out", () => {
    const reviews = new Map([["todavía", review(true)]])
    const picked = pickNewCommon(reviews, new Set(["culpa"]), COMMON_WORDS.length + 5)
    expect(picked).toHaveLength(COMMON_WORDS.length - 2)
    expect(picked.map((w) => w.id)).not.toContain("todavía")
    expect(picked.map((w) => w.id)).not.toContain("culpa")
  })
})

describe("checkCommonAnswer", () => {
  it("accepts another answer that fits, before calling it a typo", () => {
    expect(checkCommonAnswer("No me importa", byId("me da igual"))).toBe("other")
    expect(checkCommonAnswer("enfadado", byId("enojado"))).toBe("other")
    expect(checkCommonAnswer("enojao", byId("enojado"))).toBe("typo")
    expect(checkCommonAnswer("todavia", byId("todavía"))).toBe("accent")
    expect(checkCommonAnswer("feliz", byId("enojado"))).toBe("wrong")
  })

  it("treats another gender or spelling as the same word", () => {
    expect(checkCommonAnswer("enojada", byId("enojado"))).toBe("exact")
    expect(checkCommonAnswer("harta", byId("harto"))).toBe("exact")
    expect(checkCommonAnswer("quizá", byId("quizás"))).toBe("exact")
    expect(checkCommonAnswer("cansada", byId("harto"))).toBe("other")
  })

  it("accepts the dictionary form where the sentence needs another", () => {
    expect(checkCommonAnswer("dar miedo", byId("dar miedo"))).toBe("form")
  })
})

describe("scheduleCommon", () => {
  const days = (r: CommonReview) => Math.round((Date.parse(r.due_at!) - NOW.getTime()) / DAY)

  it("puts a word they already had away for weeks, and brings a missed one straight back", () => {
    expect(scheduleCommon(undefined, "correct", "exact", NOW)).toMatchObject({ was_known: true, review_count: 1 })
    expect(days(scheduleCommon(undefined, "correct", "exact", NOW))).toBe(35)
    const missed = scheduleCommon(undefined, "missed", "wrong", NOW)
    expect(missed).toMatchObject({ was_known: false, review_stage: 0 })
    expect(days(missed)).toBe(0)
  })

  it("brings the word back tomorrow after a different answer or a hint", () => {
    expect(days(scheduleCommon(undefined, "correct", "other", NOW))).toBe(1)
    expect(scheduleCommon(undefined, "hinted", "exact", NOW).was_known).toBe(false)
  })

  it("never lets a different answer push the word further away", () => {
    let r = scheduleCommon(undefined, "correct", "other", NOW)
    for (let i = 0; i < 4; i++) {
      r = scheduleCommon(r, "correct", "other", new Date(r.due_at!))
      expect(Date.parse(r.due_at!) - Date.parse(r.last_reviewed_at!)).toBe(DAY)
      expect(r).toMatchObject({ review_stage: 1, gave_other: true })
    }
    // Only coming up with this one does.
    expect(scheduleCommon(r, "missed", "wrong", new Date(r.due_at!)).gave_other).toBe(true)
    expect(scheduleCommon(r, "correct", "exact", new Date(r.due_at!))).toMatchObject({ review_stage: 2, gave_other: false })
  })

  it("climbs the usual ladder once it's been missed, and stays marked as a gap", () => {
    const missed = scheduleCommon(undefined, "missed", "wrong", new Date(NOW.getTime() - DAY))
    const next = scheduleCommon(missed, "correct", "exact", NOW)
    expect(next).toMatchObject({ review_stage: 1, was_known: false })
    expect(days(next)).toBe(1)
  })
})

describe("how another right answer differs", () => {
  it("has something to say about every one that isn't just the same word", () => {
    const missing = COMMON_WORDS.flatMap((w) =>
      w.others.filter((o) => checkCommonAnswer(o, w) === "other" && !differenceFrom(o, w)?.note).map((o) => `${w.id}|${o}`),
    )
    expect(missing).toEqual([])
  })

  it("has no line for a word or an answer that isn't on the list", () => {
    const stray = COMMON_WORD_NOTES.split("\n").filter((line) => {
      const [id, others, note, ...rest] = line.split("|")
      return !note || rest.length > 0 || !others.split(",").every((o) => byId(id)?.others.includes(o))
    })
    expect(stray).toEqual([])
  })

  it("finds the note however it was typed", () => {
    expect(differenceFrom(" DESDE ", byId("a partir de"))).toMatchObject({ other: "desde", note: expect.stringContaining("since") })
    expect(differenceFrom("quizas", byId("tal vez"))?.other).toBe("quizás")
    expect(differenceFrom("perro", byId("tal vez"))).toBeNull()
  })
})

describe("trickFor", () => {
  it("has only well-formed lines, one per word on the list", () => {
    const lines = COMMON_WORD_TRICKS.split("\n")
    const bad = lines.filter((l) => !/^[^|[\]]+\|[^|[\]]*\[[^|[\]]+\][^|[\]]*$/.test(l) || !byId(l.split("|")[0]))
    expect(bad).toEqual([])
    expect(new Set(lines.map((l) => l.split("|")[0])).size).toBe(lines.length)
  })

  it("splits the trick around the part that sounds like the word", () => {
    expect(trickFor("¡Pared!", "spanish")).toEqual({ before: "", sounds: "Pa read", after: " the writing on the wall." })
    expect(trickFor("entonces", "spanish")).toBeNull()
    expect(trickFor("red", "french")).toBeNull()
  })
})

describe("literalFor", () => {
  it("has a well-formed line for every common phrase that has no trick", () => {
    const lines = COMMON_PHRASE_LITERALS.split("\n").map((l) => l.split("|"))
    expect(lines.filter((l) => l.length !== 3 || l.some((part) => !part) || byId(l[0])?.band !== null)).toEqual([])
    const phrases = COMMON_WORDS.filter((w) => w.band == null).map((w) => w.id)
    expect(phrases.filter((id) => !literalFor(id, "spanish") && !trickFor(id, "spanish"))).toEqual([])
  })
})
