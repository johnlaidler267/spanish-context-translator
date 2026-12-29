// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest"
import { isNoise, isRecordingHost } from "@/lib/client-errors"

const insert = vi.fn()
vi.mock("@/lib/supabase", () => ({
  supabase: {
    from: () => ({ insert }),
    auth: { getSession: async () => ({ data: { session: { user: { id: "u1" } } } }) },
  },
}))
const flush = () => new Promise((r) => setTimeout(r, 0))
const err = { kind: "shown", title: "Translation failed", message: "m" } as const

describe("client errors", () => {
  beforeEach(() => {
    vi.resetModules()
    vi.unstubAllEnvs()
    insert.mockReset().mockResolvedValue({ error: null })
  })

  it("records only on the live site", async () => {
    expect(isRecordingHost("www.lexalens.com")).toBe(true)
    expect(isRecordingHost("lexalens-git-x.vercel.app")).toBe(false)
    const { recordClientError } = await import("@/lib/client-errors")
    recordClientError(err)
    await flush()
    expect(insert).not.toHaveBeenCalled()
  })

  it("never sends the reader's text or email, and records a repeat once", async () => {
    vi.stubEnv("VITE_RECORD_CLIENT_ERRORS", "true")
    const { recordClientError } = await import("@/lib/client-errors")
    const error = { ...err, detail: "No JSON array found in response. Preview: Había una vez\nun zorro (a@b.com)" }
    recordClientError(error)
    recordClientError(error)
    recordClientError({ ...err, message: "Cannot email ana@example.com" })
    await flush()
    expect(insert).toHaveBeenCalledTimes(2)
    expect(insert.mock.calls[0]![0].detail).toBe("No JSON array found in response.")
    expect(insert.mock.calls[1]![0].message).toBe("Cannot email [email]")
  })

  it("stops after 10 in one page load", async () => {
    vi.stubEnv("VITE_RECORD_CLIENT_ERRORS", "true")
    const { recordClientError } = await import("@/lib/client-errors")
    for (let i = 0; i < 30; i++) recordClientError({ ...err, message: String(i) })
    await flush()
    expect(insert).toHaveBeenCalledTimes(10)
  })

  it("ignores extensions and browser chatter, keeps real errors", () => {
    expect(isNoise("x is undefined", "chrome-extension://abc/x.js")).toBe(true)
    expect(isNoise("ResizeObserver loop completed with undelivered notifications.")).toBe(true)
    expect(isNoise("TypeError: Failed to fetch dynamically imported module: https://www.lexalens.com/a.js")).toBe(false)
  })
})
