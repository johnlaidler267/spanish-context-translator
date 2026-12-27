/**
 * Home, for a reader with a book in progress: Gil peeks over the search bar next to the greeting,
 * and the water line runs from the "Continue reading" label out to the card edges. Checks Gil never
 * covers the greeting (he steps aside for a long name) and stays off phones.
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

test("phone: the water line without Gil", async ({ page }) => {
  await openHome(page, "Juan", 390)
  await expect(page.locator(".water-divider")).toBeVisible()
  await expect(page.locator(".composer-gil")).toBeHidden()
})
