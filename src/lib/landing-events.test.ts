// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest"

const upsert = vi.fn()
const getSession = vi.fn()
vi.mock("@/lib/supabase", () => ({
  supabase: { from: vi.fn(() => ({ upsert })), auth: { getSession: () => getSession() } },
}))

const flush = () => new Promise((r) => setTimeout(r, 0))

describe("recordLandingEvent", () => {
  beforeEach(() => {
    vi.resetModules()
    localStorage.clear()
    upsert.mockReset().mockResolvedValue({ error: null })
    getSession.mockReset().mockResolvedValue({ data: { session: { user: { id: "u1" } } } })
  })

  it("writes each event once per browser", async () => {
    const { recordLandingEvent } = await import("@/lib/landing-events")
    recordLandingEvent("demo_touched")
    recordLandingEvent("demo_touched")
    await flush()
    recordLandingEvent("demo_touched")
    recordLandingEvent("read_opened")
    await flush()
    expect(upsert).toHaveBeenCalledTimes(2)
    expect(upsert).toHaveBeenCalledWith(
      { user_id: "u1", event: "demo_touched" },
      { onConflict: "user_id,event", ignoreDuplicates: true },
    )
  })

  it("retries on a later call when there was no session yet", async () => {
    getSession.mockResolvedValueOnce({ data: { session: null } })
    const { recordLandingEvent } = await import("@/lib/landing-events")
    recordLandingEvent("signin_wall")
    await flush()
    expect(upsert).not.toHaveBeenCalled()
    recordLandingEvent("signin_wall")
    await flush()
    expect(upsert).toHaveBeenCalledTimes(1)
  })

  it("retries after a failed write", async () => {
    upsert.mockResolvedValueOnce({ error: { message: "nope" } })
    const { recordLandingEvent } = await import("@/lib/landing-events")
    recordLandingEvent("read_opened")
    await flush()
    recordLandingEvent("read_opened")
    await flush()
    expect(upsert).toHaveBeenCalledTimes(2)
  })
})
