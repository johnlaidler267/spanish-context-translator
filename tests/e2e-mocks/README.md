# E2E mocking harness

Reusable Playwright setup for browser-level bug repro against this repo, with **no
real Supabase project or Groq key required**. It fakes a signed-in Supabase session
and mocks the backend calls a normal signed-in flow makes (Supabase Auth, the
`discover_items` / `user_subscriptions` / `translation_cache` / `user_epubs` tables, and the `groq-chat` / `gemini-chat` /
`chunk-details` / `track-usage` Edge Functions).

**Prefer this harness for any browser-level repro instead of hand-rolling mocks.**
Spinning up a server and faking auth/network from scratch is the single most
expensive, most repeated setup step across agent sessions on this repo — that cost
is exactly what this exists to remove.

**Prefer a plain component/unit test over this when you can.** If the bug is about
component logic or state — not something you need an actual browser and real
cross-page navigation to see — write a Vitest + React Testing Library test instead
(see the existing `*.test.ts(x)` files next to the code they cover, e.g.
`src/contexts/auth-context.test.ts`). It's cheaper and faster, and this repo already
has that pattern set up (`npm run test`). Reach for Playwright + this harness when
the bug is genuinely about what renders on a real page, navigation between routes,
or something that only shows up in an actual browser.

## Quick start

```ts
// tests/e2e/my-bug.spec.ts
import { test, expect } from "../e2e-mocks/fixtures"

test("describes the bug you're reproducing", async ({ page }) => {
  await page.goto("/") // mocks are already wired up by the time this runs
  await expect(page.getByText("something")).toBeVisible()
})
```

Run it:

```sh
npm run test:e2e
```

That's it for the common case — `test`/`expect` imported from `../e2e-mocks/fixtures`
(not `@playwright/test` directly) apply the default mock set automatically before
each test: a signed-in user, an empty/free `user_subscriptions` row, two sample
`discover_items` rows, a `track-usage` that counts and applies the plan's real limits, empty `translation_cache` / `user_epubs` / `reading_progress` tables, and stub responses for `groq-chat` / `gemini-chat` /
`chunk-details`. With `signedIn: false` the visitor gets the anonymous guest session the real site
gives them. Plan limits are on (`VITE_ENFORCE_USAGE_IN_DEV` in `playwright.config.ts`), so a free
reader hits them here as they would live; `startingUsage` sets what they've already used.
`mockWordByWordTranslator(page)` translates whatever text the page sends. Translation goes to whichever of the two chat proxies
`VITE_TRANSLATION_LLM_PROVIDER` picks (Gemini by default), so both get the same stub; to
override the translate call in a spec, route `CHAT_EDGE_FUNCTIONS_GLOB` (exported from
`supabase-mock.ts`) rather than one endpoint name. `playwright.config.ts` boots the Vite dev server itself with dummy
`VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` — you don't need to create a `.env.local`
or start anything yourself.

## Customizing what's mocked

Override defaults per test file with `test.use(...)`, or per test by calling
`setupMocks` yourself instead of using the fixture:

```ts
import { test, expect } from "../e2e-mocks/fixtures"

// Whole file: a Pro-tier subscriber instead of the default free/no-row user.
test.use({
  mockOptions: {
    subscription: { status: "active", plan_id: "pro", past_due_since: null },
  },
})

test("pro users see the pro badge", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByText("Pro")).toBeVisible()
})
```

```ts
import { test, expect } from "@playwright/test"
import { setupMocks } from "../e2e-mocks/supabase-mock"

test("signed-out / guest experience", async ({ page }) => {
  await setupMocks(page, { signedIn: false })
  await page.goto("/")
  await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible()
})
```

See `SetupMocksOptions` in `supabase-mock.ts` for the full list: `signedIn`, `user`,
`discoverItems`, `subscription`, `restTables` (any other `supabase.from(table)` your
flow needs), `groqChatContent`, `chunkDetails`, `startingUsage`, `trackUsage`.

