/**
 * Groq/OpenAI-style throttling.
 *
 * Do not treat bare "HTTP 429" as a match: Supabase/Edge and other layers return
 * 429 for unrelated reasons, and `UsageError` uses `HTTP ${status}` — that was
 * incorrectly opening the Groq "rate limit" modal.
 *
 * Real LLM throttle copy almost always includes one of the phrases below; our
 * `translate.ts` throws messages that include "rate limit" for Groq 429.
 */
export function isRateLimitApiMessage(message: string): boolean {
  const m = message.toLowerCase()
  return (
    /rate[\s_-]*limit|ratelimit/.test(m) ||
    m.includes("too many requests") ||
    m.includes("throttl") ||
    m.includes("requests per minute") ||
    m.includes("tokens per minute") ||
    m.includes("tpm") ||
    m.includes("rpm") ||
    m.includes("over capacity") ||
    m.includes("quota exceeded") ||
    m.includes("gemini quota")
  )
}

/**
 * Whether a failed translate / edge call is worth auto-retrying (transient network or server).
 * Avoids hammering rate limits, auth failures, or obvious bad requests.
 */
export function isRetryableTranslationFailure(message: string): boolean {
  const trimmed = message.trim()
  if (!trimmed) return true
  if (isRateLimitApiMessage(trimmed)) return false
  const m = trimmed.toLowerCase()
  if (m.includes("http 401") || m.includes("http 403")) return false
  if (m.includes("http 404")) return false
  if (m.includes("http 400")) return false
  if (m.includes("invalid api key") || m.includes("incorrect api key")) return false
  if (/http 5\d\d/.test(m)) return true
  if (m.includes("http 408")) return true
  if (m.includes("failed to fetch")) return true
  if (m.includes("networkerror") || m.includes("load failed")) return true
  if (m.includes("econnrefused") || m.includes("econnreset")) return true
  if (m.includes("timeout") || m.includes("timed out")) return true
  if (m.includes("temporarily unavailable")) return true
  return false
}

export const OFFLINE_MESSAGE = "Can't reach LexaLens. Check your connection and try again."
export const SESSION_EXPIRED_MESSAGE = "Your session expired. Refresh the page and try again."
export const TRANSLATOR_SNAG_MESSAGE = "The translator hit a snag. Try again in a moment."

/**
 * What a reader sees when translating a page fails. The raw message is whatever the edge
 * function, the model or fetch() said ("upstream", "Failed to fetch", "No JSON array found…"),
 * which means nothing to a reader, so only usage-limit text (already written for people) is
 * shown as is. Log the raw message separately if it's needed for debugging.
 */
export function friendlyTranslationError(raw: string, online: boolean = typeof navigator === "undefined" || navigator.onLine !== false): string {
  const m = raw.trim().toLowerCase()
  if (isRateLimitApiMessage(raw) || m.includes("daily usage limit")) return raw.trim()
  if (
    !online ||
    m.includes("failed to fetch") ||
    m.includes("load failed") ||
    m.includes("networkerror") ||
    m.includes("network request failed") ||
    m.includes("internet") ||
    m.includes("timeout") ||
    m.includes("timed out")
  ) {
    return OFFLINE_MESSAGE
  }
  if (
    m.includes("http 401") ||
    m.includes("not authenticated") ||
    m.includes("jwt") ||
    m.includes("session expired")
  ) {
    return SESSION_EXPIRED_MESSAGE
  }
  return TRANSLATOR_SNAG_MESSAGE
}
