/**
 * Refreshing the Words page must not sit on "Loading your words…" when this device has already
 * shown the list once. The real list still loads behind it and replaces the saved copy.
 */

import { test, expect } from "../e2e-mocks/fixtures"
import type { Page } from "@playwright/test"

const DELAY_MS = 4000
const DAY = 86_400_000

const row = (id: string, word: string) => ({
  id,
  user_id: "00000000-0000-4000-8000-000000000001",
  language: "spanish",
  word,
  meaning: `${word} meaning`,
  literal: null,
  sentence: null,
  source_title: "El Principito",
  created_at: new Date(Date.now() - 10 * DAY).toISOString(),
  review_stage: 5,
  due_at: new Date(Date.now() + 20 * DAY).toISOString(),
  last_reviewed_at: new Date(Date.now() - DAY).toISOString(),
  review_count: 6,
  lapse_count: 0,
})

/** A saved_words table whose reads can be slowed down; each read answers with the rows at its start. */
async function mockTable(page: Page, rows: ReturnType<typeof row>[]) {
  const table = { rows, delayMs: 0, reads: 0 }
  await page.route("**/rest/v1/saved_words**", async (route) => {
    const req = route.request()
    if (req.method() === "DELETE") {
      const id = new URL(req.url()).searchParams.get("id")?.replace(/^eq\./, "")
      table.rows = table.rows.filter((r) => r.id !== id)
      return route.fulfill({ status: 204 })
    }
    const body = JSON.stringify(table.rows)
    table.reads++
    await new Promise((r) => setTimeout(r, table.delayMs))
    await route.fulfill({ status: 200, contentType: "application/json", body }).catch(() => undefined)
  })
  return table
}

const word = (page: Page, text: string) => page.getByRole("button", { name: new RegExp(`^${text}`) })

test("a refresh shows the words and their progress at once, then picks up changes", async ({ page }) => {
  const table = await mockTable(page, [row("1", "zorro"), row("2", "bosque")])
  await page.goto("/words")
  await expect(word(page, "zorro")).toBeVisible({ timeout: 20_000 })
  await expect(page.getByTestId("words-progress")).toContainText("2of 2 words learned")

  // Meanwhile a word was added on another device, and the server has gone slow.
  table.rows = [row("3", "orilla"), ...table.rows]
  table.delayMs = DELAY_MS
  await page.reload()
  await expect(word(page, "zorro")).toBeVisible({ timeout: DELAY_MS - 1500 })
  await expect(page.getByTestId("words-progress")).toContainText("2of 2 words learned")
  await expect(word(page, "orilla")).toHaveCount(0)
  await expect(word(page, "orilla")).toBeVisible({ timeout: DELAY_MS + 5000 })
})

test("a word removed while the list is still refreshing does not come back", async ({ page }) => {
  const table = await mockTable(page, [row("1", "zorro"), row("2", "bosque")])
  await page.goto("/words")
  await expect(word(page, "zorro")).toBeVisible({ timeout: 20_000 })

  // Slower than the 5s undo window, so the delete goes out while the refresh is still running.
  table.delayMs = 8000
  await page.reload()
  await word(page, "zorro").click()
  await page.getByRole("button", { name: "Remove" }).click()
  await expect.poll(() => table.rows.length, { timeout: 10_000 }).toBe(1)
  table.delayMs = 0
  const readsBefore = table.reads
  await expect.poll(() => table.reads, { timeout: 10_000 }).toBeGreaterThan(readsBefore)
  await expect(word(page, "bosque")).toBeVisible()
  await expect(word(page, "zorro")).toHaveCount(0)
})

test("signing out forgets the words kept on the device", async ({ page }) => {
  await mockTable(page, [row("1", "zorro")])
  await page.goto("/words")
  await expect(word(page, "zorro")).toBeVisible({ timeout: 20_000 })
  const kept = () =>
    page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("lexa.saved-words.")).length)
  await expect.poll(kept).toBeGreaterThan(0)
  await page.route("**/auth/v1/logout**", (route) => route.fulfill({ status: 204 }))
  await page.goto("/settings?tab=account")
  await page.getByRole("button", { name: /sign out|log out/i }).first().click()
  await expect.poll(kept).toBe(0)
})
