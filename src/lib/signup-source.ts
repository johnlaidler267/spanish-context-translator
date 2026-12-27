/**
 * Marketing-channel attribution ("which post brought this user?").
 *
 * Shared links carry a tag: `lexalens.com/?ref=linkedin`, or the standard
 * `?utm_source=reddit&utm_medium=post&utm_campaign=launch`. A visit with no tag falls back
 * to the site that linked here (document.referrer, e.g. reddit.com -> "reddit", stored with
 * utm_medium "referrer"), so untagged posts and shares aren't all lumped into "unknown".
 * On page load we keep the first source this browser ever saw (first touch wins; a real tag
 * still replaces a referrer guess) in localStorage, then once a
 * Supabase session exists -- guest or real account -- write it to `signup_sources`
 * (migration 0035). Each user id is written at most once; a guest who later signs in
 * gets a second row under the real account, since that's a different user id.
 *
 * Coming back from signing in or paying isn't an arrival, so those referrers are ignored.
 * Someone who first arrived with no tag and no referrer stays "unknown" after signing in.
 *
 * `?ref=me` is the owner's own marker: it always replaces whatever this browser had, so every
 * session from a browser the owner has opened that link in is left out of the HQ analytics.
 *
 * Everything here is best-effort: storage or network failures must never affect the app.
 */
import { isAuthCallbackInUrl } from "@/lib/auth-callback-url"
import { supabase } from "@/lib/supabase"

const STORAGE_KEY = "lexalens.signupSource.v1"
const RECORDED_KEY = "lexalens.signupSource.recordedUserIds.v1"

export interface SignupSource {
  source: string
  utm_medium: string | null
  utm_campaign: string | null
  landing_path: string | null
  referrer: string | null
  first_seen_at: string
}

function clean(value: string | null, max: number): string | null {
  const trimmed = value?.trim().toLowerCase()
  return trimmed ? trimmed.slice(0, max) : null
}

const REFERRER_SOURCES: [RegExp, string][] = [
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "facebook"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)reddit\.com$|^redd\.it$/, "reddit"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)(t\.co|twitter\.com|x\.com)$/, "x"],
  [/(^|\.)threads\.(net|com)$/, "threads"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/, "linkedin"],
  [/^(www\.)?google\.[a-z.]+$/, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
]

/** Pages the app itself sends people to and gets them back from: Google sign-in, Supabase, Stripe. */
const ROUND_TRIP_HOSTS = /^accounts\.google\.[a-z.]+$|(^|\.)(supabase\.co|stripe\.com)$/

/** "https://old.reddit.com/r/x" -> "reddit". Null for no referrer or one from this site. */
export function sourceFromReferrer(referrer: string, ownHost: string): string | null {
  let host: string
  try {
    host = new URL(referrer).hostname.toLowerCase()
  } catch {
    return null
  }
  if (!host || host === ownHost.toLowerCase() || host.endsWith(".lexalens.com") || host === "lexalens.com") return null
  if (ROUND_TRIP_HOSTS.test(host)) return null
  for (const [pattern, name] of REFERRER_SOURCES) if (pattern.test(host)) return name
  return host.replace(/^www\./, "").slice(0, 100)
}

/**
 * Parses a tag from a query string, falling back to the referring site. Returns null when
 * there is neither.
 */
export function parseSignupSource(
  search: string,
  pathname: string,
  referrer: string,
  now: Date = new Date(),
  ownHost: string = typeof window === "undefined" ? "" : window.location.hostname,
): SignupSource | null {
  const params = new URLSearchParams(search)
  const tagged = clean(params.get("ref"), 100) ?? clean(params.get("utm_source"), 100)
  const source = tagged ?? (referrer ? sourceFromReferrer(referrer, ownHost) : null)
  if (!source) return null
  return {
    source,
    utm_medium: tagged ? clean(params.get("utm_medium"), 100) : "referrer",
    utm_campaign: clean(params.get("utm_campaign"), 200),
    landing_path: pathname.slice(0, 500) || null,
    referrer: referrer ? referrer.slice(0, 500) : null,
    first_seen_at: now.toISOString(),
  }
}

export function getStoredSignupSource(): SignupSource | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const stored = raw ? (JSON.parse(raw) as SignupSource) : null
    // Browsers that signed in before round trips were ignored may still hold one as their source.
    if (stored?.utm_medium === "referrer" && ROUND_TRIP_HOSTS.test(stored.source)) return null
    return stored
  } catch {
    return null
  }
}

/**
 * Call once on page load. Stores the URL's source unless this browser already has one; a
 * real tag replaces an earlier referrer guess, and `?ref=me` replaces anything.
 */
export function captureSignupSource(): void {
  try {
    const parsed = parseSignupSource(
      window.location.search,
      window.location.pathname,
      // A sign-in return can carry any referrer (a magic link opened from webmail, say).
      isAuthCallbackInUrl() ? "" : document.referrer,
    )
    if (!parsed) return
    const stored = getStoredSignupSource()
    const replace =
      !stored ||
      parsed.source === "me" ||
      (stored.utm_medium === "referrer" && parsed.utm_medium !== "referrer" && stored.source !== "me")
    if (!replace) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed))
    // A new source must reach the current session's row too, so forget which ids were written.
    if (stored) localStorage.removeItem(RECORDED_KEY)
  } catch {
    // Storage blocked (private mode etc.) -- attribution is optional.
  }
}

function getRecordedUserIds(): string[] {
  try {
    const raw = localStorage.getItem(RECORDED_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : []
  } catch {
    return []
  }
}

/**
 * Writes the stored tag for this user if there is one and it hasn't been written yet.
 * Insert-or-ignore: an existing row (first touch) is never overwritten.
 */
export async function recordSignupSource(userId: string): Promise<void> {
  const stored = getStoredSignupSource()
  if (!stored) return
  const recorded = getRecordedUserIds()
  if (recorded.includes(userId)) return

  try {
    const { error } = await supabase
      .from("signup_sources")
      .upsert({ user_id: userId, ...stored }, { onConflict: "user_id", ignoreDuplicates: true })
    if (error) return // Retry on a later load.
    localStorage.setItem(RECORDED_KEY, JSON.stringify([...recorded, userId].slice(-10)))
  } catch {
    // Network/storage failure -- retry on a later load.
  }
}
