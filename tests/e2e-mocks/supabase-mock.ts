/**
 * Reusable Playwright mocking harness for LexaLens.
 *
 * Fakes a signed-in Supabase session and intercepts the backend calls a normal
 * signed-in flow makes (Supabase Auth, PostgREST tables, and the groq-chat /
 * gemini-chat / chunk-details / track-usage Edge Functions), so a Playwright test can drive real
 * pages/components against a local build with no real Supabase project or Groq key.
 *
 * See tests/e2e-mocks/README.md for how to use this in a new test, and — importantly —
 * when to prefer this over a Vitest/RTL component test instead.
 */

import type { Page } from "@playwright/test"
// The deployed server's own limit tables, so the fake below can't drift from the real plan limits.
import { getTierLimits, type TierId } from "../../supabase/functions/_shared/tiers"
import {
  METRIC_CONFIG,
  PER_SUBMISSION_LIMIT_METRICS,
  incrementsDeltaForMetric,
  type UsageMetric,
} from "../../supabase/functions/_shared/usage-metrics"

// ─── Fixed test env ─────────────────────────────────────────────────────────────
//
// These MUST match the VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY the dev/preview
// server is started with (see playwright.config.ts `webServer.env`) — Vite inlines
// `import.meta.env.VITE_*` from those at request/build time, so the app's actual
// supabase-js client is pointed at this URL. Also matches the dummy vitest uses
// (see vite.config.js `test.env`), so it's consistent across both test layers.

export const MOCK_SUPABASE_URL = "https://example.supabase.co"
export const MOCK_SUPABASE_ANON_KEY = "test-anon-key"

// ─── Fake signed-in user / session ──────────────────────────────────────────────

export interface MockUser {
  id: string
  email: string
  /** Supabase Auth user_metadata (display name, saved learning language, ...). Default: {}. */
  user_metadata?: Record<string, unknown>
}

export const DEFAULT_MOCK_USER: MockUser = {
  id: "00000000-0000-4000-8000-000000000001",
  email: "test-user@example.com",
}

/**
 * supabase-js's storage key for the persisted session, derived the same way the
 * client itself does it: `sb-<first label of the URL's hostname>-auth-token`
 * (see node_modules/@supabase/supabase-js SupabaseClient constructor). Seeding
 * localStorage under this exact key is what makes GoTrueClient treat the page as
 * already signed in on load, with no network round-trip.
 */
export function supabaseAuthStorageKey(supabaseUrl: string = MOCK_SUPABASE_URL): string {
  const hostname = new URL(supabaseUrl).hostname
  return `sb-${hostname.split(".")[0]}-auth-token`
}

function buildFakeSession(user: MockUser, isAnonymous = false) {
  const nowSec = Math.floor(Date.now() / 1000)
  const nowIso = new Date().toISOString()
  const authUser = {
    id: user.id,
    aud: "authenticated",
    role: "authenticated",
    email: user.email,
    phone: "",
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: user.user_metadata ?? {},
    identities: [],
    created_at: nowIso,
    updated_at: nowIso,
    confirmed_at: nowIso,
    email_confirmed_at: nowIso,
    last_sign_in_at: nowIso,
    is_anonymous: isAnonymous,
  }
  return {
    access_token: "mock-access-token",
    refresh_token: "mock-refresh-token",
    token_type: "bearer",
    expires_in: 3600,
    // Comfortably beyond any single test run — avoids supabase-js's background
    // auto-refresh tick firing a real (unmocked) refresh request mid-test.
    expires_at: nowSec + 3600,
    user: authUser,
  }
}

export type FakeSession = ReturnType<typeof buildFakeSession>

/**
 * Seed a signed-in Supabase session into localStorage *before* any page script runs.
 * Combine with `mockAuthRoutes` (or just use `setupMocks`, which does both) so calls
 * that validate the session server-side (e.g. `supabase.auth.getUser()`, used by
 * `checkSubscriptionStatus`) also resolve as this same user instead of hitting a
 * real — and here, nonexistent — Supabase project.
 */
