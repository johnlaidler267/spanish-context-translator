/** The small sea-life pieces: each one has to load, reflect what the reader did, and stay off the text. */
import { test, expect, type Page } from "@playwright/test"
import { setupMocks } from "../e2e-mocks/supabase-mock"

/** Every /reef image on the page really painted (a missing file would come back as the app's HTML). */
async function expectReefImagesLoaded(page: Page) {
  await expect
    .poll(() =>
      page.evaluate(() => {
        const imgs = [...document.querySelectorAll<HTMLImageElement>('img[src^="/reef/"]')]
        return imgs.length > 0 && imgs.every((i) => i.complete && i.naturalWidth > 0)
      }),
    )
    .toBe(true)
}

for (const width of [360, 820, 1280]) {
  test(`mini lessons at ${width}px: finished lessons get a filled leaf, clear of the titles`, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 })
    await page.addInitScript(() => localStorage.setItem("lexalens-learn-lessons-done", JSON.stringify(["ser-estar"])))
    await setupMocks(page)
    await page.goto("/learn/lessons")
    const rows = page.locator(".lesson-kelp li")
    await expect(rows.first()).toBeVisible({ timeout: 20_000 })
    await expectReefImagesLoaded(page)
    await expect(rows.nth(0).locator("img")).toHaveAttribute("src", "/reef/leaf-done.webp")
    await expect(rows.nth(1).locator("img")).toHaveAttribute("src", "/reef/leaf.webp")
    const gaps = await rows.evaluateAll((els) =>
      els.map((li) => li.querySelector("a")!.getBoundingClientRect().left - li.querySelector("img")!.getBoundingClientRect().right),
    )
    expect(Math.min(...gaps)).toBeGreaterThanOrEqual(0)
    const left = await rows.locator("img").evaluateAll((els) => Math.min(...els.map((e) => e.getBoundingClientRect().left)))
    expect(left).toBeGreaterThanOrEqual(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })
}

test("Discover with nothing found shows the jellyfish", async ({ page }) => {
  await setupMocks(page)
  await page.goto("/discover")
  await page.getByPlaceholder(/search/i).first().fill("qqqq")
  await expect(page.getByText("Nada por aquí")).toBeVisible()
  await expectReefImagesLoaded(page)
})