For a translate/read flow, `groqChatContent` needs to be made of the words on the page (a reply that
matches none of them is rejected and retried), and a JSON array string
matching the LLM's actual chunk contract (`{"c": "...", "m": "...", "l"?: "...",
"n"?: "..."}` — chunk / meaning / literal / note; see
`src/lib/translate/chunk-reconcile.ts`), not the default placeholder.

For anything not covered by `SetupMocksOptions` — a different Edge Function, a
different table, a non-default HTTP status — call `mockEdgeFunction` / `mockRestTable`
/ `page.route(...)` directly after `setupMocks` (or instead of it).

## How the fake sign-in works

`supabase-js` restores a session from `localStorage` on page load without a network
call, under a key derived from the Supabase URL (`sb-<hostname-first-label>-auth-token`).
`mockSignedInSession` seeds that key via `page.addInitScript` before any app code
runs, so `useAuth()` resolves as signed-in immediately. `mockAuthRoutes` additionally
intercepts `/auth/v1/user` (which, unlike `getSession()`, always makes a real network
call to validate the token — `checkSubscriptionStatus()` calls it on every load) and
`/auth/v1/token` (refresh), so nothing here depends on reaching a real Supabase
project.

## Files

- `supabase-mock.ts` — the actual mocks: `setupMocks`, plus the individual pieces
  (`mockSignedInSession`, `mockAuthRoutes`, `mockRestTable`, `mockEdgeFunction`) for
  building something more custom.
- `fixtures.ts` — the `test`/`expect` you import in a spec file; wraps `setupMocks`
  as an auto-applied Playwright fixture.
- `../e2e/main-journeys.spec.ts` — open a story, paste a text, hit each plan limit, as guest / free /
  Pro on phone, laptop and large desktop. A new thing readers come to do belongs here; a one-off
  layout detail doesn't.
- `../e2e/discover-smoke.spec.ts` — the one proof-of-life test. Keep this suite
  small; it exists to prove the harness works, not to be a growing E2E suite. Add
  a spec here only for the specific bug/flow you're actually reproducing, and
  prefer deleting a scratch spec once you're done unless the user asked you to keep it.

## Config notes

- `playwright.config.ts` (repo root) starts `vite` itself as the `webServer`, with
  `VITE_SUPABASE_URL=https://example.supabase.co` / `VITE_SUPABASE_ANON_KEY=test-anon-key`
  — the same dummies `vite.config.js`'s `test.env` block gives Vitest. Keep these in
  sync with `MOCK_SUPABASE_URL`/`MOCK_SUPABASE_ANON_KEY` at the top of
  `supabase-mock.ts` if you ever change either.
- Chromium: this sandbox has a pre-fetched browser at `/opt/pw-browsers/chromium`
  (`PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`). The config points `executablePath`
  at it only when that path exists on disk, so this also works unmodified on a
  machine with a normal `npx playwright install` browser cache.
- `npm run test:e2e` is separate from `npm run test` (Vitest) on purpose — it's not
  part of the routine lint/typecheck/test/build loop in the top-level CLAUDE.md,
  since it's slower and only needed for an actual browser repro. Run it explicitly
  when that's what you're doing.

## UI cleanliness checks

`layout-checks.ts` has `findLayoutProblems(page)`: it flags sideways page overflow, text running
off-screen, text cut off by an `overflow: hidden` box (ellipsis/line-clamp/scrollers are allowed),
and overlapping text/controls. `../e2e/ui-cleanliness.spec.ts` runs it over the key screens and
tricky scenarios (long titles/words, empty and error states, free/Pro) at phone and desktop sizes,
plus the landing page's Instagram-browser fit (390x640–800, 42px simulated bottom safe area).
`../e2e/layout-checks-self-test.spec.ts` proves the checker catches each kind of breakage.

When adding a screen, add an entry to `SCREENS` in the spec. If a flagged overlap is on purpose
(e.g. a popup over text), pass its selector in `check.ignore` rather than loosening the checker.

`npm run ui:sheet` puts a screenshot of every screen on one image
(`test-results/ui-contact-sheet.png`) for a by-eye review of whether it all looks intentional.