export async function mockSignedInSession(
  page: Page,
  opts: { user?: Partial<MockUser>; supabaseUrl?: string } = {},
): Promise<FakeSession> {
  const user: MockUser = { ...DEFAULT_MOCK_USER, ...opts.user }
  const session = buildFakeSession(user)
  const storageKey = supabaseAuthStorageKey(opts.supabaseUrl ?? MOCK_SUPABASE_URL)
  const serialized = JSON.stringify(session)
  await page.addInitScript(
    ({ storageKey: key, value }) => {
      window.localStorage.setItem(key, value)
    },
    { storageKey, value: serialized },
  )
  return session
}

/** Intercepts the Supabase Auth (GoTrue) endpoints the app actually calls for an already-signed-in session. */
export async function mockAuthRoutes(
  page: Page,
  session: FakeSession,
  opts: { supabaseUrl?: string } = {},
): Promise<void> {
  const base = opts.supabaseUrl ?? MOCK_SUPABASE_URL
  // `supabase.auth.getUser()` — unlike getSession(), this always makes a network call
  // to validate the token server-side. checkSubscriptionStatus() calls it on every load.
  // `supabase.auth.updateUser({ data })` PUTs here too: merge `data` into user_metadata and
  // return the updated user, like GoTrue does, so the app sees its own write land.
  await page.route(`${base}/auth/v1/user**`, (route) => {
    if (route.request().method() === "PUT") {
      const body = route.request().postDataJSON() as { data?: Record<string, unknown> } | null
      if (body?.data) {
        const u = session.user as { user_metadata: Record<string, unknown> }
        u.user_metadata = { ...u.user_metadata, ...body.data }
      }
    }
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(session.user),
    })
  })
  // Token refresh (grant_type=refresh_token/password/etc). Shouldn't normally fire given
  // the long expiry above, but mocked defensively so an unexpected refresh doesn't hang
  // the test on a real network request.
  await page.route(`${base}/auth/v1/token**`, (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(session),
    }),
  )
}

// ─── PostgREST table mocks ──────────────────────────────────────────────────────

/**
 * Mocks a `supabase.from(table)...` call (list `select()`, `.single()`, and
 * `.maybeSingle()` alike). The only filter it honors is `.eq("id", ...)`. Route stays registered until the page/context
 * is closed; call again with new rows to change what a table returns mid-test.
 */
export async function mockRestTable(
  page: Page,
  table: string,
  rows: unknown[],
  opts: { supabaseUrl?: string } = {},
): Promise<void> {
  const base = opts.supabaseUrl ?? MOCK_SUPABASE_URL
  await page.route(`${base}/rest/v1/${table}**`, (route) => {
    if (route.request().method() === "OPTIONS") {
      return route.fulfill({ status: 204, headers: { "Access-Control-Allow-Origin": "*" } })
    }
    // Honor an `id=eq.…` filter: `.eq("id", x).maybeSingle()` is an error when several rows come
    // back, which made every Discover read silently fall back to its short preview text.
    const wantsObject = route.request().headers()["accept"]?.includes("vnd.pgrst.object") ?? false
    const id = new URL(route.request().url()).searchParams.get("id")
    const result = id?.startsWith("eq.") ? rows.filter((row) => String((row as { id?: unknown }).id) === id.slice(3)) : rows
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "content-range": `0-${Math.max(result.length - 1, 0)}/${result.length}` },
      // `.single()` asks for a bare object rather than an array of one.
      body: JSON.stringify(wantsObject && result.length === 1 ? result[0] : result),
    })
  })
}

// ─── Edge Function mocks ────────────────────────────────────────────────────────

/**
 * `page.route` glob for the translate LLM proxy, whichever provider is active (groq-chat or
 * gemini-chat). Use it when a spec overrides the translate call itself (a delay, echoing the
 * page text back) so the override doesn't silently miss when the default provider changes.
 */
export const CHAT_EDGE_FUNCTIONS_GLOB = "**/functions/v1/{groq,gemini}-chat**"

/**
 * Generic escape hatch for mocking any `supabase/functions/v1/<name>` Edge Function
 * not already covered by `setupMocks` — e.g. `gemini-chat`, `groq-transcribe`,
 * `confirm-checkout-session`. `body` may be a static JSON-serializable value or a function
 * (called per-request, receiving the parsed request body) for dynamic responses.
 */
