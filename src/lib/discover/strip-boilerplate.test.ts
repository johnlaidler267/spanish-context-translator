import { describe, expect, it } from "vitest"
import { stripGutenbergBoilerplate } from "@/lib/discover/strip-boilerplate"

const HEADER =
  "The Project Gutenberg eBook of La Odisea\n\nThis eBook is for the use of anyone anywhere in the United States.\n\n" +
  "*** START OF THE PROJECT GUTENBERG EBOOK LA ODISEA ***\n\n"
const FOOTER =
  "\n\n*** END OF THE PROJECT GUTENBERG EBOOK LA ODISEA ***\n\nUpdated editions will replace the previous one."

describe("stripGutenbergBoilerplate", () => {
  it("drops the licence header and footer", () => {
    expect(stripGutenbergBoilerplate(`${HEADER}CANTO PRIMERO\n\nHáblame, Musa.${FOOTER}`)).toBe(
      "CANTO PRIMERO\n\nHáblame, Musa.",
    )
  })

  it("handles a header or footer on its own", () => {
    expect(stripGutenbergBoilerplate(`${HEADER}Texto.`)).toBe("Texto.")
    expect(stripGutenbergBoilerplate(`Texto.${FOOTER}`)).toBe("Texto.")
  })

  it("leaves text without Gutenberg markers untouched", () => {
    const text = "  Una tarde muy calurosa de principios de julio.\n"
    expect(stripGutenbergBoilerplate(text)).toBe(text)
  })
})
