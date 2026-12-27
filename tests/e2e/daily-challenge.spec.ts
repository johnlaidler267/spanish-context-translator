/**
 * Home's daily challenge: a small calendar button in the top bar opens it, three taps finish it,
 * and the button remembers for the rest of the day. First-time visitors don't get the button.
 */
import { test, expect, type Page } from "@playwright/test"
import { setupMocks, DEFAULT_MOCK_USER } from "../e2e-mocks/supabase-mock"
import { READING_PROGRESS_STORAGE_KEY } from "../../src/lib/storage/reading-progress-storage"
import { challengeFor } from "../../src/lib/learn/daily-challenge"

const NOW = new Date("2026-12-27T15:00:00")
const challenge = challengeFor(NOW)

async function openHome(page: Page, viewport: { width: number; height: number }) {
  await page.setViewportSize(viewport)
  await page.clock.setFixedTime(NOW)
  await page.addInitScript(
    ({ key, userId }) => {
      const progress = { "mock-item-1": { pageIndex: 1, totalPages: 4, updatedAt: Date.now() } }
      window.localStorage.setItem(key, JSON.stringify({ [userId]: progress }))
    },
    { key: READING_PROGRESS_STORAGE_KEY, userId: DEFAULT_MOCK_USER.id },
  )
  await setupMocks(page, { restTables: { reading_progress: [], daily_challenge_events: [] } })
  await page.goto("/")
  await expect(page.locator(".resume-card--lead")).toBeVisible({ timeout: 20_000 })
}

// 320x568 is the tight one: the plan pill shares the top bar's row there.
for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
  test(`three taps finish today's challenge at ${viewport.width}px`, async ({ page }) => {
    const recorded: Record<string, unknown>[] = []
    page.on("request", (request) => {
      if (request.method() === "POST" && request.url().includes("/daily_challenge_events")) recorded.push(request.postDataJSON())
    })
    await openHome(page, viewport)
    await page.getByRole("button", { name: "Today's challenge", exact: true }).click()
    const dialog = page.getByRole("dialog")
    for (const { options } of [challenge.word, challenge.verb, challenge.reading]) {
      await dialog.getByRole("button", { name: options.find((o) => o.right)!.text, exact: true }).click()
      await dialog.getByRole("button", { name: /^(Next|Finish)$/ }).click()
    }
    await expect(dialog).toContainText("All three right")
    await expect(dialog.getByTestId("daily-date")).toBeInViewport({ ratio: 1 })
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
    await dialog.getByRole("button", { name: "Close" }).click()

    expect(recorded).toEqual([
      expect.objectContaining({ event: "opened", day: "2026-12-27", right_count: null }),
      expect.objectContaining({ event: "finished", day: "2026-12-27", right_count: 3 }),
    ])

    await page.reload()
    await page.getByRole("button", { name: "Today's challenge, done" }).click()
    await expect(page.getByRole("dialog")).toContainText("All three right")
  })
}

test("first visit: no challenge button", async ({ page }) => {
  await setupMocks(page, { signedIn: false })
  await page.goto("/")
  await expect(page.getByRole("button", { name: "Toggle theme" })).toBeVisible({ timeout: 20_000 })
  await expect(page.locator(".landing-eyebrow")).toBeVisible()
  await expect(page.getByRole("button", { name: /Today's challenge/ })).toHaveCount(0)
})
