import { describe, expect, it } from "vitest"
import { drillPersons, TENSE_IDS } from "@/lib/learn/conjugation"
import { DRILL_VERBS } from "@/lib/learn/drill-content"
import { drillEnglish, englishForm } from "@/lib/learn/english-forms"

describe("englishForm", () => {
  it("puts tomar in every drilled tense", () => {
    expect(Object.fromEntries(TENSE_IDS.map((t) => [t, englishForm("tomar", t, 1)]))).toEqual({
      present: "take, drink",
      preterite: "took, drank",
      imperfect: "were taking or were drinking, used to take or drink",
      perfect: "have taken, have drunk",
      future: "will take, will drink",
      conditional: "would take, would drink",
      subj: "that you may take, drink",
      impsubj: "if you took, drank",
      imperative: "take, drink!",
    })
  })

  it("agrees with the person", () => {
    expect(englishForm("tomar", "perfect", 2)).toBe("has taken, has drunk")
    expect(englishForm("ser", "present", 0)).toBe("am")
    expect(englishForm("ser", "preterite", 3)).toBe("were")
    expect(englishForm("ser", "impsubj", 0)).toBe("if I were")
    expect(englishForm("ir", "present", 2)).toBe("goes")
    expect(englishForm("empezar", "imperative", 3)).toBe("let's begin!")
  })

  it("keeps phrasal verbs and usage notes intact", () => {
    expect(englishForm("buscar", "perfect", 0)).toBe("have looked for")
    expect(englishForm("seguir", "preterite", 0)).toBe("followed, kept on")
    expect(englishForm("saber", "present", 2)).toBe("knows (a fact)")
    expect(englishForm("tratar", "preterite", 0)).toBe("tried, treated")
  })

  it("uses the shifted meaning where the Spanish tense changes it", () => {
    expect(englishForm("saber", "preterite", 0)).toBe("found out, knew")
    expect(englishForm("conocer", "preterite", 0)).toBe("met, got to know")
    expect(englishForm("poder", "present", 2)).toBe("can")
  })

  it("covers every drill verb, tense and person without leaving an infinitive in the header", () => {
    for (const { verb } of DRILL_VERBS)
      for (const tense of TENSE_IDS)
        for (const person of drillPersons(tense)) {
          const english = englishForm(verb, tense, person)
          expect(english, `${verb} ${tense} ${person}`).toBeTruthy()
          expect(english, `${verb} ${tense} ${person}`).not.toMatch(/^to |, to |undefined/)
        }
  })

  it("lets a sentence override the general form", () => {
    const item = { kind: "sentence", verb: "estar", tense: "future", person: 2, text: "___", why: "" } as const
    expect(drillEnglish(item)).toBe("will be (state, location)")
    expect(drillEnglish({ ...item, english: "is probably" })).toBe("is probably")
  })
})
