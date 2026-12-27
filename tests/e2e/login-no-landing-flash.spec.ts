/**
 * Coming back from a sign-in on a device that has never shown this account's home page: the
 * signed-out landing page (the demo) must not appear while the reader's books are still loading.
 */

import { test, expect, type Page } from "@playwright/test"
import { setupMocks, DEFAULT_MOCK_USER } from "../e2e-mocks/supabase-mock"

const BOOK = {
  id: "mock-login-1",
  title: "Libro de Prueba",
  author: "Autor de Prueba",
  type: "book",
  difficulty: "beginner",
  word_count: 5000,
  language: "Spanish",
  cover_image: "",
  tags: ["Test"],
  preview: "Texto de muestra.",
  estimated_time: "1 hour",
  created_at: "2024-01-01T00:00:00.000Z",
}

/** Where Google / the email link sends the browser back to. */
const SIGN_IN_RETURN_URL =
  "/#access_token=mock-access-token&refresh_token=mock-refresh-token&expires_in=3600&token_type=bearer&type=magiclink"

async function setup(page: Page, progressDelayMs: number, progress: unknown[]) {
  await setupMocks(page, { signedIn: false, discoverItems: [BOOK] })
  const now = new Date().toISOString()
  await page.route("**/auth/v1/user**", (route) =>
    route.fulfill({
      json: {
        id: DEFAULT_MOCK_USER.id,
        email: DEFAULT_MOCK_USER.email,
        aud: "authenticated",
        role: "authenticated",
        app_metadata: {},
        user_metadata: {},
        created_at: now,
        is_anonymous: false,
      },
    }),
  )
  await page.route("**/rest/v1/reading_progress**", async (route) => {
    await new Promise((r) => setTimeout(r, progressDelayMs))
    await route.fulfill({ json: progress }).catch(() => undefined)
  })
  // Records everything the home page shows, in order, so a split-second flash can't be missed.
  await page.addInitScript(() => {
    const seen: string[] = []
    ;(window as unknown as { __seen: string[] }).__seen = seen
    const look = () => {
      const now = document.querySelector(".landing-demo-title")
        ? "demo"
        : document.querySelector(".resume-card--lead:not(.discover-card--skeleton)")
          ? "books"
          : document.querySelector(".hero-greeting-gradient")
            ? "greeting"
            : document.querySelector(".boot-screen")
              ? "loading"
              : ""
      if (now && seen[seen.length - 1] !== now) seen.push(now)
    }
    new MutationObserver(look).observe(document, { childList: true, subtree: true, attributes: true })
  })
}

const seen = (page: Page) => page.evaluate(() => (window as unknown as { __seen: string[] }).__seen)

const PROGRESS = [
  {
    content_id: BOOK.id,
    page_index: 1,
    total_pages: 4,
    sentence_index: 3,
    updated_at: "2026-01-01T00:00:00.000Z",
  },
]

test("signing in goes from loading straight to the reader's books", async ({ page }) => {
  await setup(page, 1200, PROGRESS)
  await page.goto(SIGN_IN_RETURN_URL)
  await expect(page.locator(".resume-card--lead")).toContainText(BOOK.title, { timeout: 20_000 })
  expect(await seen(page)).toEqual(["loading", "books"])
})

test("when the reader's books are very slow, the wait shows their greeting, not the demo", async ({ page }) => {
  await setup(page, 6000, PROGRESS)
  await page.goto(SIGN_IN_RETURN_URL)
  await expect(page.locator(".resume-card--lead")).toContainText(BOOK.title, { timeout: 20_000 })
  expect(await seen(page)).toEqual(["loading", "greeting", "books"])
})

test("a brand-new account still lands on the demo", async ({ page }) => {
  await setup(page, 600, [])
  await page.goto(SIGN_IN_RETURN_URL)
  await expect(page.locator(".landing-demo-title")).toBeVisible({ timeout: 20_000 })
  expect(await seen(page)).toEqual(["loading", "demo"])
})
