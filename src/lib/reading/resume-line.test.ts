import { describe, expect, it } from "vitest"
import { formatTimeLeft, minutesLeft, resumeLineFromSentences } from "./resume-line"
import { PARAGRAPH_BREAK_MARKER as P } from "@/lib/translate/page-split"

describe("resumeLineFromSentences", () => {
  it("joins short sentences until there's something to read", () => {
    expect(
      resumeLineFromSentences([
        "Me quedé mirando el papel un buen rato.",
        "La puerta del baño hizo su ruido de pato triste.",
        "Lo normal habría sido reírme.",
      ]),
    ).toBe("Me quedé mirando el papel un buen rato. La puerta del baño hizo su ruido de pato triste.")
  })

  it("skips the tail of a sentence carried over from the previous page", () => {
    expect(resumeLineFromSentences(["y se fue a casa.", "Llego a las ocho y cuarto."])).toBe("Llego a las ocho y cuarto.")
  })

  it("skips a chapter title and drops the paragraph marker", () => {
    expect(resumeLineFromSentences(["El almohadón de plumas", `${P}Su luna de miel fue un largo escalofrío.`])).toBe(
      "Su luna de miel fue un largo escalofrío.",
    )
  })

  it("cuts one very long sentence at a word", () => {
    const line = resumeLineFromSentences([`${"palabra ".repeat(60)}fin.`])
    expect(line.length).toBeLessThanOrEqual(201)
    expect(line.endsWith("palabra…")).toBe(true)
  })

  it("is empty for an empty page", () => {
    expect(resumeLineFromSentences([])).toBe("")
  })
})

describe("time left", () => {
  it("counts from the top of the current page", () => {
    expect(minutesLeft({ pageIndex: 5, totalPages: 10 }, { words: 4000 })).toBe(10)
    expect(minutesLeft({ pageIndex: 0, totalPages: 10 }, { chars: 12000 })).toBe(10)
  })

  it("never says 0, and is unknown without a page count", () => {
    expect(minutesLeft({ pageIndex: 9, totalPages: 10 }, { words: 300 })).toBe(1)
    expect(minutesLeft({ pageIndex: 9 }, { words: 300 })).toBeNull()
  })

  it("switches to hours from an hour up", () => {
    expect(formatTimeLeft(59)).toBe("59 min left")
    expect(formatTimeLeft(250)).toBe("4 hr left")
  })
})
