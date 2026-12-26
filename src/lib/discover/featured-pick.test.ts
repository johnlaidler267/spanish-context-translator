import { describe, expect, it } from "vitest"
import { contentItems } from "@/lib/discover/content-data"
import { pickFeatured } from "@/lib/discover/featured-pick"

const VENTANILLA_ID = "b0000001-0000-4000-8000-000000000010"

describe("pickFeatured", () => {
  it("features the hand-picked title with its hook, wherever it sits in the list", () => {
    const pick = { ...contentItems[0], id: VENTANILLA_ID }
    const result = pickFeatured([contentItems[1], contentItems[2], pick])
    expect(result?.item).toBe(pick)
    expect(result?.hook).toMatch(/tax clerk/)
    expect(result?.opening).toMatch(/^Me llamo Gil/)
  })

  it("falls back to the first item, without a hook, when the pick isn't in the catalog", () => {
    expect(pickFeatured(contentItems)).toEqual({ item: contentItems[0] })
  })

  it("features nothing when the catalog is empty", () => {
    expect(pickFeatured([])).toBeNull()
  })
})