export async function mockEdgeFunction(
  page: Page,
  functionName: string,
  body: unknown | ((requestBody: unknown) => unknown),
  opts: { status?: number; supabaseUrl?: string } = {},
): Promise<void> {
  const base = opts.supabaseUrl ?? MOCK_SUPABASE_URL
  await page.route(`${base}/functions/v1/${functionName}**`, async (route) => {
    if (route.request().method() === "OPTIONS") {
      return route.fulfill({ status: 204, headers: { "Access-Control-Allow-Origin": "*" } })
    }
    let payload = body
    if (typeof body === "function") {
      let requestBody: unknown = null
      try {
        requestBody = route.request().postDataJSON()
      } catch {
        /* non-JSON body (e.g. groq-transcribe's multipart form) — pass null through */
      }
      payload = (body as (requestBody: unknown) => unknown)(requestBody)
    }
    return route.fulfill({
      status: opts.status ?? 200,
      contentType: "application/json",
      body: JSON.stringify(payload),
    })
  })
}

/**
 * Default fake groq-chat completion. The real Edge Function just proxies Groq's
 * OpenAI-compatible response shape, so this is what `fetchGroqChatViaEdge()` gets
 * back either way. `content` is the LLM's raw text — for the actual translate flow
 * the app parses this as a JSON array of `{c, m, l?, n?}` chunks (see
 * src/lib/translate/chunk-reconcile.ts); the default below is a minimal example of
 * that shape. Override via `setupMocks({ groqChatContent })` for a test that needs
 * specific translated content, or via `mockEdgeFunction(page, "groq-chat", ...)`
 * directly for full control over the response envelope.
 */
function buildGroqChatResponse(content: string) {
  return {
    id: "mock-chatcmpl-1",
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model: "openai/gpt-oss-120b",
    choices: [
      {
        index: 0,
        message: { role: "assistant", content },
        finish_reason: "stop",
      },
    ],
    usage: { prompt_tokens: 10, completion_tokens: 10, total_tokens: 20 },
  }
}

const DEFAULT_GROQ_CHAT_CONTENT = JSON.stringify([
  { c: "Hola", m: "Hello" },
  { c: "mundo", m: "world" },
])

/**
 * Answers every translate call with the words it was sent, one row each, so any text of any length
 * "translates" (call after `setupMocks`). Meanings read "m-<word>".
 */
export async function mockWordByWordTranslator(page: Page): Promise<void> {
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) => {
    const { messages } = route.request().postDataJSON() as { messages: { role: string; content: string }[] }
    const text = messages.find((m) => m.role === "user")!.content.split("TEXT:\n").pop()!
    const rows = (text.match(/[\p{L}\d]+|[^\p{L}\d\s]+/gu) ?? []).map((c) => ({ c, m: `m-${c}` }))
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(buildGroqChatResponse(JSON.stringify(rows))),
    })
  })
}

/** Everything the app writes to `client_errors` from now on (see src/lib/client-errors.ts). */
export function recordedClientErrors(page: Page): Record<string, unknown>[] {
  const errors: Record<string, unknown>[] = []
  page.on("request", (request) => {
    if (request.method() === "POST" && request.url().includes("/rest/v1/client_errors")) {
      errors.push(request.postDataJSON() as Record<string, unknown>)
    }
  })
  return errors
}

/** Default chunk-details response — see supabase/functions/chunk-details/index.ts for the full contract (kind "verb" | "other"). */
const DEFAULT_CHUNK_DETAILS = {
  kind: "other",
  explanation: "Mocked grammar explanation from the e2e test harness.",
}

type Usage = Record<UsageMetric, number>
const ALL_METRICS = Object.keys(METRIC_CONFIG) as UsageMetric[]

/**
 * Default track-usage mock: keeps count across requests and applies the plan's real limits, the
 * way supabase/functions/track-usage does. `startingUsage` sets what's already been used.
 */
function createUsageMeter(tierId: TierId, startingUsage: Partial<Usage> = {}) {
  const limits = getTierLimits(tierId)
  const counters = Object.fromEntries(ALL_METRICS.map((m) => [m, startingUsage[m] ?? 0])) as Usage
  const now = new Date()
  return (requestBody: unknown) => {
    const { increments = {}, checkOnly = false } = (requestBody ?? {}) as {
      increments?: Partial<Usage>
      checkOnly?: boolean
    }
    if (!checkOnly) for (const m of ALL_METRICS) counters[m] += incrementsDeltaForMetric(m, increments)
    const capOf = (m: UsageMetric) => {
      const key = METRIC_CONFIG[m].limitKey
      return key ? limits[key] : null
    }
    const exceeded = ALL_METRICS.filter((m) => {
      const cap = capOf(m)
      if (cap === null) return false
      return (PER_SUBMISSION_LIMIT_METRICS.has(m) ? incrementsDeltaForMetric(m, increments) : counters[m]) > cap
    })
    return {
      allowed: exceeded.length === 0,
      counters,
      limits: Object.fromEntries(ALL_METRICS.map((m) => [m, capOf(m)])),
      exceeded,
      tierId,
      period: {
        start: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString(),
        end: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1)).toISOString(),
      },
    }
  }
}

