import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it, vi } from "vitest"
import { checkWriting, firstLetters, isOneLetterOff, isSlip, swapFromMarks, bookWordFor } from "@/lib/learn/write-check"
import { parseVerdict } from "@/lib/learn/write-ai-check"
import { pickWriteRound, quoteOf, wordingsOf, WRITE_ROUND_SIZE, WRITE_SENTENCES } from "@/lib/learn/write-sentences"

vi.mock("@/lib/supabase", () => ({ supabase: {} }))

const sentence = (id: string) => WRITE_SENTENCES.find((s) => s.id === id)!
const text = (ws: { text: string; mark: boolean }[]) => ws.filter((w) => w.mark).map((w) => w.text)

describe("write-it sentences", () => {
  const seeded = ["0031_discover_beginner_originals.sql", "0039_discover_public_domain_classics.sql"]
    .map((f) => readFileSync(join(process.cwd(), "supabase/migrations", f), "utf8"))
    .join("\n")

  it.each(WRITE_SENTENCES.map((s) => [s.id, s] as const))("%s is quoted exactly from its book", (_, s) => {
    const at = seeded.indexOf(quoteOf(s))
    expect(at).toBeGreaterThan(-1)
    // The nearest title above the quote is the book it's credited to.
    const titles = [...seeded.slice(0, at).matchAll(/'[bc]0000001-[\d-]+',\s*'([^']+)'/g)]
    expect(titles.at(-1)?.[1]).toBe(s.book)
  })

  it.each(WRITE_SENTENCES.map((s) => [s.id, s] as const))("%s accepts its own text and every alternative", (_, s) => {
    expect(checkWriting(s, quoteOf(s)).kind).toBe("same")
    s.phrases.forEach((p, i) =>
      wordingsOf(p).slice(1).forEach((alt) => {
        const typed = s.phrases.map((q, k) => (k === i ? alt : q.es)).join(" ")
        expect(checkWriting(s, typed).kind, typed).toBe("variant")
      }),
    )
  })

  it("has unique ids", () => {
    expect(new Set(WRITE_SENTENCES.map((s) => s.id)).size).toBe(WRITE_SENTENCES.length)
  })
})

describe("checkWriting", () => {
  it("takes another word, an optional pronoun and a slip together", () => {
    const r = checkWriting(sentence("tranquilo-contento"), "El está muy tranquilo y muy felz")
    expect(r).toMatchObject({ kind: "variant", accents: true, misspelled: ["feliz"] })
    expect(text(r.yours)).toEqual([])
  })

  it.each([
    ["felz", "feliz", true],
    ["supermecado", "supermercado", true],
    ["tranqiulo", "tranquilo", true],
    ["llego", "llega", false],
    ["lleva", "llega", false],
    ["cansadas", "cansados", false],
    ["empeza", "empieza", false],
    ["dorme", "duerme", false],
  ])("a slip? %s for %s: %s", (typed, want, slip) => {
    expect(isSlip(typed, want)).toBe(slip)
  })

  it("names right words that aren't the book's, even when something else is wrong", () => {
    const swaps = (id: string, typed: string) => checkWriting(sentence(id), typed).swaps
    expect(swaps("bonita-entera", "No es muy linda, pero está entero")).toEqual([{ yours: "linda", book: "bonita" }])
    expect(swaps("tranquilo-contento", "Él está muy tranquilo y muy feliz")).toEqual([
      { yours: "él", book: "" },
      { yours: "feliz", book: "contento" },
    ])
    expect(swaps("siempre-ventana", "Está siempre en la ventana por la mañana")).toEqual([])
    expect(swaps("bonita-entera", "No es muy bonita, pero está entera")).toEqual([])
  })

  it("takes missing accents, but says so", () => {
    expect(checkWriting(sentence("sabado-supermercado"), "el sabado por la mañana lucia va al supermercado")).toMatchObject({
      kind: "same",
      accents: true,
    })
  })

  it("points only at the word that's missing", () => {
    const r = checkWriting(sentence("empieza-cocinar"), "En casa Lucía empieza cocinar")
    expect(r.kind).toBe("differs")
    expect(text(r.book)).toEqual(["a"])
    expect(text(r.yours)).toEqual([])
    expect(r.missed.map((p) => p.en)).toEqual(["starts to cook."])
  })

  it("points at the word that's wrong", () => {
    const r = checkWriting(sentence("le-gusta-trabajo"), "Ella le gusta su trabajo, pero no le gusta mucho cocinar")
    expect(r.kind).toBe("differs")
    expect(text(r.yours)).toEqual(["Ella"])
  })

  it("recognizes the same words in another order", () => {
    expect(checkWriting(sentence("empieza-cocinar"), "Lucía empieza a cocinar en casa").kind).toBe("reordered")
  })

  it("doesn't call a wrong verb ending right", () => {
    expect(checkWriting(sentence("familia-ocho"), "La familia llego a las ocho").kind).toBe("differs")
  })
})

it("shows first letters without punctuation", () => {
  expect(firstLetters("¿Dónde está?")).toEqual(["D____", "e___"])
})

