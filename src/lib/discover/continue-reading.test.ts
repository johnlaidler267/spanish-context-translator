import { describe, it, expect } from "vitest"
import { buildContinueReadingItems } from "@/lib/discover/continue-reading"
import type { ContentItem } from "@/lib/discover/content-data"
import type { LibraryEpub } from "@/lib/storage/epub-library"
import type { RecentlyViewedEntry } from "@/lib/storage/reading-progress-storage"

// Landing page's Continue Reading row must interleave Discover catalog items and the reader's
// own uploaded library books by actual last-read recency (whichever 5 they touched most
// recently), not show Discover items first -- see landing-continue-reading.tsx.

function discoverItem(id: string): ContentItem {
  return {
    id,
    title: `Discover ${id}`,
    author: "Some Author",
    type: "book",
    difficulty: "beginner",
    wordCount: 1000,
    language: "Spanish",
    coverImage: "",
    tags: [],
    preview: "preview text",
    estimatedTime: "10 min",
  }
}

function libraryBook(id: string): LibraryEpub {
  return {
    id,
    title: `Library ${id}`,
    fileName: `${id}.epub`,
    charCount: 5000,
    createdAt: 0,
    updatedAt: 0,
    coverImage: null,
    author: null,
    description: null,
    storyStartOffset: 0,
    language: null,
  }
}

function entry(contentId: string, updatedAt: number, pageIndex = 2, totalPages = 10): RecentlyViewedEntry {
  return { contentId, pageIndex, totalPages, updatedAt }
}

describe("buildContinueReadingItems", () => {
  it("interleaves a discover item and a personal upload by recency, most recent first", () => {
    const catalog = [discoverItem("d1")]
    const library = [libraryBook("u1")]
    // u1 was touched more recently than d1, so it must come first even though it's a personal
    // upload rather than a Discover item.
    const recent = [entry("u1", 2000), entry("d1", 1000)]

    const items = buildContinueReadingItems(recent, catalog, library, 5, "spanish")

    expect(items).toMatchObject([
      { kind: "library", book: library[0], percent: 30 },
      { kind: "discover", content: catalog[0], percent: 30 },
    ])
  })

  it("caps the result at `limit`, keeping only the most recent entries", () => {
    const catalog = [discoverItem("d1"), discoverItem("d2"), discoverItem("d3")]
    const library = [libraryBook("u1"), libraryBook("u2"), libraryBook("u3")]
    const recent = [
      entry("u1", 6000),
      entry("d1", 5000),
      entry("u2", 4000),
      entry("d2", 3000),
      entry("u3", 2000),
      entry("d3", 1000),
    ]

    const items = buildContinueReadingItems(recent, catalog, library, 5, "spanish")

    expect(items).toHaveLength(5)
    expect(items.map((i) => (i.kind === "library" ? i.book.id : i.content.id))).toEqual([
      "u1",
      "d1",
      "u2",
      "d2",
      "u3",
    ])
  })

  it("skips entries whose content no longer exists in either source, without counting against the cap", () => {
    const catalog = [discoverItem("d1")]
    const library = [libraryBook("u1")]
    const recent = [
      entry("deleted-book", 3000),
      entry("u1", 2000),
      entry("d1", 1000),
    ]

    const items = buildContinueReadingItems(recent, catalog, library, 5, "spanish")

    expect(items.map((i) => (i.kind === "library" ? i.book.id : i.content.id))).toEqual(["u1", "d1"])
  })

  it("reports null percent when no page total was ever recorded", () => {
    const library = [libraryBook("u1")]
    const recent: RecentlyViewedEntry[] = [{ contentId: "u1", pageIndex: 0, updatedAt: 1000 }]

    const items = buildContinueReadingItems(recent, [], library, 5, "spanish")

    expect(items).toMatchObject([{ kind: "library", book: library[0], percent: null }])
  })

  it("shows the same book only once when it exists under two ids, keeping the most recent", () => {
    // Same EPUB uploaded twice (two user_epubs rows), plus a Discover copy of it -- three ids,
    // one book. Title/author match loosely (case, whitespace, curly vs straight apostrophe).
    const camus = (id: string, title: string, author: string | null): LibraryEpub => ({
      ...libraryBook(id),
      title,
      author,
    })
    const library = [
      camus("u1", "Noces, suivi de L'été", "Albert Camus"),
      camus("u2", "  noces, suivi de L’été ", "albert camus"),
      libraryBook("u3"),
    ]
    const catalog = [{ ...discoverItem("d1"), title: "Noces, suivi de L'été", author: "Albert Camus" }]
    const recent = [entry("u2", 4000), entry("u1", 3000), entry("d1", 2500), entry("u3", 2000)]

    const items = buildContinueReadingItems(recent, catalog, library, 2, "spanish")

    expect(items).toMatchObject([
      { kind: "library", book: library[1], percent: 30 },
      { kind: "library", book: library[2], percent: 30 },
    ])
  })

  it("hides Discover items in another language, and shows them again on switching back", () => {
    const spanish = discoverItem("es1")
    const french = { ...discoverItem("fr1"), language: "French" }
    const library = [libraryBook("u1")]
    const recent = [entry("es1", 300), entry("fr1", 200), entry("u1", 100)]

    const inFrench = buildContinueReadingItems(recent, [spanish, french], library, 5, "french")
    expect(inFrench.map((i) => (i.kind === "discover" ? i.content.id : i.book.id))).toEqual(["fr1", "u1"])

    const inSpanish = buildContinueReadingItems(recent, [spanish, french], library, 5, "spanish")
    expect(inSpanish.map((i) => (i.kind === "discover" ? i.content.id : i.book.id))).toEqual(["es1", "u1"])
  })

  it("hides uploads tagged with another language, but keeps ones of unknown language", () => {
    const spanishUpload = { ...libraryBook("es-upload"), language: "spanish" as const }
    const frenchUpload = { ...libraryBook("fr-upload"), language: "french" as const }
    const unknownUpload = libraryBook("unknown-upload")
    const recent = [entry("es-upload", 300), entry("fr-upload", 200), entry("unknown-upload", 100)]
    const library = [spanishUpload, frenchUpload, unknownUpload]

    const ids = (learning: "spanish" | "french") =>
      buildContinueReadingItems(recent, [], library, 5, learning).map((i) =>
        i.kind === "library" ? i.book.id : i.content.id,
      )
    expect(ids("french")).toEqual(["fr-upload", "unknown-upload"])
    expect(ids("spanish")).toEqual(["es-upload", "unknown-upload"])
  })
})
