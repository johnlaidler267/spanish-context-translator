/**
 * Opening a Discover piece: its translations come from the cross-user shared cache, so there's
 * nothing to "analyze" -- it opens straight into the reader with no loading overlay. The overlay
 * only comes up if the open runs long (a slow connection), and then says "Opening…", not
 * "Analyzing your text…".
 */

import { test, expect } from "../e2e-mocks/fixtures"

test.use({ mockOptions: { restTables: { reading_progress: [] } } })

test("a normal open goes straight to the reader, with no loading overlay", async ({ page }) => {
  await page.goto("/discover")
  await page.evaluate(() => {
    const w = window as unknown as { __sawOverlay?: boolean }
    new MutationObserver(() => {
      if (document.querySelector('[role="progressbar"]')) w.__sawOverlay = true
    }).observe(document.body, { childList: true, subtree: true })
  })
  await page.getByText("El Principito").first().click()
  await page.getByRole("button", { name: "Start reading" }).click()
  await expect(page.getByTestId("reading-surface")).toBeVisible({ timeout: 10_000 })
  expect(await page.evaluate(() => (window as unknown as { __sawOverlay?: boolean }).__sawOverlay ?? false)).toBe(false)
})

test("a slow open shows the overlay, worded as opening rather than analyzing", async ({ page }) => {
  await page.route("**/rest/v1/discover_items**id=eq.mock-item-1**", async (route) => {
    await new Promise((r) => setTimeout(r, 2500))
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "content-range": "0-0/1" },
      body: JSON.stringify([{ body_text: "Había una vez..." }]),
    })
  })
  await page.goto("/discover")
  await page.getByText("El Principito").first().click()
  await page.getByRole("button", { name: "Start reading" }).click()
  await expect(page.getByRole("progressbar", { name: "Translation progress" })).toBeVisible({ timeout: 1000 })
  await expect(page.getByText("Opening…")).toBeVisible()
  await expect(page.getByText("Analyzing your text…")).toHaveCount(0)
})
