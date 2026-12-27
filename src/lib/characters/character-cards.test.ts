import { describe, expect, it } from "vitest"
import { findCharacterCard, loadCharacterBook } from "@/lib/characters/character-cards"
import { CRIMEN_Y_CASTIGO as BOOK } from "@/lib/characters/crimen-y-castigo"

const MURDER = "la dejó caer sobre la cabeza de la vieja."
const card = (chunk: string, before = "", after = "") => findCharacterCard(BOOK, chunk, before, after)

describe("findCharacterCard", () => {
  it("links the different names of one person", () => {
    for (const name of ["Raskolnikoff", "Rodia,", "Rodión", "a Rodia", "Rodión Romanovitch"]) {
      expect(card(name)?.name).toBe("Raskolnikoff")
    }
  })

  it("keeps a fact hidden until the reader has passed the moment it happens", () => {
    expect(card("Raskolnikoff")!.soFar.join()).not.toMatch(/[Kk]illed/)
    expect(card("Raskolnikoff", MURDER)!.soFar.join()).toMatch(/Killed the pawnbroker/)
  })

  it("finds the moment however the page spaced or broke the text", () => {
    expect(card("Raskolnikoff", "la dejó caer\u2063 sobre  la\ncabeza de la vieja.")!.soFar).toHaveLength(1)
  })

  it("lists only the other names already met", () => {
    expect(card("Raskolnikoff")!.alsoCalled).toEqual([])
    expect(card("Raskolnikoff", "Mi querido Rodia")!.alsoCalled).toEqual(["Rodia"])
  })

  it("uses the neighbouring word when a name is split across chunks", () => {
    expect(card("Petrovitch", "dijo Porfirio ")?.name).toBe("Porfirio Petrovitch")
    expect(card("Petrovitch", "dijo Pedro ")?.name).toBe("Ludjin")
    expect(card("Svidrigailoff", "—Marfa Petrovna ")?.name).toBe("Marfa Petrovna")
    expect(card("Petrovitch")).toBeNull()
    expect(card("Alena", "Adiós, ", " Ivanovna.")?.name).toBe("Alena Ivanovna")
    expect(card("Alena", "Tú, ", ", ponte enfrente")?.name).toBe("Lida")
  })

  it("tells the dream's Mikolka from the painter", () => {
    expect(card("Mikolka")?.who).toMatch(/dream/)
    expect(card("Mikolka", "Mikolai, un obrero pintor,")?.who).toMatch(/painter/)
  })

  it("leaves ordinary words, places and unknown names to the normal lookup", () => {
    for (const w of ["casa", "Siberia", "San Petersburgo", "Entonces", "pedro"]) expect(card(w)).toBeNull()
    expect(card("Catalina", "a lo largo del canal ")).toBeNull()
  })
})

describe("the cards themselves", () => {
  it("never gives a death or crime away in the line shown on first meeting", () => {
    for (const c of BOOK.characters) {
      expect(c.facts[0]!.after).toBeUndefined()
      expect(c.facts[0]!.text).not.toMatch(/kill|die[sd]|dead|confess|suicide|shot/i)
      for (const f of c.facts.slice(1)) expect(f.after, f.text).toBeTruthy()
    }
  })

  it("only loads for books that have them", () => {
    expect(loadCharacterBook("other")).toBeNull()
    expect(loadCharacterBook(null)).toBeNull()
  })
})
