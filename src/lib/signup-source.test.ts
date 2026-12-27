// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const upsert = vi.fn()
vi.mock("@/lib/supabase", () => ({
  supabase: { from: vi.fn(() => ({ upsert })) },
}))

import {
  captureSignupSource,
  getStoredSignupSource,
  parseSignupSource,
  recordSignupSource,
  sourceFromReferrer,
} from "@/lib/signup-source"

const NOW = new Date("2026-11-09T12:00:00Z")

describe("parseSignupSource", () => {
  it("reads ?ref and lowercases it", () => {
    expect(parseSignupSource("?ref=LinkedIn", "/", "", NOW)).toMatchObject({
      source: "linkedin",
      utm_medium: null,
      landing_path: "/",
    })
  })

  it("falls back to utm_source and keeps medium/campaign", () => {
    expect(
      parseSignupSource("?utm_source=reddit&utm_medium=post&utm_campaign=launch", "/discover", "https://reddit.com/", NOW),
    ).toMatchObject({
      source: "reddit",
      utm_medium: "post",
      utm_campaign: "launch",
      landing_path: "/discover",
      referrer: "https://reddit.com/",
    })
  })

  it("falls back to the referring site when there's no tag", () => {
    expect(parseSignupSource("", "/", "https://old.reddit.com/r/Spanish/comments/x", NOW, "lexalens.com")).toMatchObject({
      source: "reddit",
      utm_medium: "referrer",
    })
    expect(parseSignupSource("", "/", "https://l.instagram.com/?u=x", NOW, "lexalens.com")?.source).toBe("instagram")
    expect(parseSignupSource("", "/", "https://www.someblog.org/post", NOW, "lexalens.com")?.source).toBe("someblog.org")
  })

  it("ignores a referrer from the site itself", () => {
    expect(sourceFromReferrer("https://lexalens.com/discover", "lexalens.com")).toBeNull()
    expect(sourceFromReferrer("https://www.lexalens.com/", "lexalens.com")).toBeNull()
    expect(sourceFromReferrer("not a url", "lexalens.com")).toBeNull()
  })

  it("returns null with no tag", () => {
    expect(parseSignupSource("?code=abc", "/", "", NOW)).toBeNull()
    expect(parseSignupSource("?ref=%20", "/", "", NOW)).toBeNull()
  })
})

describe("capture + record", () => {
  beforeEach(() => {
    localStorage.clear()
    upsert.mockReset()
    upsert.mockResolvedValue({ error: null })
  })

  it("keeps the first tag this browser saw", () => {
    window.history.replaceState(null, "", "/?ref=linkedin")
    captureSignupSource()
    window.history.replaceState(null, "", "/?ref=tiktok")
    captureSignupSource()
    expect(getStoredSignupSource()?.source).toBe("linkedin")
  })

  it("lets a real tag replace a referrer guess, but not another tag", () => {
    Object.defineProperty(document, "referrer", { value: "https://www.reddit.com/", configurable: true })
    window.history.replaceState(null, "", "/")
    captureSignupSource()
    expect(getStoredSignupSource()).toMatchObject({ source: "reddit", utm_medium: "referrer" })
    window.history.replaceState(null, "", "/?ref=teachers")
    captureSignupSource()
    expect(getStoredSignupSource()?.source).toBe("teachers")
    window.history.replaceState(null, "", "/?ref=tiktok")
    captureSignupSource()
    expect(getStoredSignupSource()?.source).toBe("teachers")
    Object.defineProperty(document, "referrer", { value: "", configurable: true })
  })

  describe("coming back from sign-in", () => {
    const setReferrer = (value: string) =>
      Object.defineProperty(document, "referrer", { value, configurable: true })
    afterEach(() => setReferrer(""))

    it("doesn't count Google sign-in or Stripe as a source", () => {
      window.history.replaceState(null, "", "/")
      for (const referrer of ["https://accounts.google.com/", "https://abc.supabase.co/", "https://checkout.stripe.com/"]) {
        setReferrer(referrer)
        captureSignupSource()
        expect(getStoredSignupSource()).toBeNull()
      }
    })

    it("ignores any referrer on a sign-in return, such as webmail", () => {
      setReferrer("https://mail.google.com/")
      for (const url of ["/?code=abc", "/#access_token=abc"]) {
        window.history.replaceState(null, "", url)
        captureSignupSource()
        expect(getStoredSignupSource()).toBeNull()
      }
    })

    it("records the original source under the new account", async () => {
      setReferrer("https://www.reddit.com/")
      window.history.replaceState(null, "", "/")
      captureSignupSource()
      setReferrer("https://accounts.google.com/")
      window.history.replaceState(null, "", "/?code=abc")
      captureSignupSource()
      await recordSignupSource("real-1")
      expect(upsert).toHaveBeenCalledWith(expect.objectContaining({ source: "reddit" }), expect.anything())
    })

    it("forgets a sign-in page stored before this was ignored", async () => {
      localStorage.setItem(
        "lexalens.signupSource.v1",
        JSON.stringify({ source: "accounts.google.com", utm_medium: "referrer" }),
      )
      await recordSignupSource("real-1")
      expect(upsert).not.toHaveBeenCalled()
      setReferrer("https://www.reddit.com/")
      window.history.replaceState(null, "", "/")
      captureSignupSource()
      expect(getStoredSignupSource()?.source).toBe("reddit")
    })
  })

  it("?ref=me always wins, and later tags don't replace it", () => {
    window.history.replaceState(null, "", "/?ref=instagram")
    captureSignupSource()
    window.history.replaceState(null, "", "/?ref=me")
    captureSignupSource()
    expect(getStoredSignupSource()?.source).toBe("me")
    window.history.replaceState(null, "", "/?ref=reddit")
    captureSignupSource()
    expect(getStoredSignupSource()?.source).toBe("me")
  })

  it("writes once per user id, and again for a new user id", async () => {
    window.history.replaceState(null, "", "/?ref=reddit")
    captureSignupSource()

    await recordSignupSource("guest-1")
    await recordSignupSource("guest-1")
    expect(upsert).toHaveBeenCalledTimes(1)
    expect(upsert).toHaveBeenCalledWith(
      expect.objectContaining({ user_id: "guest-1", source: "reddit" }),
      { onConflict: "user_id", ignoreDuplicates: true },
    )

    await recordSignupSource("real-1")
    expect(upsert).toHaveBeenCalledTimes(2)
  })

  it("retries later when the write fails", async () => {
    window.history.replaceState(null, "", "/?ref=reddit")
    captureSignupSource()
    upsert.mockResolvedValueOnce({ error: { message: "relation does not exist" } })
    await recordSignupSource("u1")
    await recordSignupSource("u1")
    expect(upsert).toHaveBeenCalledTimes(2)
  })

  it("does nothing without a stored tag", async () => {
    window.history.replaceState(null, "", "/")
    captureSignupSource()
    await recordSignupSource("u1")
    expect(upsert).not.toHaveBeenCalled()
  })
})
