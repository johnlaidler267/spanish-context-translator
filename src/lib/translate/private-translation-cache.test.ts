import { beforeEach, describe, expect, it, vi } from "vitest"
import type { ReconciledItem } from "@/lib/translate/types"

const table = new Map<string, unknown>()
let readsFail = false
const keyOf = (r: Record<string, unknown>) =>
  [r.epub_id, r.source_hash, r.target_lang, r.model_version].join("|")

vi.mock("@/lib/supabase", () => ({
  supabase: {
    from: () => {
      const filters: Record<string, unknown> = {}
      const q = {
        select: () => q,
        eq: (col: string, v: unknown) => {
          filters[col] = v
          return q
        },
        maybeSingle: async () => {
          if (readsFail) throw new Error("network down")
          const chunks = table.get(keyOf(filters))
          return { data: chunks ? { chunks } : null, error: null }
        },
        insert: async (row: Record<string, unknown>) => {
          table.set(keyOf(row), row.chunks)
          return { error: null }
        },
      }
      return q
    },
  },
}))

const { loadBatchWithPrivateCache } = await import("@/lib/translate/private-translation-cache")
const items = (chunk: string): ReconciledItem[] => [{ type: "chunk", chunk, meaning: "m" }]
const book = { epubId: "b1", targetLang: "english" }

describe("loadBatchWithPrivateCache", () => {
  beforeEach(() => {
    table.clear()
    readsFail = false
  })

  it("translates a piece once, then reuses it", async () => {
    await loadBatchWithPrivateCache(book, "hola", async () => items("hola"))
    const again = vi.fn(async () => items("DIFFERENT"))
    expect(await loadBatchWithPrivateCache(book, "hola", again)).toEqual(items("hola"))
    expect(again).not.toHaveBeenCalled()
  })

  it("misses for a different book, text or language", async () => {
    await loadBatchWithPrivateCache(book, "hola", async () => items("hola"))
    const t = vi.fn(async () => items("x"))
    await loadBatchWithPrivateCache({ ...book, epubId: "b2" }, "hola", t)
    await loadBatchWithPrivateCache(book, "hola!", t)
    await loadBatchWithPrivateCache({ ...book, targetLang: "french" }, "hola", t)
    expect(t).toHaveBeenCalledTimes(3)
  })

  it("never saves a mostly untranslated reply", async () => {
    const text = "Una máquina de escribir reventó mi destino. ".repeat(4)
    await loadBatchWithPrivateCache(book, text, async () => [{ type: "text", text }, ...items("sin embargo")])
    expect(table.size).toBe(0)
  })

  it("still translates when the table can't be reached", async () => {
    readsFail = true
    expect(await loadBatchWithPrivateCache(book, "hola", async () => items("hola"))).toEqual(items("hola"))
  })
})
