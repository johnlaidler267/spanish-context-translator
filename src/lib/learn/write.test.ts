import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it, vi } from "vitest"
import { checkWriting, firstLetters } from "@/lib/learn/write-check"
import { parseVerdict } from "@/lib/learn/write-ai-check"
import { pickWriteRound, quoteOf, WRITE_ROUND_SIZE, WRITE_SENTENCES } from "@/lib/learn/write-sentences"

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
      p.also?.forEach((alt) => {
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

it("reads the AI verdict, fenced or not, and refuses anything else", () => {
  expect(parseVerdict('```json\n{"works": true, "note": "Fine. "}\n```')).toEqual({ works: true, note: "Fine." })
  expect(parseVerdict('{"works": "yes", "note": "x"}')).toBeNull()
  expect(parseVerdict("Looks good!")).toBeNull()
})

describe("pickWriteRound", () => {
  it("goes through unwritten sentences first, then the oldest", () => {
    const ids = WRITE_SENTENCES.map((s) => s.id)
    expect(pickWriteRound([]).map((s) => s.id)).toEqual(ids.slice(0, WRITE_ROUND_SIZE))
    const allButTwo = ids.slice(2)
    expect(pickWriteRound(allButTwo).map((s) => s.id)).toEqual([...ids.slice(0, 2), ...ids.slice(2, 5)])
  })
})
