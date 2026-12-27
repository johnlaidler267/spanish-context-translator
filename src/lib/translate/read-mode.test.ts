import { describe, expect, it } from "vitest"
import { splitIntoSentences } from "@/lib/translate/chunk-reconcile"
import { PARAGRAPH_BREAK_MARKER as P } from "@/lib/translate/page-split"
import {
  joinReadChunks,
  mergeReconciledPagesToSentences,
  subdivideReadStepsForDesktop,
} from "@/lib/translate/read-mode"
import type { ReconciledItem } from "@/lib/translate/types"

/** ["word"] is a chunk, a bare string is the text between chunks, { ch } is a chapter marker. */
type Row = [string] | string | { ch: string }
const page = (...rows: Row[]): ReconciledItem[] =>
  rows.map((r) =>
    typeof r === "string"
      ? { type: "text", text: r }
      : Array.isArray(r)
        ? { type: "chunk", chunk: r[0], meaning: "x" }
        : { type: "chapter", label: r.ch },
  )
const shown = (items: ReconciledItem[]) => splitIntoSentences(items).map((s) => joinReadChunks(s.chunks)).join(" ")

describe("read mode spacing", () => {
  it("keeps a period on its word when a paragraph break follows it", () => {
    // Was "un pato . En el camino": the invisible break marker made ". " look like the next word's.
    expect(shown(page(["un"], " ", ["pato"], `. ${P}`, ["En el camino"]))).toBe("un pato. En el camino")
  })

  it.each([
    ["closing quote", page(["Es"], " ", ["fácil"], '", ', ["piensa"]), 'Es fácil", piensa'],
    ["opening quote", page(["y"], " ", ["sal"], '. "', ["Es"], " ", ["fácil"]), 'y sal. "Es fácil'],
    ["dialogue dash", page(["favorita"], "? —", ["le pregunta"]), "favorita? —le pregunta"],
    ["new-paragraph dash", page(["familia"], `. ${P}—`, ["Abuela"]), "familia. —Abuela"],
    ["dash with no spaces", page(["encanto"], "—", ["murmuró"]), "encanto—murmuró"],
    ["parentheses", page(["l"], "'", ["appelle"], " (", ["ils"], "). ", ["Mais"]), "l'appelle (ils). Mais"],
    ["chunk with its own trailing space", page(["también, "], ["si"]), "también, si"],
    ["chunk that starts with a comma", page(["Zaragoza"], [", no lejos"]), "Zaragoza, no lejos"],
    ["punctuation as its own chunk", page(["Hola"], " ", [","], " ", ["¿"], ["cómo"], ["?"]), "Hola, ¿cómo?"],
    ["quote closing after the sentence ended", page(["Voy."], "» ", ["Luego"]), "Voy.» Luego"],
    ["French spacing", page(["dit"], " : « ", ["Viens"], " ! » ", ["Puis"]), "dit : « Viens ! » Puis"],
    ["spaced dash", page(["casa"], " - ", ["grande"]), "casa - grande"],
  ])("%s", (_name, items, expected) => {
    expect(shown(items)).toBe(expected)
  })

  it("adds no spaces when a long sentence is cut into steps", () => {
    const rows: Row[] = Array.from({ length: 40 }, (): Row[] => [["palabra"], ", "]).flat()
    const steps = subdivideReadStepsForDesktop(mergeReconciledPagesToSentences([page(...rows)]))
    expect(steps.length).toBeGreaterThan(1)
    for (const s of steps) expect(joinReadChunks(s.chunks)).toMatch(/^palabra,( palabra,)*$/)
  })
})

describe("read mode headings", () => {
  const body: Row[] = [["Era"], " ", ["martes"], "."]

  it("gives a title and its subtitle their own steps", () => {
    const items = page(["UNA"], " ", ["ESTACION"], ` ${P}`, ["Primavera"], ` ${P}`, ...body)
    const steps = subdivideReadStepsForDesktop(mergeReconciledPagesToSentences([items]))
    expect(steps.map((s) => [joinReadChunks(s.chunks), s.heading])).toEqual([
      ["UNA ESTACION", "title"],
      ["Primavera", "subtitle"],
      ["Era martes.", undefined],
    ])
  })

  it("doesn't let a title run on from the paragraph before it", () => {
    const items = page(["Fin"], `. ${P}`, ["I."], " ", ["PLATERO"], ` ${P}`, ...body)
    expect(splitIntoSentences(items).map((s) => [joinReadChunks(s.chunks), s.heading])).toEqual([
      ["Fin.", undefined],
      ["I. PLATERO", "title"],
      ["Era martes.", undefined],
    ])
  })

  it("keeps a chapter numeral, together with a title right under it", () => {
    const items = page({ ch: "I" }, ...body, { ch: "II" }, ["PLATERO"], ` ${P}`, ...body)
    const steps = subdivideReadStepsForDesktop(mergeReconciledPagesToSentences([items]))
    expect(steps.map((s) => [s.chapterHeading, joinReadChunks(s.chunks)])).toEqual([
      ["I", ""],
      [undefined, "Era martes."],
      ["II", "PLATERO"],
      [undefined, "Era martes."],
    ])
    expect(steps.map((s) => s.id)).toEqual([0, 1, 2, 3])
  })

  it("shows a title the model left untranslated instead of losing it", () => {
    const items = page(...body, ` ${P}II ${P}`, ["PLATERO"], ` ${P}`, ...body)
    expect(splitIntoSentences(items).map((s) => [s.chapterHeading, joinReadChunks(s.chunks), s.heading])).toEqual([
      [undefined, "Era martes.", undefined],
      ["II", "PLATERO", "title"],
      [undefined, "Era martes.", undefined],
    ])
  })

  it("doesn't take a paragraph carried over from the previous page for a title", () => {
    const items = page(["de"], " ", ["la casa"], ` ${P}`, ...body)
    expect(mergeReconciledPagesToSentences([items], 0)[0]!.heading).toBe("title")
    expect(mergeReconciledPagesToSentences([items], 3)[0]!.heading).toBeUndefined()
  })
})

describe("problems the book sweep found", () => {
  it("keeps a run of words with no spaces on one step", () => {
    const rows: Row[] = Array.from({ length: 40 }, (): Row[] => [["l"], "'", ["eau"], " "]).flat()
    const steps = subdivideReadStepsForDesktop(mergeReconciledPagesToSentences([page(...rows)]))
    for (const s of steps) expect(joinReadChunks(s.chunks)).toMatch(/^l'eau( l'eau)*$/)
  })

  it("keeps the lines of a song, and never stops a step mid-line", () => {
    const rows: Row[] = Array.from({ length: 8 }, (): Row[] => [["otro sunset"], " ", ["bonito que veo"], "\n"]).flat()
    const steps = subdivideReadStepsForDesktop(mergeReconciledPagesToSentences([page(...rows)]))
    expect(steps.length).toBeGreaterThan(1)
    for (const s of steps) {
      expect(s.chunks[0]!.text).toBe("otro sunset")
      expect(s.chunks.slice(1).map((c) => !!c.lineBefore)).toEqual(s.chunks.slice(1).map((c) => c.text === "otro sunset"))
    }
  })

  it("moves a row's opening punctuation onto the word before it", () => {
    expect(splitIntoSentences(page(["Est"], " ", [": elle"]))[0]!.chunks.map((c) => c.text)).toEqual(["Est :", "elle"])
  })

  it("still breaks the paragraph when a saved translation has the break inside a chunk", () => {
    const items = page([`serpent.${P}—`], ["Bonjour"])
    expect(shown(items)).toBe("serpent. —Bonjour")
  })
})
