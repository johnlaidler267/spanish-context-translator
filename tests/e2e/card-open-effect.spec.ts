/**
 * Opening a read from the landing page: the tapped card grows into the reading page
 * (card-open-effect.tsx). It must start at the card, never leave its sheet over the page (reading
 * or landing), and never run for a tap that only leads to a sign-in prompt.
 */

import { test, expect, type Page } from "@playwright/test"
import { setupMocks, SAMPLE_DISCOVER_ITEMS } from "../e2e-mocks/supabase-mock"

test.setTimeout(60_000)

const OPEN_STORY = {
  ...SAMPLE_DISCOVER_ITEMS[0],
  id: "mock-open-story",
  title: "El gato de la señora Rosa",
  type: "book",
  body_text: "La señora Rosa vive en una casa pequeña y azul, al final de la calle. Tiene un gato gris.",
  open_to_guests: true,
}

/** Records the sheet's box on every frame, and any frame with neither page on screen. */
async function watchSheet(page: Page) {
  await page.evaluate(() => {
    const w = window as unknown as { __sheet: { boxes: number[][]; blankFrames: number } }
    w.__sheet = { boxes: [], blankFrames: 0 }
    const tick = () => {
      const el = document.querySelector('[data-testid="card-open-effect"]')
      if (el) {
        const r = el.getBoundingClientRect()
        w.__sheet.boxes.push([r.left, r.top, r.width, r.height].map(Math.round))
      }
      if (!document.querySelector(".landing-page, [data-testid='reading-surface']")) w.__sheet.blankFrames++
      requestAnimationFrame(tick)
    }
    tick()
  })
}
const sheetBoxes = (page: Page) =>
  page.evaluate(() => (window as unknown as { __sheet: { boxes: number[][] } }).__sheet.boxes)

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 750 }, isMobile: true, hasTouch: true })

  test("the short-read button grows into the reading page, then gets out of the way", async ({ page }) => {
    await setupMocks(page, { signedIn: false, discoverItems: [OPEN_STORY] })
    await page.goto("/")
    const button = page.locator(".landing-guest-pick-line")
    await expect(button).toBeVisible({ timeout: 20_000 })
    await page.waitForTimeout(500)
    const card = (await button.boundingBox())!
    await watchSheet(page)
    await button.tap()
    await expect(page.getByTestId("reading-surface")).toBeVisible({ timeout: 15_000 })
    await expect(page.getByTestId("card-open-effect")).toHaveCount(0)

    const boxes = await sheetBoxes(page)
    // First frame: still near the card, not already the whole screen.
    expect(boxes[0][3]).toBeLessThan(500)
    expect(boxes[0][1]).toBeLessThanOrEqual(card.y + 5)
    expect(boxes.at(-1)).toEqual([0, 0, 390, 750])
    // The reader is in place the moment the landing page goes: the sheet never clears onto nothing.
    expect(await page.evaluate(() => (window as unknown as { __sheet: { blankFrames: number } }).__sheet.blankFrames)).toBe(0)
  })

  test("reduced motion: only fades, never moves", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await setupMocks(page, { signedIn: false, discoverItems: [OPEN_STORY] })
    await page.goto("/")
    const button = page.locator(".landing-guest-pick-line")
    await expect(button).toBeVisible({ timeout: 20_000 })
    await watchSheet(page)
    await button.tap()
    await expect(page.getByTestId("reading-surface")).toBeVisible({ timeout: 15_000 })
    await expect(page.getByTestId("card-open-effect")).toHaveCount(0)
    const boxes = await sheetBoxes(page)
    expect(new Set(boxes.map(String))).toEqual(new Set(["0,0,390,750"]))
  })
})

test("desktop: fills the page beside the sidebar, not over it", async ({ page }) => {
  await setupMocks(page, { signedIn: false, discoverItems: [OPEN_STORY] })
  await page.goto("/")
  const card = page.locator(".continue-reading__row .discover-card").first()
  await expect(card).toBeVisible({ timeout: 20_000 })
  // Coming straight from the sidebar, which is open under the mouse and still closing at the click.
  await page.mouse.move(20, 300)
  await expect.poll(async () => (await page.locator("main").boundingBox())!.x).toBe(256)
  await watchSheet(page)
  await card.click()
  await expect(page.getByTestId("reading-surface")).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId("card-open-effect")).toHaveCount(0)
  await expect.poll(async () => (await page.locator("main").boundingBox())!.x).toBe(72)
  const reader = (await page.locator("main").boundingBox())!
  expect((await sheetBoxes(page)).at(-1)).toEqual([reader.x, reader.y, reader.width, reader.height].map(Math.round))
})

test("a book that needs an account goes straight to the sign-in prompt", async ({ page }) => {
  const locked = { ...OPEN_STORY, id: "mock-locked", open_to_guests: false }
  await setupMocks(page, { signedIn: false, discoverItems: [locked] })
  await page.goto("/")
  const card = page.locator(".continue-reading__row .discover-card").first()
  await expect(card).toBeVisible({ timeout: 20_000 })
  await watchSheet(page)
  await card.click()
  await expect(page.getByRole("dialog")).toBeVisible()
  expect(await sheetBoxes(page)).toEqual([])
})

test("too long for the free plan: back to the landing page, with the reason shown", async ({ page }) => {
  const long = { ...OPEN_STORY, id: "mock-long", type: "article", body_text: "La casa es azul. ".repeat(2000) }
  await setupMocks(page, { signedIn: true, discoverItems: [long] })
  await page.goto("/")
  const card = page.locator(".continue-reading__row .discover-card").first()
  await expect(card).toBeVisible({ timeout: 20_000 })
  await card.click()
  await expect(page.getByText(/over the free plan limit/)).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId("card-open-effect")).toHaveCount(0)
  await expect(page.locator(".landing-page")).toBeVisible()
})
