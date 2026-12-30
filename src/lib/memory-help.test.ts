// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest"
import { helpRemember, parseTrick } from "@/lib/memory-help"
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

describe("helpRemember", () => {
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
