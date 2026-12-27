import { describe, expect, it } from "vitest"
import { splitPageAt } from "@/hooks/use-character-cards"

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
