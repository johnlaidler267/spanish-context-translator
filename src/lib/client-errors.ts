/**
 * Records the errors visitors run into (migration 0045), listed in LexaLens HQ. Without it, an
 * error that only hits, say, guests on large screens is invisible to us.
 *
 * Best-effort: recording never affects the app, and never records the reader's own text.
 */
import { useEffect } from "react"
import { supabase } from "@/lib/supabase"

export interface ClientError {
  /** shown: an error message; limit: a plan/rate limit message; crash: the page broke; script: unseen code error. */
  kind: "shown" | "limit" | "crash" | "script"
  title: string
  message: string
  /** The raw cause, when `message` is a friendlier version of it. */
  detail?: string | null
}

const MAX_PER_PAGE_LOAD = 10
const recorded = new Set<string>()

/** Only the live site: errors on previews and local copies are ours, not a visitor's. */
export function isRecordingHost(hostname: string): boolean {
  return hostname === "lexalens.com" || hostname === "www.lexalens.com"
}

/** Browser extensions, in-app browsers' injected code, and harmless browser notices. */
export function isNoise(message: string, source = ""): boolean {
  return (
    /extension:\/\//.test(source) ||
    /^Script error\.?$|ResizeObserver loop|AbortError|aborted|webkit\.messageHandlers|_AutofillCallbackHandler|Java object is gone|play\(\) (request|failed)/i.test(
      message,
    )
  )
}

/** Model-reply previews quote the reader's text, so they're dropped, and emails are masked. */
function clean(text: string, max: number): string {
  return text
    .replace(/\s*Preview:[\s\S]*$/, "")
    .replace(/[^\s@"'<>()]+@[^\s@"'<>()]+/g, "[email]")
    .slice(0, max)
}

export function recordClientError(error: ClientError): void {
  if (!isRecordingHost(window.location.hostname) && import.meta.env.VITE_RECORD_CLIENT_ERRORS !== "true") return
  const key = `${error.kind}|${error.title}|${error.message}|${error.detail ?? ""}`
  if (recorded.has(key) || recorded.size >= MAX_PER_PAGE_LOAD) return
  recorded.add(key)
  void write(error).catch(() => {})
}

async function write({ kind, title, message, detail }: ClientError) {
  const { data } = await supabase.auth.getSession()
  const userId = data.session?.user.id
  if (!userId) return
  await supabase.from("client_errors").insert({
    user_id: userId,
    kind,
    title: clean(title, 200),
    message: clean(message, 500),
    detail: detail && detail !== message ? clean(detail, 500) : null,
    path: window.location.pathname.slice(0, 200),
    screen: `${window.innerWidth}x${window.innerHeight}`,
  })
}

/** For a component that is itself the error message: records it when it appears. */
export function useRecordShownError({ kind, title, message, detail }: ClientError): void {
  useEffect(() => {
    recordClientError({ kind, title, message, detail })
  }, [kind, title, message, detail])
}

/** Errors nothing in the app caught. Call once, at startup. */
export function recordUncaughtErrors(): void {
  window.addEventListener("error", (e) => {
    const message = e.message ?? ""
    if (!message || isNoise(message, e.filename)) return
    recordClientError({ kind: "script", title: "Uncaught error", message, detail: e.error?.stack })
  })
  window.addEventListener("unhandledrejection", (e) => {
    const reason: unknown = e.reason
    const message = reason instanceof Error ? `${reason.name}: ${reason.message}` : String(reason)
    const stack = reason instanceof Error ? reason.stack : undefined
    if (isNoise(message, stack)) return
    recordClientError({ kind: "script", title: "Unhandled rejection", message, detail: stack })
  })
}
