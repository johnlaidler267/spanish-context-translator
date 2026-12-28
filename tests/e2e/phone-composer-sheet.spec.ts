/**
 * Phones: the text box used to sit at the bottom of the home page and grow in place when tapped.
 * An iPhone's keyboard is drawn over the page (it doesn't resize it), so the box ended up fully
 * behind the keyboard, and its growing shrank the drawing of Gil above it. Tapping it now opens a
 * full-screen writing sheet with the text at the top, and the page behind stays as it was.
 *
 * Chromium has no on-screen keyboard, so "clear of the keyboard" is checked by position: an iPhone
 * keyboard with its suggestion and ✓ bars takes about 400px from the bottom.
 */
import { test, expect, type Page } from "@playwright/test"
import { setupMocks, DEFAULT_MOCK_USER } from "../e2e-mocks/supabase-mock"
import { READING_PROGRESS_STORAGE_KEY } from "../../src/lib/storage/reading-progress-storage"

const KEYBOARD_PX = 400

async function openHome(page: Page, signedIn: boolean) {
  if (signedIn) {
    await page.addInitScript(
      ({ key, userId }) => {
        window.localStorage.setItem(
          key,
          JSON.stringify({ [userId]: { "mock-item-1": { pageIndex: 1, totalPages: 4, updatedAt: Date.now() } } }),
        )
      },
      { key: READING_PROGRESS_STORAGE_KEY, userId: DEFAULT_MOCK_USER.id },
    )
  }
  await setupMocks(page, signedIn ? { restTables: { reading_progress: [] } } : { signedIn: false })
  await page.goto("/")
  await expect(
    page.getByRole("heading", { name: signedIn ? /ready to read/ : /^Read real Spanish or French\./ }),
  ).toBeVisible({ timeout: 20_000 })
  await page.waitForTimeout(600) // art loads, card settles
}

const pill = (page: Page) => page.locator(".textarea-wrapper .textarea-field")
const layout = (page: Page) =>
  page.evaluate(() =>
    [".landing-hero-art", "h1", ".continue-reading-mobile", ".landing-demo", ".textarea-wrapper"].map((s) => {
      const r = document.querySelector(s)?.getBoundingClientRect()
      return r ? [s, Math.round(r.top), Math.round(r.height)].join(" ") : `${s} none`
    }),
  )

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

for (const [name, signedIn, height] of [
  ["home, installed app", true, 844],
  ["first visit, Instagram browser", false, 750],
  ["first visit, short phone", false, 667],
] as const) {
  test(`${name}: tapping the box keeps it clear of the keyboard and the page still`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height })
    await openHome(page, signedIn)
    const before = await layout(page)

    await pill(page).tap()
    const field = page.locator("textarea:focus") // focus must land in the tap itself, or iOS shows no keyboard
    await expect(field).toBeVisible()
    await page.waitForTimeout(400)
    const box = (await field.boundingBox())!
    expect(box.y, "text starts above the keyboard").toBeLessThan(height - KEYBOARD_PX - 60)
    const translate = (await page.getByRole("button", { name: "Start reading" }).boundingBox())!
    expect(translate.y + translate.height).toBeLessThan(height - KEYBOARD_PX)
    expect(await layout(page)).toEqual(before)

    await field.fill("Hola, ¿qué tal?")
    await page.getByRole("button", { name: "Close" }).tap()
    await expect(page.locator("textarea")).toHaveCount(0)
    expect(await layout(page), "a kept draft doesn't rearrange the page either").toEqual(before)
    await expect(pill(page)).toContainText("Hola, ¿qué tal?")

    await pill(page).tap()
    await expect(page.locator("textarea:focus")).toHaveValue("Hola, ¿qué tal?")
  })
}

test("the sheet shrinks to the space above the keyboard", async ({ page }) => {
  await openHome(page, true)
  await pill(page).tap()
  await page.locator("textarea").fill("Hola. ".repeat(400))
  await page.evaluate((h) => {
    Object.defineProperty(window.visualViewport!, "height", { configurable: true, get: () => h })
    window.visualViewport!.dispatchEvent(new Event("resize"))
  }, 844 - KEYBOARD_PX)
  await expect
    .poll(async () => {
      const b = (await page.locator("textarea").boundingBox())!
      return b.y + b.height
    })
    .toBeLessThanOrEqual(844 - KEYBOARD_PX)
})

test("Translate opens the reader from the sheet", async ({ page }) => {
  await openHome(page, true)
  await pill(page).tap()
  await page.locator("textarea").fill("Hola. Adiós.")
  await page.getByRole("button", { name: "Start reading" }).tap()
  await expect(page.locator("textarea")).toHaveCount(0)
  await expect(page.locator(".textarea-wrapper")).toHaveCount(0)
})