describe("the AI verdict", () => {
  const verdict = (kinds: string[]) => JSON.stringify({ problems: kinds.map((kind) => ({ kind, what: "x" })), note: "Note. " })

  it("only fails an answer for grammar or meaning", () => {
    expect(parseVerdict("```json\n" + verdict([]) + "\n```")).toEqual({ works: true, note: "Note.", fixes: [], slips: [] })
    expect(parseVerdict(verdict(["wording", "spelling"]))?.works).toBe(true)
    expect(parseVerdict(verdict(["wording", "grammar"]))?.works).toBe(false)
    expect(parseVerdict(verdict(["meaning"]))?.works).toBe(false)
  })

  it("keeps a hint only if it doesn't give the answer away", () => {
    const hint = (hint: string, fix = "el barco", learner = "No habia nadie en la bota") =>
      parseVerdict(JSON.stringify({ problems: [{ kind: "meaning", words: "la bota", fix, hint }], note: "" }), learner, ["buque"])?.fixes[0]
    expect(hint("Bota is a boot, not a ship.")).toEqual({ words: "la bota", hint: "Bota is a boot, not a ship.", fix: "el barco" })
    expect(hint("Make sure to spell barco correctly.")?.hint).toBe("")
    expect(hint("The book says buque here.")?.hint).toBe("")
    expect(hint('Use "a" before the verb.', "a")?.hint).toBe("")
    expect(hint("A small word is missing.", "a")?.hint).toBe("A small word is missing.")
  })

  it("doesn't fail an answer over a comma, a capital or an accent", () => {
    const one = (kind: string, words: string, fix: string) =>
      parseVerdict(JSON.stringify({ problems: [{ kind, words, fix, hint: "Move the comma." }], note: "Watch your comma." }), words)
    // What the AI really sent for "La tortilla no es muy linda pero, está entera".
    expect(one("punctuation", "linda pero,", "linda, pero")).toEqual({ works: true, note: "", fixes: [], slips: [] })
    expect(one("grammar", "esta", "está")?.works).toBe(true)
    expect(one("Punctuation", "", ",")?.works).toBe(true)
  })

  it("doesn't call a word wrong where the book uses the same one", () => {
    const es = (learner: string) =>
      parseVerdict(
        JSON.stringify({ problems: [{ kind: "grammar", words: '"es"', fix: "está", hint: "Temporary." }], note: "Use estar." }),
        learner,
        [],
        "No es muy bonita, pero está entera.",
      )
    expect(es("La tortilla no es muy hermosa pero esta entera")).toEqual({ works: true, note: "", fixes: [], slips: [] })
    // The same word anywhere else can still be a mistake.
    expect(es("No es muy bonita pero es entera")?.fixes).toEqual([{ words: "es", hint: "Temporary.", fix: "está" }])
  })

  it("passes a typo but not a made-up word, and compares only real words", () => {
    const typed = "Lo buscaron por todos lados, pero el parafo no apereció"
    const spelling = (words: string, fix: string) => ({ kind: "spelling", words, fix, hint: "Not a Spanish word." })
    const raw = (...problems: object[]) => JSON.stringify({ problems, note: "Two spelling mistakes." })
    const s = sentence("loro-no-aparecio")
    const word = (w: string) => bookWordFor(checkWriting(s, typed), w)
    const v = parseVerdict(raw(spelling("parafo", "pájaro"), spelling("apereció", "apareció")), typed, [], "", word)!
    expect(v.works).toBe(false)
    expect(v.fixes).toEqual([{ words: "parafo", hint: "“parafo” isn't a Spanish word.", fix: "loro" }])
    expect(v.note).toBe("")
    expect(v.slips).toEqual([{ words: "apereció", fix: "apareció" }])

    const fixed = checkWriting(s, "Lo buscaron por todos lados, pero el loro no apereció")
    expect(swapFromMarks(fixed, v.slips)).toBeNull()
    const papagayo = checkWriting(s, "Lo buscaron por todos lados, pero el papagallo no apereció")
    expect(swapFromMarks(papagayo, [...v.slips, { words: "papagallo", fix: "papagayo" }])).toEqual({ yours: "papagayo", book: "loro" })
  })

  it("knows one letter off from another word", () => {
    for (const [a, b] of [["apereció", "apareció"], ["felz", "feliz"], ["pierde", "perde"], ["famlia", "familia"], ["baroc", "barco"], ["por que", "porque"]])
      expect(isOneLetterOff(a, b), a).toBe(true)
    for (const [a, b] of [["parafo", "loro"], ["parafo", "pájaro"], ["sol", "luna"]]) expect(isOneLetterOff(a, b), a).toBe(false)
  })

  it("keeps the hint of a problem with a label it doesn't know", () => {
    const raw = JSON.stringify({ problems: [{ kind: "agreement", words: "entero", fix: "entera", hint: "An omelet is feminine." }], note: "" })
    expect(parseVerdict(raw, "está entero")).toEqual({
      works: false,
      note: "",
      fixes: [{ words: "entero", hint: "An omelet is feminine.", fix: "entera" }],
      slips: [],
    })
  })

  it("refuses anything it can't read", () => {
    expect(parseVerdict(verdict([""]))).toBeNull()
    expect(parseVerdict('{"works": true, "note": "x"}')).toBeNull()
    expect(parseVerdict("Looks good!")).toBeNull()
  })
})

describe("pickWriteRound", () => {
  it("goes through unwritten sentences first, then the oldest", () => {
    const ids = WRITE_SENTENCES.map((s) => s.id)
    expect(pickWriteRound([]).map((s) => s.id)).toEqual(ids.slice(0, WRITE_ROUND_SIZE))
    const allButTwo = ids.slice(2)
    expect(pickWriteRound(allButTwo).map((s) => s.id)).toEqual([...ids.slice(0, 2), ...ids.slice(2, 5)])
  })
})
