// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest"
import { helpRemember, parseLiteral, parseTrick } from "@/lib/memory-help"
import { fetchChatCompletion } from "@/lib/translate/chat-completion"
import { lookUpOrigin } from "@/lib/word-origin"

vi.mock("@/lib/word-origin", () => ({ lookUpOrigin: vi.fn() }))
vi.mock("@/lib/translate/chat-completion", async (original) => ({
  ...(await original<object>()),
  fetchChatCompletion: vi.fn(),
}))

const origin = { text: "From Latin x (“y”).", english: null, url: "https://en.wiktionary.org/wiki/x" }
const says = (...replies: object[]) => {
  for (const r of replies) {
    vi.mocked(fetchChatCompletion).mockResolvedValueOnce(
      new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(r) } }] })),
    )
  }
}
const TRICKS = { said: "seh-rohs", tricks: ["No keyword here.", "Giant [zeros] painted on the hills.", "A [serious] hike in the hills."] }

beforeEach(() => {
  vi.resetAllMocks()
  localStorage.clear()
})

describe("parseTrick", () => {
  it("takes one short English keyword, and never the word itself", () => {
    expect(parseTrick("A [smear] of paint.", "esmero")).toEqual({ before: "A ", sounds: "smear", after: " of paint." })
    for (const bad of ["No keyword.", "[Two] in [one].", "[one two three four] is long.", "The [Esmero] again.", 7]) {
      expect(parseTrick(bad, "esmero")).toBeNull()
    }
  })
})

const LITERAL = { literal: "rare bug", same: false, clear: true, link: "A rare bug stands out from the rest, like a weirdo." }

describe("parseLiteral", () => {
  it("needs a clear link, with no story about where the phrase comes from", () => {
    expect(parseLiteral(LITERAL)).toEqual({ literal: LITERAL.literal, link: LITERAL.link })
    for (const bad of [{ same: true }, { clear: false }, { link: "" }, { link: "It comes from an old word for thief." }]) {
      expect(parseLiteral({ ...LITERAL, ...bad })).toBeNull()
    }
  })
})

describe("helpRemember", () => {
  it("reads a phrase word for word, ours first and otherwise the AI's, and keeps it", async () => {
    expect(await helpRemember("hacer caso", "to listen to", "spanish")).toMatchObject({ kind: "literal", literal: "to make a matter of" })
    expect(fetchChatCompletion).not.toHaveBeenCalled()
    says(LITERAL, { ok: true })
    const first = await helpRemember("bicho raro", "weirdo", "spanish")
    expect(first).toMatchObject({ kind: "literal", literal: "rare bug" })
    expect(await helpRemember("bicho raro", "weirdo", "spanish")).toEqual(first)
    expect(fetchChatCompletion).toHaveBeenCalledTimes(2)
    expect(lookUpOrigin).not.toHaveBeenCalled()
  })

  it("falls back to a trick for a phrase whose words don't explain it", async () => {
    says(LITERAL, { ok: false }, { said: "", tricks: ["Stealing [tortillas] stealthily."] }, { pick: 1, good: true })
    expect(await helpRemember("a hurtadillas", "stealthily", "spanish")).toMatchObject({ kind: "trick", trick: { sounds: "tortillas" } })
  })

  it("uses our own trick without asking anyone", async () => {
    expect(await helpRemember("pared", "wall", "spanish")).toMatchObject({ kind: "trick", trick: { sounds: "Pa read" } })
    expect(lookUpOrigin).not.toHaveBeenCalled()
    expect(fetchChatCompletion).not.toHaveBeenCalled()
  })

  it("prefers a dictionary origin to an AI trick", async () => {
    vi.mocked(lookUpOrigin).mockResolvedValue(origin)
    expect(await helpRemember("tamaño", "size", "spanish")).toEqual({ kind: "origin", origin })
    expect(fetchChatCompletion).not.toHaveBeenCalled()
  })

  it("otherwise shows the AI's best trick, and the same one next time", async () => {
    vi.mocked(lookUpOrigin).mockResolvedValue(null)
    says(TRICKS, { pick: 1, good: true })
    const first = await helpRemember("cerros", "hills", "spanish")
    expect(first).toMatchObject({ kind: "trick", trick: { sounds: "zeros" } })
    expect(await helpRemember("Cerros", "hills", "spanish")).toEqual(first)
    expect(fetchChatCompletion).toHaveBeenCalledTimes(2)
  })

  it("shows nothing when none is good", async () => {
    vi.mocked(lookUpOrigin).mockResolvedValue(null)
    says(TRICKS, { pick: 1, good: false })
    expect(await helpRemember("cerros", "hills", "spanish")).toBeNull()
  })

  it("still finds a trick with the dictionary down, and throws when both are", async () => {
    vi.mocked(lookUpOrigin).mockRejectedValue(new Error("offline"))
    says(TRICKS, { pick: 2, good: true })
    expect(await helpRemember("cerros", "hills", "spanish")).toMatchObject({ trick: { sounds: "serious" } })
    vi.mocked(fetchChatCompletion).mockRejectedValue(new Error("offline"))
    await expect(helpRemember("lomas", "hills", "spanish")).rejects.toThrow("offline")
  })
})
