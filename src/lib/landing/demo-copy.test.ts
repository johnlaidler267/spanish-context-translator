import { describe, expect, it } from "vitest"
import { demoCopyFor, demoLanguageOptions, headlineLanguages } from "@/lib/landing/demo-copy"

describe("hero headline languages", () => {
  it("names both languages for an English speaker choosing Spanish or French", () => {
    const prefs = { learning: "french", native: "english" } as const
    const langs = headlineLanguages(demoLanguageOptions(prefs, "english"), "french")
    expect(demoCopyFor(prefs).readReal(langs)).toBe("Read real Spanish or French.")
  })

  it("names only the selected language for a Spanish speaker's English demo", () => {
    const prefs = { learning: "english", native: "spanish" } as const
    const langs = headlineLanguages(demoLanguageOptions(prefs, "spanish"), "english")
    expect(demoCopyFor(prefs).readReal(langs)).toBe("Lee inglés de verdad.")
  })
})
