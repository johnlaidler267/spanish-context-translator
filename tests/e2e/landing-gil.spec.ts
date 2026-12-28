/**
 * First-visit landing page: Gil peers over the demo card through a magnifying glass. Checks he
 * stands on the card, stays clear of the text and buttons around him at every size and in every
 * wording, and that his eye wanders (but holds still for people who prefer less motion).
 */
import { test, expect, type Page } from "@playwright/test"
import { setupMocks } from "../e2e-mocks/supabase-mock"

async function openLanding(page: Page, languagePrefs = { learning: "spanish", native: "english" }) {
  await page.setViewportSize({ width: 390, height: 750 })
  await setupMocks(page, { signedIn: false, languagePrefs })
  await page.goto("/")
  await expect(page.locator(".landing-demo__card")).toBeVisible({ timeout: 20_000 })
}

/** Everything wrong with where he is. His bowl is round, so it's measured as a circle: center
 *  (104, 50), radius 63 in the drawing, whose box starts at (14, -16) and is 154 wide. */
const problems = (page: Page) =>
  page.evaluate(() => {
    const out: string[] = []
    const gil = document.querySelector(".demo-gil")!.getBoundingClientRect()
    const card = document.querySelector(".landing-demo__card")!.getBoundingClientRect()
    if (!gil.width) return ["not shown"]
    if (Math.abs(gil.bottom - card.top - (gil.height * 12) / 128) > 2.5) out.push("not on the card's edge")
    if (gil.left < card.left || gil.right > card.right) out.push("off the side of the card")
    const scale = gil.width / 154
    const bowl = { x: gil.left + 90 * scale, y: gil.top + 66 * scale, r: 63 * scale }
    const check = (name: string, rects: Iterable<DOMRect>) => {
      for (const r of rects) {
        if (!r.width) continue
        const dx = Math.max(r.left - bowl.x, 0, bowl.x - r.right)
        const dy = Math.max(r.top - bowl.y, 0, bowl.y - r.bottom)
        if (Math.hypot(dx, dy) < bowl.r) out.push(`covers ${name}`)
      }
    }
    for (const sel of [".landing-demo-title", ".landing-demo-sub", ".landing-demo__hint", ".landing-demo__passage"]) {
      const el = document.querySelector(sel)
      if (!el) continue
      const range = document.createRange()
      range.selectNodeContents(el)
      check(sel, range.getClientRects())
    }
    for (const el of document.querySelectorAll(".landing-free-note--hero, .landing-demo__segmented")) {
      check(el.className, [el.getBoundingClientRect()])
    }
    return out
  })

const SIZES = [[1280, 800], [1024, 768], [768, 1024], [430, 800], [390, 750], [390, 640], [375, 667], [360, 640]] as const

for (const prefs of [
  { learning: "spanish", native: "english" },
  { learning: "english", native: "spanish" },
  { learning: "spanish", native: "french" },
]) {
  test(`Gil stands on the card, clear of everything (page in ${prefs.native})`, async ({ page }) => {
    await openLanding(page, prefs)
    for (const [width, height] of SIZES) {
      await page.setViewportSize({ width, height })
      // Off the side menu: the pointer starts at the top left corner, where it can open the menu.
      await page.mouse.move(width / 2, 4)
      await expect.poll(() => problems(page), { message: `${width}x${height}`, timeout: 3_000 }).toEqual([])
    }
    // No room beside the headline on the narrowest phones: he sits it out.
    await page.setViewportSize({ width: 320, height: 568 })
    await expect(page.locator(".demo-gil")).toBeHidden()
  })
}

test("Gil steps aside, rather than covering a button, when the open side menu squeezes the card", async ({ page }) => {
  await openLanding(page)
  for (const width of [1280, 1024, 900, 820, 768]) {
    await page.setViewportSize({ width, height: 1024 })
    await page.mouse.move(30, 400)
    await expect.poll(() => page.locator(".landing-sidebar").first().evaluate((el) => el.getBoundingClientRect().width)).toBeGreaterThan(200)
    await page.waitForTimeout(400) // the page slides over to make room
    const found = await problems(page)
    expect(found.filter((p) => p !== "not shown"), `${width} wide`).toEqual([])
    if (width >= 1024) expect(found).toEqual([])
  }
})

const pupilX = (page: Page) =>
  page.locator(".demo-gil__pupil").evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).e)

test("his eye wanders", async ({ page }) => {
  await openLanding(page)
  await expect.poll(() => pupilX(page), { timeout: 12_000 }).toBeLessThan(-4)
  await expect.poll(() => pupilX(page), { timeout: 12_000 }).toBeGreaterThan(10)
})

test("his eye holds still for people who prefer less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await openLanding(page)
  expect(await page.locator(".demo-gil__pupil").evaluate((el) => el.getAnimations().length)).toBe(0)
})