// ─── Sample Discover catalog ────────────────────────────────────────────────────

/** Matches the `discover_items` list-select shape (see src/lib/discover/discover-map.ts DiscoverListRow). */
export const SAMPLE_DISCOVER_ITEMS = [
  {
    id: "mock-item-1",
    title: "El Principito",
    author: "Antoine de Saint-Exupéry",
    type: "book",
    difficulty: "beginner",
    word_count: 16500,
    language: "Spanish",
    cover_image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    tags: ["Classic", "Fantasy"],
    preview: "Cuando yo tenía seis años vi en un libro sobre la selva virgen...",
    estimated_time: "3 hours",
    created_at: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "mock-item-2",
    title: "Despacito",
    author: "Luis Fonsi",
    type: "song",
    difficulty: "beginner",
    word_count: 420,
    language: "Spanish",
    cover_image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=600&fit=crop",
    tags: ["Pop", "Latin"],
    preview: "Sí, sabes que ya llevo un rato mirándote...",
    estimated_time: "5 min",
    created_at: "2024-01-02T00:00:00.000Z",
  },
]

// ─── Ergonomic entry point ───────────────────────────────────────────────────────

export interface SetupMocksOptions {
  /** Set false to test the signed-out / guest experience instead. Default true. */
  signedIn?: boolean
  user?: Partial<MockUser>
  /** Rows returned for `discover_items` list selects. Default: SAMPLE_DISCOVER_ITEMS. */
  discoverItems?: unknown[]
  /**
   * Row(s) for `user_subscriptions`. Default: [] (no row — checkSubscriptionStatus
   * treats this as the free tier, same as a real just-signed-up account).
   */
  subscription?: Record<string, unknown> | Record<string, unknown>[] | null
  /** Extra PostgREST table mocks beyond the defaults (discover_items, user_subscriptions,
   *  translation_cache, user_epubs, reading_progress): table name -> rows. Also overrides those defaults. */
  restTables?: Record<string, unknown[]>
  /** Overrides the groq-chat/gemini-chat mocks' `choices[0].message.content` (see buildGroqChatResponse doc above). */
  groqChatContent?: string
  /** Overrides the chunk-details mock response body. */
  chunkDetails?: Record<string, unknown>
  /** What the reader has already used, e.g. `{ texts_submitted_today: 5 }`. Default: nothing. */
  startingUsage?: Partial<Record<UsageMetric, number>>
  /** Replaces the track-usage mock (which applies the plan's real limits) with a fixed response body. */
  trackUsage?: Record<string, unknown>
  supabaseUrl?: string
  /**
   * "I'm learning" choice seeded into localStorage before the app loads, so the landing page's
   * first-visit language picker doesn't cover the page. Default: Spanish/English. Pass null to
   * start as a first-time visitor (picker shown). A spec's own addInitScript runs after this one
   * and can still overwrite it.
   */
  languagePrefs?: { learning: string; native: string } | null
  /**
   * Show the one-time "hover/press any phrase" tip on the reading screen (first-read-tip.tsx).
   * Default false: it's marked as already seen so it doesn't cover other specs' targets.
   */
  showFirstReadTip?: boolean
}

/**
 * One-call setup: fakes a signed-in session (unless `signedIn: false`) and wires up
 * the standard backend mocks (auth, discover_items, user_subscriptions, groq-chat /
 * gemini-chat, chunk-details, track-usage). Call this before `page.goto(...)`, in place of
 * hand-rolled route interception. Returns the mock user (or null when signed out).
 *
 * Add more Playwright routes with `page.route(...)` / `mockEdgeFunction(...)`
 * afterwards for anything a specific test needs beyond this default set.
 */
