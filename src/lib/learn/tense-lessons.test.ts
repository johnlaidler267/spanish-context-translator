import { describe, expect, it } from "vitest"
import { conjugate, type Person, type TenseId } from "@/lib/learn/conjugation"
import { DRILL_VERB_MEANING, DRILL_VERBS } from "@/lib/learn/drill-content"
import { buildForm, TENSE_LESSONS } from "@/lib/learn/tense-lessons"

describe("tense lessons", () => {
  it("builds every drill verb in every lesson's tense back into its real form", () => {
    for (const tense of Object.keys(TENSE_LESSONS) as TenseId[]) {
      for (const { verb } of DRILL_VERBS) {
        for (const person of [0, 1, 2, 3, 4, 5] as Person[]) {
          const { stem, ending } = buildForm(verb, tense, person)
          expect(stem + ending).toBe(conjugate(verb, tense, person))
        }
      }
    }
  })

  it("keeps the whole verb for a regular future", () => {
    expect(buildForm("vivir", "future", 5)).toEqual({ stem: "vivir", ending: "án", irregular: undefined })
  })

  it("names how each irregular future stem changes, and flags no others", () => {
    const changes = Object.fromEntries(
      DRILL_VERBS.map(({ verb }) => [verb, buildForm(verb, "future", 0)] as const)
        .filter(([, b]) => b.irregular)
        .map(([verb, b]) => [verb, `${b.stem}: ${b.irregular}`]),
    )
    expect(changes).toEqual({
      poder: "podr: drops its e",
      saber: "sabr: drops its e",
      querer: "querr: drops its last e",
      tener: "tendr: swaps its last e for a d",
      poner: "pondr: swaps its e for a d",
      venir: "vendr: swaps its i for a d",
      salir: "saldr: swaps its i for a d",
      hacer: "har: gets shorter",
      decir: "dir: gets shorter",
    })
  })

  it("never uses a drill verb's form in the second-use example", () => {
    for (const [tense, lesson] of Object.entries(TENSE_LESSONS)) {
      const words = lesson.also.es.toLowerCase().match(/\p{L}+/gu)!
      for (const verb of Object.keys(DRILL_VERB_MEANING)) {
        for (const person of [0, 1, 2, 3, 5] as Person[]) {
          expect(words).not.toContain(conjugate(verb, tense as TenseId, person))
        }
      }
    }
  })
})
