import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { getResumePage, saveResumePage } from "@/lib/storage/resume-page-storage"
import { setReadingProgress } from "@/lib/storage/reading-progress-storage"

beforeEach(() => {
  const store = new Map<string, string>()
  vi.stubGlobal("window", {})
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  })
})
afterEach(() => vi.unstubAllGlobals())

describe("resume page words", () => {
  it("returns the page a read was left on", () => {
    setReadingProgress(null, "a", 2, 10, 14)
    saveResumePage(null, "a", 14, { text: "Hola", pageIndex: 2 })
    expect(getResumePage(null, "a")).toMatchObject({ text: "Hola", pageIndex: 2 })
  })

  it("returns nothing once the saved place has moved, e.g. from another device", () => {
    saveResumePage(null, "a", 14, { text: "Hola", pageIndex: 2 })
    setReadingProgress(null, "a", 5, 10, 40)
    expect(getResumePage(null, "a")).toBeNull()
  })

  it("keeps only the most recent reads", () => {
    for (let i = 0; i < 8; i++) {
      setReadingProgress(null, `b${i}`, 0, 1, 0)
      saveResumePage(null, `b${i}`, 0, { text: `t${i}`, pageIndex: 0 })
    }
    expect(getResumePage(null, "b0")).toBeNull()
    expect(getResumePage(null, "b7")?.text).toBe("t7")
  })
})
