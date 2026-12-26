/**
 * The Discover shelf shows exactly 4 titles per row at every desktop width. It used to
 * auto-fill, so the count drifted between 3 and 5 with the size of the window.
 */
import { test, expect } from "../e2e-mocks/fixtures"
import { SAMPLE_DISCOVER_ITEMS } from "../e2e-mocks/supabase-mock"

test.use({
  mockOptions: {
    discoverItems: Array.from({ length: 10 }, (_, i) => ({
      ...SAMPLE_DISCOVER_ITEMS[0],
      id: `grid-item-${i}`,
      title: `Cuentos de la selva ${i}`,
      cover_image: "/covers/cuentos-de-la-selva.svg",
    })),
  },
})

for (const width of [1024, 1280, 1440, 1920]) {
  test(`shows 4 titles per row at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/discover")

    const cards = page.locator(".discover-grid:not(.discover-grid--featured) .discover-card:not(.discover-card--skeleton)")
    await expect(cards).toHaveCount(10)
    const tops = await cards.evaluateAll((els) => els.map((el) => (el as HTMLElement).offsetTop))
    expect(tops.filter((top) => top === tops[0])).toHaveLength(4)
  })
}
