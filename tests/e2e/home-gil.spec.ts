/**
 * Home, for a reader with a book in progress: Gil peeks over the search bar next to the
 * greeting. Checks he never covers the greeting (he steps aside for a long name), stays off
 * phones, and watches the cursor.
 */
import { test, expect, type Page } from "@playwright/test"
import { setupMocks, DEFAULT_MOCK_USER } from "../e2e-mocks/supabase-mock"
import { READING_PROGRESS_STORAGE_KEY } from "../../src/lib/storage/reading-progress-storage"

async function openHome(page: Page, name: string, width: number) {
  await page.setViewportSize({ width, height: 800 })
  await page.addInitScript(
    ({ key, userId }) => {
      const progress = { "mock-item-1": { pageIndex: 1, totalPages: 4, updatedAt: Date.now() } }
      window.localStorage.setItem(key, JSON.stringify({ [userId]: progress }))
    },
    { key: READING_PROGRESS_STORAGE_KEY, userId: DEFAULT_MOCK_USER.id },
  )
  await setupMocks(page, {
    user: { ...DEFAULT_MOCK_USER, user_metadata: { display_name: name } },
    restTables: { reading_progress: [] },
  })
  await page.goto("/")
  await expect(page.locator(".resume-card--lead")).toBeVisible({ timeout: 20_000 })
}

for (const [name, shown] of [["Juan", true], ["Mariana", true], ["Marianna", false], ["Maximiliano", false]] as const) {
  test(`Gil beside the greeting for "${name}": ${shown ? "shown, clear of it" : "steps aside"}`, async ({ page }) => {
    await openHome(page, name, 1280)
    await expect(page.locator(".wordmark")).toContainText(name)
    const gil = page.locator(".composer-gil")
    if (!shown) return expect(gil).toHaveCount(0)
    await expect(gil).toBeVisible()
    const textRight = await page.locator(".wordmark-ink").evaluate((el) => el.getBoundingClientRect().right)
    expect((await gil.boundingBox())!.x).toBeGreaterThan(textRight)
  })
}

test("phone: no Gil on the search bar", async ({ page }) => {
  await openHome(page, "Juan", 390)
  await expect(page.locator(".composer-gil")).toBeHidden()
})

test("Gil's eye follows the cursor, and rests when it leaves", async ({ page }) => {
  await openHome(page, "Juan", 1280)
  const gil = (await page.locator(".composer-gil").boundingBox())!
  const shift = () =>
    page.locator(".composer-gil__pupil").evaluate((el) => {
      const m = new DOMMatrix(getComputedStyle(el).transform)
      return { x: m.e, y: m.f }
    })
  const midY = gil.y + gil.height / 2
  await page.mouse.move(gil.x - 300, midY)
  await expect.poll(async () => (await shift()).x).toBeLessThan(-2)
  await page.mouse.move(gil.x + 250, midY)
  await expect.poll(async () => (await shift()).x).toBeGreaterThan(6)
  await page.mouse.move(gil.x + 35, midY + 300)
  await expect.poll(async () => (await shift()).y).toBeGreaterThan(1)
  await page.evaluate(() => document.documentElement.dispatchEvent(new PointerEvent("pointerleave")))
  await expect.poll(async () => Math.abs((await shift()).x)).toBeLessThan(0.1)
})
