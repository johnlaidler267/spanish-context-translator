import { existsSync } from "fs"
import { defineConfig, devices } from "@playwright/test"

/**
 * Playwright config for LexaLens's mocked-backend E2E harness (see
 * tests/e2e-mocks/README.md). Boots the Vite dev server itself with dummy Supabase
 * env vars (same dummies vite.config.js's vitest `test.env` block uses) — nothing
 * hits a real Supabase project or Groq key; tests/e2e-mocks intercepts every
 * backend call instead. Run with `npm run test:e2e`.
 */

const PORT = Number(process.env.PLAYWRIGHT_PORT ?? 4317)

// Only set when this sandbox's pre-fetched Chromium is actually present — leaves
// `executablePath` unset (Playwright's normal browser resolution) on any other
// machine, e.g. a contributor's laptop or a future CI job with its own browser cache.
const SANDBOX_CHROMIUM = "/opt/pw-browsers/chromium"
const chromiumExecutablePath =
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?? (existsSync(SANDBOX_CHROMIUM) ? SANDBOX_CHROMIUM : undefined)

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // Capped rather than Playwright's default (half the cores): several specs assert wall-clock
  // timing of the loading bar (loading-bar-no-stall, no-double-wait-after-slow-fetch,
  // opens-reading-page-immediately), and with 4+ Chrome instances hammering one Vite dev
  // server they blow their bounds from CPU contention alone. 2 workers finishes the suite as
  // fast as 4 did on an 8-core Mac without those spurious failures.
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  timeout: 30_000,
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: "retain-on-failure",
    launchOptions: chromiumExecutablePath ? { executablePath: chromiumExecutablePath } : {},
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Bound to 127.0.0.1 explicitly, matching baseURL: on GitHub's runners Vite's default
    // "localhost" resolves to IPv6 (::1) only, so every page.goto to 127.0.0.1 was refused.
    command: `./scripts/run-with-nvm.sh vite --host 127.0.0.1 --port ${PORT} --strictPort`,
    url: `http://127.0.0.1:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
    env: {
      // Dummy, unreachable-by-design — tests/e2e-mocks intercepts every request
      // the app would otherwise send here. Must stay in sync with
      // tests/e2e-mocks/supabase-mock.ts's MOCK_SUPABASE_URL / MOCK_SUPABASE_ANON_KEY.
      VITE_SUPABASE_URL: "https://example.supabase.co",
      VITE_SUPABASE_ANON_KEY: "test-anon-key",
      // Plan limits are off in dev by default, which would leave every test running as if on an
      // unlimited plan. Keep them on, so tests see what a real guest or free reader sees.
      VITE_ENFORCE_USAGE_IN_DEV: "true",
      VITE_RECORD_CLIENT_ERRORS: "true",
      VITE_STRIPE_PRICE_PRO_MONTHLY: "price_test_monthly",
      VITE_STRIPE_PRICE_PRO_ANNUAL: "price_test_annual",
    },
  },
})
