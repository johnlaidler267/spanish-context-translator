import { describe, expect, it } from "vitest"
import {
  friendlyTranslationError,
  OFFLINE_MESSAGE,
  SESSION_EXPIRED_MESSAGE,
  TRANSLATOR_SNAG_MESSAGE,
} from "@/lib/api-errors"

describe("friendlyTranslationError", () => {
  it("blames the connection when the request never got through", () => {
    expect(friendlyTranslationError("Failed to fetch")).toBe(OFFLINE_MESSAGE) // Chrome
    expect(friendlyTranslationError("Load failed")).toBe(OFFLINE_MESSAGE) // Safari
    expect(friendlyTranslationError("NetworkError when attempting to fetch resource.")).toBe(OFFLINE_MESSAGE) // Firefox
    expect(friendlyTranslationError("Request timed out")).toBe(OFFLINE_MESSAGE)
    expect(friendlyTranslationError("upstream", false)).toBe(OFFLINE_MESSAGE)
  })

  it("asks for a refresh when the session is gone", () => {
    expect(friendlyTranslationError("HTTP 401")).toBe(SESSION_EXPIRED_MESSAGE)
    expect(friendlyTranslationError("Not authenticated")).toBe(SESSION_EXPIRED_MESSAGE)
  })

  it("hides server and model jargon behind one plain message", () => {
    expect(friendlyTranslationError("upstream", true)).toBe(TRANSLATOR_SNAG_MESSAGE)
    expect(friendlyTranslationError("No JSON array found in response. Preview: {", true)).toBe(TRANSLATOR_SNAG_MESSAGE)
    expect(friendlyTranslationError("HTTP 502", true)).toBe(TRANSLATOR_SNAG_MESSAGE)
  })

  it("passes usage-limit text through, since it's already written for readers", () => {
    const daily = "You've reached your daily usage limit. It resets at midnight UTC."
    expect(friendlyTranslationError(daily, true)).toBe(daily)
    expect(friendlyTranslationError("Rate limit reached. Try again shortly.", true)).toBe(
      "Rate limit reached. Try again shortly.",
    )
  })
})