export async function setupMocks(
  page: Page,
  options: SetupMocksOptions = {},
): Promise<{ user: MockUser | null }> {
  const { signedIn = true, supabaseUrl } = options

  const languagePrefs =
    options.languagePrefs === undefined ? { learning: "spanish", native: "english" } : options.languagePrefs
  if (languagePrefs) {
    await page.addInitScript((prefs) => {
      const key = "lector-language-learning-preferences"
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(prefs))
    }, languagePrefs)
  }

  if (!options.showFirstReadTip) {
    await page.addInitScript(() => {
      localStorage.setItem("lexa.firstReadTipSeen.v1", "1")
    })
  }

  let user: MockUser | null = null
  if (signedIn) {
    user = { ...DEFAULT_MOCK_USER, ...options.user }
    // Mirror the seeded browser choice on the account (as for any reader who has already chosen),
    // so the app's account sync has nothing to copy up on load.
    if (languagePrefs && options.user?.user_metadata === undefined) {
      user.user_metadata = { learning_language: languagePrefs.learning, native_language: languagePrefs.native }
    }
    const session = await mockSignedInSession(page, { user, supabaseUrl })
    await mockAuthRoutes(page, session, { supabaseUrl })
  } else {
    // The app gives every signed-out visitor an anonymous session on load (auth-context.tsx), and
    // their plan limits only apply once they have it.
    const session = buildFakeSession({ id: "00000000-0000-4000-8000-0000000000ff", email: "" }, true)
    await mockAuthRoutes(page, session, { supabaseUrl })
    await page.route(`${supabaseUrl ?? MOCK_SUPABASE_URL}/auth/v1/signup**`, (route) =>
      route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(session) }),
    )
  }

  const subscriptionRows =
    options.subscription == null ? [] : Array.isArray(options.subscription) ? options.subscription : [options.subscription]

  await mockRestTable(page, "discover_items", options.discoverItems ?? SAMPLE_DISCOVER_ITEMS, { supabaseUrl })
  await mockRestTable(page, "user_subscriptions", subscriptionRows, { supabaseUrl })
  // Tables every Discover read touches: the shared translation cache (checked, claimed and filled
  // for each page -- see shared-translation-cache.ts) and the reader's EPUB library. Left
  // unmocked, these requests go to the fake Supabase host and fail only after a slow network
  // timeout, which holds page translation up long enough for page-turn clicks to be ignored.
  // Empty by default (cache miss, empty library); override either via `restTables`.
  await mockRestTable(page, "translation_cache", [], { supabaseUrl })
  await mockRestTable(page, "user_epub_translations", [], { supabaseUrl })
  await mockRestTable(page, "user_epubs", [], { supabaseUrl })
  // The home page waits on this to tell a new reader from a returning one, so it has to answer.
  await mockRestTable(page, "reading_progress", [], { supabaseUrl })
  await mockRestTable(page, "client_errors", [], { supabaseUrl })
  await mockRestTable(page, "written_sentences", [], { supabaseUrl })
  await mockRestTable(page, "common_word_reviews", [], { supabaseUrl })
  for (const [table, rows] of Object.entries(options.restTables ?? {})) {
    await mockRestTable(page, table, rows, { supabaseUrl })
  }

  // Translate/Learn go to whichever of these VITE_TRANSLATION_LLM_PROVIDER picks (Gemini by
  // default -- see src/lib/translate/llm-settings.ts). Both proxies return the same
  // OpenAI-compatible shape, so mock both and stay provider-agnostic.
  for (const fn of ["groq-chat", "gemini-chat"]) {
    await mockEdgeFunction(page, fn, () => buildGroqChatResponse(options.groqChatContent ?? DEFAULT_GROQ_CHAT_CONTENT), {
      supabaseUrl,
    })
  }
  await mockEdgeFunction(page, "chunk-details", options.chunkDetails ?? DEFAULT_CHUNK_DETAILS, { supabaseUrl })
  const plan = subscriptionRows[0]
  const hasPaidPlan = plan?.plan_id === "pro" && (plan.status === "active" || plan.status === "trialing")
  await mockEdgeFunction(
    page,
    "track-usage",
    options.trackUsage ?? createUsageMeter(hasPaidPlan ? "pro" : "free", options.startingUsage),
    { supabaseUrl },
  )

  return { user }
}
