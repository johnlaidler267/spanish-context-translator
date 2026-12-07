/**
 * Signed-out landing page: a first-time visitor sees the demo up top and something to click
 * near the composer -- Discover picks with short pieces (which open without an account) ahead
 * of books. On a short phone the picks row steps aside for the demo (landing-demo.spec.ts).
 * With no catalog, the built-in sample shows instead of a bare sign-in ask.
 */

import { test, expect } from "@playwright/test"
import { setupMocks, SAMPLE_DISCOVER_ITEMS } from "../e2e-mocks/supabase-mock"

test.setTimeout(45_000)

test("desktop: short pieces come before books, with an explainer line", async ({ page }) => {
  await setupMocks(page, { signedIn: false })
  await page.goto("/")
  await expect(page.getByRole("heading", { name: /^Read real Spanish or French\./ })).toBeVisible({ timeout: 20_000 })
  await expect(page.getByText("Try a short read")).toBeVisible()
  const titles = page.locator(".continue-reading__row .discover-card__title")
  await expect(titles).toHaveText(["Despacito", "El Principito"])
  await expect(page.getByText("Welcome", { exact: true })).toHaveCount(0)
})

test.describe("mobile", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test("shows the demo with a one-tap short read under it, worded for touch", async ({ page }) => {
    await setupMocks(page, { signedIn: false })
    await page.goto("/")
    await expect(page.getByRole("heading", { name: /^Read real Spanish or French\./ })).toBeVisible({ timeout: 20_000 })
    await expect(page.locator(".landing-demo-title").getByText("Slide over any phrase")).toBeVisible()
    await expect(page.locator(".landing-demo-title").getByText("Hover any phrase")).toBeHidden()
    await expect(page.locator(".landing-guest-pick-line")).toContainText("Despacito")
    await expect(page.locator(".continue-reading-mobile__row")).toHaveCount(0)
  })
})

test("no catalog: falls back to the built-in sample, not a sign-in ask", async ({ page }) => {
  await setupMocks(page, { signedIn: false, discoverItems: [] })
  await page.goto("/")
  await expect(page.getByText("Try this sample")).toBeVisible({ timeout: 20_000 })
  await expect(page.getByText("Welcome", { exact: true })).toHaveCount(0)
})

test("slow catalog: the sample doesn't flash in before the picks arrive", async ({ page }) => {
  await setupMocks(page, { signedIn: false })
  await page.route("**/rest/v1/discover_items*", async (route) => {
    await new Promise((r) => setTimeout(r, 2500))
    await route.fallback()
  })
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 20_000 })
  await page.waitForTimeout(800)
  await expect(page.getByText("Try this sample")).toHaveCount(0)
  await expect(page.getByText("Try a short read")).toBeVisible({ timeout: 20_000 })
})

test.describe("phone, slow catalog", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test("no grey skeletons while the picks load, then the short-read button appears", async ({ page }) => {
    await setupMocks(page, { signedIn: false })
    await page.route("**/rest/v1/discover_items*", async (route) => {
      await new Promise((r) => setTimeout(r, 2500))
      await route.fallback()
    })
    await page.goto("/")
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 20_000 })
    await expect(page.locator(".discover-card--skeleton")).toHaveCount(0)
    await expect(page.locator(".landing-guest-pick-line")).toContainText("Despacito", { timeout: 20_000 })
  })
})

test("signed in with nothing read yet: Discover picks, not the built-in sample", async ({ page }) => {
  await setupMocks(page, { signedIn: true })
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 20_000 })
  await expect(page.locator(".continue-reading__row .discover-card__title").first()).toBeVisible({ timeout: 20_000 })
  await expect(page.getByText("Try this sample")).toHaveCount(0)
})

test("English learner with nothing read yet: English picks, never the Spanish sample", async ({ page }) => {
  await setupMocks(page, {
    signedIn: true,
    languagePrefs: { learning: "english", native: "spanish" },
    discoverItems: [
      { ...SAMPLE_DISCOVER_ITEMS[0], id: "en-1", title: "The Little Prince", language: "English" },
    ],
  })
  await page.goto("/")
  // Nothing read yet, so the first-visit demo -- in English, explained in Spanish.
  await expect(page.getByRole("heading", { name: /Lee inglés de verdad/ })).toBeVisible({ timeout: 20_000 })
  await expect(page.locator(".continue-reading__row .discover-card__title")).toHaveText(["The Little Prince"])
  await expect(page.getByText("Try this sample")).toHaveCount(0)
})

// Instagram's in-app browser on an iPhone leaves the page ~750px: the full picks row plus the
// demo didn't fit, and the demo card's last line was cut off by the hero's clipped box.
test.describe("phone in an in-app browser (~750px tall)", () => {
  test.use({ viewport: { width: 390, height: 750 }, isMobile: true, hasTouch: true })

  // How far the demo card runs past the bottom of the hero's visible box (<= 0: fully shown).
  const heroClip = (page: import("@playwright/test").Page) =>
    page.locator(".hero-mark").evaluate((el) => {
      const card = el.querySelector(".landing-demo__card")!.getBoundingClientRect()
      return card.bottom - el.getBoundingClientRect().bottom
    })

  test("the demo card is never clipped, and the short read is one tap below it", async ({ page }) => {
    await setupMocks(page, { signedIn: false })
    await page.goto("/")
    await expect(page.locator(".landing-guest-pick-line")).toBeVisible({ timeout: 20_000 })
    expect(await heroClip(page)).toBeLessThanOrEqual(0)
  })

  test("a catalog that never answers doesn't leave a blank gap or clip the card", async ({ page }) => {
    await setupMocks(page, { signedIn: false })
    await page.route("**/rest/v1/discover_items*", () => {})
    await page.goto("/")
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 20_000 })
    await page.waitForTimeout(1500)
    expect(await heroClip(page)).toBeLessThanOrEqual(0)
  })
})
