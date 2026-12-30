/** The empty library's reef of books: never under the text or the button, at any width. */
import { test, expect } from "@playwright/test"
import { setupMocks } from "../e2e-mocks/supabase-mock"

for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
  test(`empty library at ${width}px: the art stays clear of the text and button`, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 })
    await setupMocks(page, { restTables: { user_epubs: [], reading_progress: [] } })
    await page.goto("/library")
    const box = page.locator(".library-empty")
    await expect(box).toBeVisible({ timeout: 20_000 })
    const img = box.locator(".library-empty__reef img")
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0)
    // Counts painted pixels of the art behind the text and button (its middle is see-through).
    const covered = await img.evaluate((el: HTMLImageElement) => {
      const canvas = Object.assign(document.createElement("canvas"), { width: el.naturalWidth, height: el.naturalHeight })
      const ctx = canvas.getContext("2d")!
      ctx.drawImage(el, 0, 0)
      const art = el.getBoundingClientRect()
      const scale = el.naturalWidth / art.width
      const gil = el.nextElementSibling!.getBoundingClientRect()
      let painted = 0
      for (const part of el.closest(".library-empty")!.querySelectorAll("h3, p, button")) {
        const r = part.getBoundingClientRect()
        if (r.right > gil.left && r.left < gil.right && r.bottom > gil.top) painted += 1000
        const x = Math.max(r.left, art.left), y = Math.max(r.top, art.top)
        const w = Math.min(r.right, art.right) - x, h = Math.min(r.bottom, art.bottom) - y
        if (w < 1 || h < 1) continue
        const { data } = ctx.getImageData((x - art.left) * scale, (y - art.top) * scale, w * scale, h * scale)
        for (let i = 3; i < data.length; i += 4) if (data[i]! > 40) painted++
      }
      return painted
    })
    expect(covered).toBe(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })
}
