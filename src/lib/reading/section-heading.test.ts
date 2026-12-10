import { describe, expect, it } from "vitest"
import { looksLikeSectionHeading, markSectionHeadings } from "@/lib/reading/section-heading"

describe("looksLikeSectionHeading", () => {
  it.each(["UNA ESTACION DE AMOR", "Primavera", "I. PLATERO", "Los zapaticos de rosa", "FIN", "PARTE PRIMERA HERIDAS EN EL CUERPO"])(
    "treats %j as a heading",
    (t) => expect(looksLikeSectionHeading(t)).toBe(true),
  )
  it.each([
    "Era el martes de carnaval.",
    "—Tiene acero...",
    "¿Quién es?",
    "Mi muy querido Manuel:",
    "PEDRO.",
    "Y nada más, porque así lo quiso la madre de todos los niños del pueblo aquel día",
    "1848",
    "",
  ])("treats %j as body text", (t) => expect(looksLikeSectionHeading(t)).toBe(false))
})

describe("markSectionHeadings", () => {
  it("never marks the last paragraph or a continued first paragraph", () => {
    expect(markSectionHeadings(["Primavera", "Era el martes.", "Era el martes de"], false)).toEqual([true, false, false])
    expect(markSectionHeadings(["de carnaval y", "Era el martes."], true)).toEqual([false, false])
  })
})
