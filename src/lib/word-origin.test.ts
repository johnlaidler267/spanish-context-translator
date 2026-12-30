import { afterEach, describe, expect, it, vi } from "vitest"
import { lemmaFrom, lookUpOrigin, originFrom } from "@/lib/word-origin"

const entry = (etymology: string, rest = "") =>
  `\n== Latin ==\n\n\n=== Etymology ===\nFrom something else (“wrong language”).\n\n\n== Spanish ==\n\n\n=== Etymology ===\n${etymology}\n\n\n=== Noun ===\nword\n${rest}\n\n== Tagalog ==\n\n\n=== Etymology ===\nBorrowed from Spanish.\n`
const origin = (etymology: string) => originFrom(entry(etymology), "Spanish")

describe("originFrom", () => {
  it("gives the dictionary's first sentence, for our language only", () => {
    expect(origin("Inherited from Latin sobrīnus (“maternal cousin”). Compare Galician sobriño.")).toEqual({
      text: "From Latin sobrīnus (“maternal cousin”).",
      english: null,
    })
  })

  it("names an English relative only when the entry calls it one", () => {
    expect(origin("Inherited from Latin incendere. Cognate with English incense.")).toEqual({
      text: "From Latin incendere.",
      english: "incense",
    })
    expect(origin("Inherited from Old Spanish lexos, from Latin laxius (“wider”). False friend of English length.")?.english).toBeNull()
  })

  it("leaves off the reconstructed languages", () => {
    expect(origin("Inherited from Latin terra (“earth”), ultimately from Proto-Indo-European *ters- (“dry”).")?.text).toBe(
      "From Latin terra (“earth”).",
    )
  })

  it("shows nothing when the dictionary isn't sure, or there's nothing to hold on to", () => {
    expect(origin("Likely from the Vulgar Latin māreposā (“to rest”).")).toBeNull()
    expect(origin("Borrowed from German trampen (“to walk”), or from Medieval Latin trappa.")).toBeNull()
    expect(origin("Inherited from Latin solum.")).toBeNull()
    expect(origin("Substantivization of Late Latin pāriculus (“pair”).")).toBeNull()
    expect(originFrom("\n== French ==\n\n=== Etymology ===\nFrom Latin x (“y”).\n", "Spanish")).toBeNull()
  })

  it("shows nothing for two words spelled alike", () => {
    const two = "\n== Spanish ==\n\n=== Etymology 1 ===\nFrom mala (“suitcase”).\n\n=== Etymology 2 ===\nFrom malo (“bad”).\n"
    expect(originFrom(two, "Spanish")).toBeNull()
  })
})

describe("lookUpOrigin", () => {
  afterEach(() => vi.unstubAllGlobals())
  const stub = (pages: Record<string, string>) => {
    const asked: string[] = []
    vi.stubGlobal("fetch", async (url: string) => {
      const title = new URL(url).searchParams.get("titles")!
      asked.push(title)
      return new Response(JSON.stringify({ query: { pages: [{ extract: pages[title] }] } }))
    })
    return asked
  }
  const form = "\n== Spanish ==\n\n=== Verb ===\nescondió\n\nthird-person singular preterite indicative of esconder\n"

  it("follows an inflected form to its dictionary form, and links there", async () => {
    expect(lemmaFrom(form, "Spanish")).toBe("esconder")
    const asked = stub({ escondió: form, esconder: entry("Inherited from Latin abscondere (“to hide”).") })
    expect(await lookUpOrigin("Escondió", "spanish")).toMatchObject({
      text: "From Latin abscondere (“to hide”).",
      url: "https://en.wiktionary.org/wiki/esconder#Spanish",
    })
    expect(asked).toEqual(["escondió", "esconder"])
  })

  it("has nothing for an unknown word, or for someone learning English", async () => {
    const asked = stub({})
    expect(await lookUpOrigin("qqqq", "spanish")).toBeNull()
    expect(await lookUpOrigin("house", "english")).toBeNull()
    expect(asked).toEqual(["qqqq"])
  })
})
