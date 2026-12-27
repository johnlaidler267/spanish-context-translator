import { describe, it, expect } from "vitest"
import { isPunctuationOnly } from "@/components/reading/text-chunk"

// Determines which chunks hit TextChunk's early-return path (see
// the Rules of Hooks fix) — worth pinning down precisely.
describe("isPunctuationOnly", () => {
  it("is true for punctuation-only chunks", () => {
    expect(isPunctuationOnly(",")).toBe(true)
    expect(isPunctuationOnly(".")).toBe(true)
    expect(isPunctuationOnly("¿")).toBe(true)
    expect(isPunctuationOnly("...")).toBe(true)
    expect(isPunctuationOnly("  ,  ")).toBe(true) // surrounding whitespace trimmed first
  })

  it("is false for real words, including accented Spanish letters", () => {
    expect(isPunctuationOnly("hola")).toBe(false)
    expect(isPunctuationOnly("días")).toBe(false)
    expect(isPunctuationOnly("año")).toBe(false)
  })

  it("is false for whitespace-only or empty text (handled by a separate check)", () => {
    expect(isPunctuationOnly("   ")).toBe(false)
    expect(isPunctuationOnly("")).toBe(false)
  })
})
