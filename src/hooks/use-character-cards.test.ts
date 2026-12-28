import { describe, expect, it } from "vitest"
import { placeOnPages, splitPageAt } from "@/hooks/use-character-cards"

describe("placeOnPages", () => {
  it("finds the page each mention is on, including the very start and end of one", () => {
    const pages = [["Marta llegó.", "Vio a Luis."], ["Marta rió."], ["Fin."], ["Luego Marta."]]
    const text = "Marta llegó. Vio a Luis. Marta rió. Fin. Luego Marta."
    const at = [...text.matchAll(/Marta/g)].map((m) => m.index)
    expect(placeOnPages(at.map((a) => ({ quote: "", at: a })), pages).map((m) => m.page)).toEqual([0, 1, 3])
  })
})

describe("splitPageAt", () => {
  const page = "Llegó tarde. —¿Marta? \u2063—dijo Luis."

  it("finds the tapped chunk in the source text when the rendered text dropped spaces", () => {
    expect(splitPageAt(page, "Llegótarde.—¿Marta?—dijo", "Luis.", "")).toEqual({
      before: "Llegó tarde. —¿Marta? \u2063—dijo ",
      after: "",
    })
  })

  it("falls back to the rendered text when they don't line up", () => {
    expect(splitPageAt(page, "Otra cosa ", "Luis", ".")).toEqual({ before: "Otra cosa ", after: "." })
  })
})
