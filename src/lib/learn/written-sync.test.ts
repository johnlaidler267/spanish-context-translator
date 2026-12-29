import type { User } from "@supabase/supabase-js"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const orderMock = vi.fn()
const upsertMock = vi.fn()
vi.mock("@/lib/supabase", () => ({
  supabase: { from: () => ({ select: () => ({ eq: () => ({ order: orderMock }) }), upsert: upsertMock }) },
}))
vi.mock("@/contexts/auth-context", () => ({ useAuth: () => ({ user: null, isLoading: false }) }))

import { loadWrittenSentences, saveWrittenSentences } from "@/lib/learn/progress-storage"
import { recordWrittenSentence, resetWrittenSync, syncWrittenSentences } from "@/lib/learn/written-sync"

const ana = { id: "ana" } as User
const ben = { id: "ben" } as User
const guest = { id: "g", is_anonymous: true } as User
const account = (...ids: string[]) => orderMock.mockResolvedValue({ data: ids.map((sentence_id) => ({ sentence_id })), error: null })
const sent = () => upsertMock.mock.calls.flatMap(([rows]) => (rows as { sentence_id: string }[]).map((r) => r.sentence_id))

describe("written-sync", () => {
  beforeEach(() => {
    const store = new Map<string, string>()
    vi.stubGlobal("localStorage", {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    })
    vi.spyOn(console, "warn").mockImplementation(() => {})
    vi.clearAllMocks()
    upsertMock.mockResolvedValue({ error: null })
    resetWrittenSync()
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it("joins the two lists and sends up only what the account was missing", async () => {
    saveWrittenSentences(["b", "c", "d"])
    account("a", "b")
    await syncWrittenSentences(ana)
    expect(loadWrittenSentences()).toEqual(["a", "b", "c", "d"])
    expect(sent()).toEqual(["c", "d"])
  })

  it("doesn't hand one account's progress to the next one on the same device", async () => {
    saveWrittenSentences(["a"])
    account()
    await syncWrittenSentences(ana)
    upsertMock.mockClear()
    account("x")
    await syncWrittenSentences(ben)
    expect(loadWrittenSentences()).toEqual(["x"])
    expect(sent()).toEqual([])
  })

  it("keeps the device's list when the account can't be reached, and tries again next time", async () => {
    saveWrittenSentences(["a"])
    orderMock.mockResolvedValue({ data: null, error: { message: "down" } })
    await syncWrittenSentences(ana)
    expect(loadWrittenSentences()).toEqual(["a"])
    account("b")
    await syncWrittenSentences(ana)
    expect(loadWrittenSentences()).toEqual(["b", "a"])
  })

  it("leaves guests on their own device", async () => {
    await syncWrittenSentences(guest)
    recordWrittenSentence(guest, "a")
    recordWrittenSentence(null, "b")
    expect(loadWrittenSentences()).toEqual(["a", "b"])
    expect(orderMock).not.toHaveBeenCalled()
    expect(upsertMock).not.toHaveBeenCalled()
  })
})
