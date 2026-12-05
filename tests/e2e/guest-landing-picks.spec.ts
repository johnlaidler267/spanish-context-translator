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

  test("shows the demo with the picks row under it, worded for touch", async ({ page }) => {
    await setupMocks(page, { signedIn: false })
    await page.goto("/")
    await expect(page.getByRole("heading", { name: /^Read real Spanish or French\./ })).toBeVisible({ timeout: 20_000 })
    await expect(page.locator(".landing-demo-title").getByText("Tap any phrase")).toBeVisible()
    await expect(page.locator(".landing-demo-title").getByText("Hover any phrase")).toBeHidden()
    await expect(page.locator(".continue-reading-mobile__row").getByText("Despacito").first()).toBeVisible()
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

  test("no grey skeletons while the picks load, and nothing moves when they arrive", async ({ page }) => {
    await setupMocks(page, { signedIn: false })
    await page.route("**/rest/v1/discover_items*", async (route) => {
      await new Promise((r) => setTimeout(r, 2500))
      await route.fallback()
    })
    await page.goto("/")
    const pending = page.locator(".landing-guest-picks--pending")
    await expect(pending).toBeAttached({ timeout: 20_000 })
    await expect(pending).toBeHidden() // reserved, but not drawn
    await expect(page.locator(".discover-card--skeleton")).toHaveCount(0)
    // Let the hero's entrance animations settle first (the infinite showcase pulse never
    // finishes, so skip it): measured mid-entrance, the placeholder sat up to ~3px lower.
    await page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((a) => a.effect?.getTiming().iterations !== Infinity)
          .map((a) => a.finished),
      ),
    )
    const reserved = await pending.evaluate((el) => el.getBoundingClientRect().toJSON())

    const row = page.locator(".landing-guest-picks-mobile:not(.landing-guest-picks--pending)")
    await expect(row.getByText("Despacito").first()).toBeVisible({ timeout: 20_000 })
    // Measure after the fade-in, whose 4px rise would otherwise skew the position.
    await row.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
    const loaded = await row.evaluate((el) => el.getBoundingClientRect().toJSON())
    // Within a couple of sub-pixel px (the placeholder used to be 28px short of the real row).
    expect(Math.abs(loaded.top - reserved.top)).toBeLessThanOrEqual(2)
    expect(Math.abs(loaded.height - reserved.height)).toBeLessThanOrEqual(2)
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

  const heroClip = (page: import("@playwright/test").Page) =>
    page.locator(".hero-mark").evaluate((el) => el.scrollHeight - el.clientHeight)

  test("the demo card is never clipped: the picks row collapses to its one-line link", async ({ page }) => {
    await setupMocks(page, { signedIn: false })
    await page.goto("/")
    await expect(page.locator(".landing-guest-pick-line")).toBeVisible({ timeout: 20_000 })
    await expect(page.locator(".landing-guest-picks-mobile")).toBeHidden()
    expect(await heroClip(page)).toBeLessThanOrEqual(1)
  })

  test("a catalog that never answers doesn't leave a blank gap or clip the card", async ({ page }) => {
    await setupMocks(page, { signedIn: false })
    await page.route("**/rest/v1/discover_items*", () => {})
    await page.goto("/")
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 20_000 })
    await expect(page.locator(".landing-guest-picks--pending")).toHaveCount(0, { timeout: 10_000 })
    expect(await heroClip(page)).toBeLessThanOrEqual(1)
  })
})
