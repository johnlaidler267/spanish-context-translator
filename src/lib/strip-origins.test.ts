import { describe, expect, it } from "vitest"
import { stripOrigins } from "@/lib/strip-origins"

describe("stripOrigins", () => {
  it("drops only the sentence about where the word comes from", () => {
    expect(
      stripOrigins('Ojalá is an interjection meaning "I hope". It comes from Arabic "inshallah". In the sentence it expresses a wish.'),
    ).toBe('Ojalá is an interjection meaning "I hope". In the sentence it expresses a wish.')
    for (const claim of [
      '"A hurtadillas" comes from the noun "hurtadilla" (a small thief), but here it works as an adverb.',
      "It is derived from the Latin word sobrinus.",
      "The word is of Arabic origin.",
      "It originally meant a small boat.",
      "Its etymology is a mix of two words.",
      "La palabra proviene del latín.",
    ]) {
      expect(stripOrigins(`It means this. ${claim}`)).toBe("It means this.")
    }
  })

  it("leaves meanings and grammar alone", () => {
    for (const fine of [
      "It means 'comes from'. Here the man comes from Madrid.",
      "It is the feminine singular form of the adjective derived from the verb 'embarazar'.",
      "It literally translates as \"to take the hair\", e.g. when someone is teasing.",
      "A Latin dance is the subject.  The word is feminine.",
    ]) {
      expect(stripOrigins(fine)).toBe(fine)
    }
  })

  it("never leaves the box empty", () => {
    expect(stripOrigins("It comes from Latin mensa.")).toBe("It comes from Latin mensa.")
  })
})
