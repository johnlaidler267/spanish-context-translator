import { describe, expect, it } from "vitest"
import { findChapterEndings, findChapterStarts, isChapterTitle } from "@/lib/reading/chapters"
import { PARAGRAPH_BREAK_MARKER as P } from "@/lib/translate/page-split"

const prose = (words: number) => `${P}${Array.from({ length: words }, () => "palabra").join(" ")}.`

describe("isChapterTitle", () => {
  it.each([
    "II", "XIV.", "3", "I. PLATERO", "VIII. ¿QUIÉN ES?", "CANTO IX", "SEGUNDA PARTE", "Primera parte",
    "Epílogo", "Capítulo 12", "LOS TRES OSOS", "L'ARRESTATION D'ARSÈNE LUPIN",
  ])("takes %s", (t) => expect(isChapterTitle(t)).toBe(true))

  it.each([
    "FIN", "Tres héroes", "Ludjin le miró sorprendido", "* * *", "—", "—¡SÍ!", "L", "C", "¡NO!",
    "Parte de la noche", "Libro abierto", "Ulises embriaga al ciclope Polifemo", "",
  ])("leaves %s", (t) => expect(isChapterTitle(t)).toBe(false))
})

describe("findChapterStarts", () => {
  it("treats a part title and the number under it as one chapter", () => {
    const starts = findChapterStarts(["PRIMERA PARTE", `${P}1`, prose(500), `${P}SEGUNDA PARTE`, `${P}2`, prose(500), prose(20)])
    expect(starts.map((c) => [c.piece, c.title, c.words])).toEqual([
      [0, "Chapter 1", 500],
      [3, "Chapter 2", 520],
    ])
  })

  it("doesn't split off a run of tiny sections", () => {
    expect(findChapterStarts(["I", prose(500), `${P}II`, prose(40), `${P}III`, prose(500)]).map((c) => c.title)).toEqual([
      "Chapter I",
      "Chapter II",
    ])
  })

  it("ignores printed page numbers", () => {
    const pieces = Array.from({ length: 8 }, (_, i) => [prose(300), `${P}${i + 1}`]).flat()
    expect(findChapterStarts(pieces)).toHaveLength(1)
  })

  it("joins a title the sentence splitter cut in two", () => {
    expect(findChapterStarts([prose(500), `${P}II.`, "PAISAJE GRANA", prose(500)])[1]).toMatchObject({
      piece: 1,
      title: "II. PAISAJE GRANA",
    })
  })
})

describe("findChapterEndings", () => {
  it("ends a chapter on the page before the next one starts", () => {
    const endings = findChapterEndings([["I", prose(300)], [prose(300)], [`${P}II`, prose(500)], [prose(100)]])
    expect([...endings.keys()]).toEqual([1])
    expect(endings.get(1)).toMatchObject({ startPage: 0, title: "Chapter I", words: 600, next: { title: "Chapter II" } })
  })

  it("gives a book of very short chapters none", () => {
    const page = (n: string) => [`${P}${n}. TÍTULO`, prose(200)]
    expect(findChapterEndings(["I", "II", "III", "IV"].map(page)).size).toBe(0)
  })
})
