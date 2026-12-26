import { describe, expect, it } from "vitest"
import { conjugate, drillPersons, TENSE_IDS, type Person, type TenseId } from "@/lib/learn/conjugation"
import { DRILL_VERBS } from "@/lib/learn/drill-content"
import { buildForm, TENSE_LESSONS, verbsLikeIt } from "@/lib/learn/tense-lessons"

const how = (verb: string, tense: TenseId, person: Person) => buildForm(verb, tense, person).how
const pieces = (verb: string, tense: TenseId, person: Person) => buildForm(verb, tense, person).parts?.map((p) => p.text)

describe("tense lessons", () => {
  it("builds every drill verb back into its real form, with something said about each", () => {
    for (const tense of TENSE_IDS) {
      for (const { verb } of DRILL_VERBS) {
        for (const person of drillPersons(tense)) {
          const built = buildForm(verb, tense, person)
          const joined = built.parts?.map((p) => p.text).join(tense === "perfect" ? " " : "") ?? built.form
          expect(joined).toBe(conjugate(verb, tense, person))
          expect(built.how).toMatch(/\.$/)
        }
      }
    }
  })

  it("only treats truly unbuildable forms as whole words", () => {
    const whole = TENSE_IDS.flatMap((tense) =>
      DRILL_VERBS.flatMap(({ verb }) =>
        drillPersons(tense)
          .filter((p) => !buildForm(verb, tense, p).parts)
          .map((p) => conjugate(verb, tense, p)),
      ),
    )
    expect(whole).toEqual(["soy", "eres", "es", "somos", "son", "sé", "sé", "ten", "haz", "ve", "di", "pon", "ven", "sal"])
  })

  it("leaves regular verbs regular in every tense", () => {
    for (const { verb } of DRILL_VERBS.filter((v) => !v.irregular)) {
      for (const tense of TENSE_IDS) {
        for (const person of drillPersons(tense)) expect(buildForm(verb, tense, person).irregular, `${verb} ${tense} ${person}`).toBe(false)
      }
    }
  })

  it("cuts forms where a learner would", () => {
    expect(pieces("vivir", "future", 5)).toEqual(["vivir", "án"])
    expect(pieces("hablar", "present", 0)).toEqual(["habl", "o"])
    expect(pieces("vivir", "present", 3)).toEqual(["viv", "imos"])
    expect(pieces("ir", "present", 1)).toEqual(["v", "as"])
    expect(pieces("comer", "preterite", 2)).toEqual(["com", "ió"])
    expect(pieces("hablar", "imperfect", 3)).toEqual(["habl", "ábamos"])
    expect(pieces("hacer", "perfect", 0)).toEqual(["he", "hecho"])
    expect(pieces("hablar", "impsubj", 3)).toEqual(["hablá", "ramos"])
    expect(pieces("tener", "imperative", 2)).toEqual(["teng", "a"])
  })

  it("shows how an irregular stem changes, and says so in words", () => {
    const change = (verb: string, tense: TenseId, person: Person) => {
      const { from, to, dropped } = buildForm(verb, tense, person).change!
      return `${from}(${dropped}) -> ${to}`
    }
    expect(change("tener", "future", 1)).toBe("tener() -> tendr")
    expect(how("tener", "future", 1)).toBe("It swaps its last e for a d. The endings stay the same.")
    expect(how("querer", "future", 0)).toContain("It drops its last e.")
    expect(how("venir", "conditional", 0)).toContain("It swaps its i for a d.")
    expect(change("poder", "present", 0)).toBe("pod(er) -> pued")
    expect(how("poder", "present", 0)).toBe("The o becomes ue.")
    expect(how("decir", "present", 0)).toBe("The e becomes i and the c becomes g.")
    expect(how("seguir", "present", 0)).toBe("The e becomes i and the gu becomes g.")
    expect(how("traer", "present", 0)).toBe("It adds ig.")
    expect(how("estar", "present", 1)).toBe("The ending takes an accent.")
    expect(how("tener", "preterite", 0)).toBe("It uses a new stem. The ending is irregular.")
    expect(how("buscar", "preterite", 0)).toBe("The c becomes qu, to keep its k sound.")
    expect(how("leer", "preterite", 2)).toBe("Between two vowels, the ending's i becomes y.")
    expect(change("escribir", "perfect", 0)).toBe("escribir() -> escrito")
    expect(how("tener", "subj", 2)).toBe("It starts from the present yo form, _tengo_.")
    expect(how("empezar", "subj", 0)).toBe("The e becomes ie and the z becomes c.")
    expect(how("dormir", "subj", 3)).toBe("The o becomes u.")
    expect(change("decir", "impsubj", 0)).toBe("dec(ir) -> dij")
    expect(how("decir", "impsubj", 0)).toBe("Take the ellos past, _dijeron_, and swap -ron for the ending.")
  })

  it("lists other verbs that change the same way", () => {
    expect(verbsLikeIt("tener", "future", 1)).toEqual([["poner", "pondr"], ["venir", "vendr"], ["salir", "saldr"]])
    expect(verbsLikeIt("hacer", "future", 1)).toEqual([["decir", "dir"]])
    expect(verbsLikeIt("vivir", "future", 1)).toEqual([])
  })

  it("never uses a drill verb's form in the second-use example", () => {
    const forms = new Set(
      TENSE_IDS.flatMap((t) => DRILL_VERBS.flatMap(({ verb }) => drillPersons(t).map((p) => conjugate(verb, t, p)))),
    )
    forms.delete("como") // Here it's "as" (como si), not "I eat".
    for (const lesson of Object.values(TENSE_LESSONS)) {
      expect(lesson.also.es.toLowerCase().match(/\p{L}+/gu)!.filter((w) => forms.has(w))).toEqual([])
    }
  })
})
