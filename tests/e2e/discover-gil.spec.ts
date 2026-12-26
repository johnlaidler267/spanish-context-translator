/**
 * Gil sits on the featured card's top edge, overlapping both the header and the card, so
 * check he never lands on top of any words at the widths where the layout changes.
 */
import { test, expect } from "../e2e-mocks/fixtures"

for (const width of [320, 390, 768, 1280]) {
  test(`Gil doesn't cover any text on Discover at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto("/discover")
    await expect(page.locator(".discover-gil")).toBeVisible()
    // Dev builds show curators' upload button, which visitors never see.
    await page.locator(".discover-masthead .discover-trigger").evaluateAll((els) => els.forEach((el) => el.remove()))

    const covered = () =>
      page.evaluate(() => {
        const gil = document.querySelector(".discover-gil")!.getBoundingClientRect()
        const walker = document.createTreeWalker(document.querySelector("main")!, NodeFilter.SHOW_TEXT)
        const hits: string[] = []
        while (walker.nextNode()) {
          const range = document.createRange()
          range.selectNodeContents(walker.currentNode)
          for (const r of range.getClientRects()) {
            if (r.width && r.left < gil.right && r.right > gil.left && r.top < gil.bottom && r.bottom > gil.top) {
              hits.push(walker.currentNode.textContent ?? "")
            }
          }
        }
        return hits
      })
    await expect.poll(covered).toEqual([])
  })
}
