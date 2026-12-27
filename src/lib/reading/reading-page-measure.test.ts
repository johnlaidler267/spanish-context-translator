import { describe, expect, it } from "vitest"
import { countStrandedTitlePieces } from "@/lib/reading/reading-page-measure"
import { PARAGRAPH_BREAK_MARKER as P } from "@/lib/translate/page-split"

describe("countStrandedTitlePieces", () => {
  const body = ["Era martes.", `${P}Tiene acero.`]

  it("sends a title at the foot of a page on with the text it introduces", () => {
    expect(countStrandedTitlePieces([...body, `${P}II.`, "PAISAJE GRANA"], null, `${P}La cumbre.`)).toBe(2)
  })

  it("takes a title and its subtitle together", () => {
    expect(countStrandedTitlePieces([...body, `${P}UNA ESTACION`, `${P}Primavera`], null, `${P}Era.`)).toBe(2)
  })

  it("takes a title the page cut in two", () => {
    expect(countStrandedTitlePieces([...body, `${P}PAISAJE`], "GRANA", `${P}La cumbre.`)).toBe(1)
  })

  it("leaves body text alone, including a paragraph cut short by the page", () => {
    expect(countStrandedTitlePieces(body, null, `${P}La cumbre.`)).toBe(0)
    expect(countStrandedTitlePieces([...body, `${P}La cumbre`], "está en el ocaso.", `${P}Yo.`)).toBe(0)
    expect(countStrandedTitlePieces([...body, `${P}La cumbre`], null, "y el ocaso.")).toBe(0)
  })

  it("never empties a page, and lets the book end on a title", () => {
    expect(countStrandedTitlePieces([`${P}PLATERO`], null, `${P}Es pequeño.`)).toBe(0)
    expect(countStrandedTitlePieces([...body, `${P}FIN`], null, undefined)).toBe(0)
  })
})
