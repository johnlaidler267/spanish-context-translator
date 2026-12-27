// @vitest-environment jsdom
import { readFileSync } from "node:fs"
import { beforeEach, describe, expect, it } from "vitest"
import { conjugate } from "@/lib/learn/conjugation"
import { challengeFor, DAILY_CHALLENGES, loadTodaysResult, orderOptions, saveTodaysResult } from "@/lib/learn/daily-challenge"

const BOOKS = readFileSync("supabase/migrations/0039_discover_public_domain_classics.sql", "utf8")

describe("daily challenge content", () => {
  it.each(DAILY_CHALLENGES.map((c) => [c.id, c] as const))("%s is quoted from its book and has one right answer each", (_, c) => {
    expect(BOOKS).toContain(c.sentence)
    expect(BOOKS).toContain(c.book.id)
    // Exactly once each, so the right words get highlighted.
    expect(c.sentence.split(c.word.text)).toHaveLength(2)
    expect(c.sentence.split(c.verb.text)).toHaveLength(2)
    expect(conjugate(c.verb.verb, c.verb.tense, c.verb.person)).toBe(c.verb.text.toLowerCase())
    for (const { options } of [c.word, c.verb, c.reading]) {
      expect(options).toHaveLength(3)
      expect(options.filter((o) => o.right)).toHaveLength(1)
    }
  })
})

it("has a month of different challenges, with the right answer moving around", () => {
  expect(new Set(DAILY_CHALLENGES.map((c) => c.id)).size).toBeGreaterThanOrEqual(30)
  expect(new Set(DAILY_CHALLENGES.map((c) => c.sentence)).size).toBe(DAILY_CHALLENGES.length)
  const spots = DAILY_CHALLENGES.flatMap((c) =>
    [c.word, c.verb, c.reading].map(({ options }, step) => orderOptions(options, c.id + step).findIndex((o) => o.right)),
  )
  for (const spot of [0, 1, 2]) expect(spots.filter((s) => s === spot).length).toBeGreaterThan(spots.length / 5)
})

describe("daily challenge schedule", () => {
  beforeEach(() => localStorage.clear())

  it("changes at local midnight, not before", () => {
    const morning = new Date(2026, 11, 27, 0, 5)
    expect(challengeFor(new Date(2026, 11, 27, 23, 55))).toBe(challengeFor(morning))
    expect(challengeFor(new Date(2026, 11, 28, 0, 5))).not.toBe(challengeFor(morning))
  })

  it("remembers today's result only for today", () => {
    const today = new Date(2026, 11, 27, 9)
    expect(loadTodaysResult(today)).toBeNull()
    saveTodaysResult(today, 2)
    expect(loadTodaysResult(today)).toBe(2)
    expect(loadTodaysResult(new Date(2026, 11, 28, 9))).toBeNull()
  })
})
