/**
 * Landing page Continue Reading: the last book read is one wide card with the sentence the reader
 * stopped on and the time left; the rest sit smaller beside it (desktop) or under it (phone).
 * A lone book must not stretch across the whole row, and the old BOOK / % READ badges are gone.
 *
 * Uses tests/e2e-mocks (see its README) instead of a real Supabase project/Groq key.
 */

import { test, expect } from "@playwright/test"
import { setupMocks, DEFAULT_MOCK_USER } from "../e2e-mocks/supabase-mock"
import { READING_PROGRESS_STORAGE_KEY } from "../../src/lib/storage/reading-progress-storage"

const DISCOVER_ITEMS = [1, 2, 3, 4].map((n) => ({
  id: `mock-continue-${n}`,
  title: `Libro de Prueba ${n}`,
  author: "Autor de Prueba",
  type: "book",
  difficulty: "beginner",
  word_count: 5000,
  language: "Spanish",
  cover_image: `https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop&sig=${n}`,
  tags: ["Test"],
  preview: "Texto de muestra para la prueba.",
  estimated_time: "1 hour",
  created_at: `2024-01-0${n}T00:00:00.000Z`,
}))

/** Seeds `count` recently-viewed entries (newest first by `updatedAt`) for the signed-in mock
 *  user, matching that many of DISCOVER_ITEMS -- this is what makes useLandingContinueReading
 *  render exactly `count` cards (see buildContinueReadingItems). */
async function seedContinueReadingProgress(page: import("@playwright/test").Page, count: number) {
  await page.addInitScript(
    ({ key, userId, items, line }) => {
      const now = Date.now()
      const scoped: Record<string, unknown> = {}
      items.forEach((id: string, i: number) => {
        scoped[id] = { pageIndex: 1, totalPages: 4, updatedAt: now - i * 1000, resumeLine: line }
      })
      const all = { [userId]: scoped }
      window.localStorage.setItem(key, JSON.stringify(all))
    },
    {
      key: READING_PROGRESS_STORAGE_KEY,
      userId: DEFAULT_MOCK_USER.id,
      line: LINE,
      items: DISCOVER_ITEMS.slice(0, count).map((item) => item.id),
    },
  )
}

const LINE = "La puerta del baño hizo su ruido de pato triste."

for (const count of [1, 2, 3, 4]) {
  test(`${count} book(s): one wide card, the rest smaller beside it`, async ({ page }) => {
    await setupMocks(page, { discoverItems: DISCOVER_ITEMS, restTables: { reading_progress: [] } })
    await seedContinueReadingProgress(page, count)
    await page.goto("/")

    const lead = page.locator(".resume-card--lead")
    await expect(lead).toContainText("Libro de Prueba 1", { timeout: 20_000 })
    await expect(lead).toContainText(LINE)
    // 5000 words, on page 2 of 4: three quarters left at 200 words a minute.
    await expect(lead).toContainText("19 min left")
    const others = page.locator(".resume-cards__others .resume-card")
    await expect(others).toHaveCount(count - 1)
    await expect(page.locator(".resume-cards .discover-card__type, .resume-cards .discover-card__progress")).toHaveCount(0)

    const leadBox = (await lead.boundingBox())!
    expect(leadBox.width).toBeLessThan(560)
    for (let i = 0; i < count - 1; i++) {
      const box = (await others.nth(i).boundingBox())!
      expect(box.width).toBeLessThan(leadBox.width)
      expect(box.x).toBeGreaterThanOrEqual(leadBox.x + leadBox.width)
    }
  })
}

test("phone: the wide card with one more book under it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 750 })
  await setupMocks(page, { discoverItems: DISCOVER_ITEMS, restTables: { reading_progress: [] } })
  await seedContinueReadingProgress(page, 4)
  await page.goto("/")
  await expect(page.locator(".resume-card")).toHaveCount(2, { timeout: 20_000 })
  await expect(page.locator(".resume-card--lead")).toContainText(LINE)
})
