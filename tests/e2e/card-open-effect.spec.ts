/**
 * Opening a read from the landing page: the tapped card grows into the reading page
 * (card-open-effect.tsx). It must start at the card, never leave its sheet over the page (reading
 * or landing), and never run for a tap that only leads to a sign-in prompt.
 */

import { test, expect, type Page } from "@playwright/test"
import { CHAT_EDGE_FUNCTIONS_GLOB, setupMocks, SAMPLE_DISCOVER_ITEMS } from "../e2e-mocks/supabase-mock"

test.setTimeout(60_000)

const STORY =
  "La señora Rosa vive en una casa pequeña y azul, al final de la calle. Tiene un gato gris que se llama Humo.\n\n" +
  "Humo duerme todo el día en la ventana. Una mañana, la ventana está vacía. ¿Dónde está Humo?"

const OPEN_STORY = {
  ...SAMPLE_DISCOVER_ITEMS[0],
  id: "mock-open-story",
  title: "El gato de la señora Rosa",
  type: "book",
  body_text: STORY,
  preview: STORY.slice(0, 800),
  open_to_guests: true,
}

/** Records the sheet's box on every frame, and any frame with neither page on screen. */
async function watchSheet(page: Page) {
  await page.evaluate(() => {
    const w = window as unknown as { __sheet: { boxes: number[][]; blankFrames: number; wordless: number; drift: number[] } }
    w.__sheet = { boxes: [], blankFrames: 0, wordless: 0, drift: [] }
    const tick = () => {
      const el = document.querySelector('[data-testid="card-open-paper"]')
      if (el) {
        const r = el.getBoundingClientRect()
        w.__sheet.boxes.push([r.left, r.top, r.width, r.height].map(Math.round))
        const words = document.querySelector("[data-page-words]")
        if (!words?.textContent) w.__sheet.wordless++
        // How far the sheet's paragraphs are from the reader's own, once both are there.
        const own = [...(words?.querySelectorAll("p") ?? [])]
        const reader = [...document.querySelectorAll("article p")]
        if (reader.length) {
          const gap = (a: Element, b?: Element) => {
            const [p, q] = [a.getBoundingClientRect(), b?.getBoundingClientRect()]
            return q ? Math.max(Math.abs(p.left - q.left), Math.abs(p.top - q.top), Math.abs(p.height - q.height)) : 999
          }
          w.__sheet.drift.push(Math.max(...own.map((p, i) => gap(p, reader[i]))))
        }
      }
      if (!document.querySelector(".landing-page, [data-testid='reading-surface']")) w.__sheet.blankFrames++
      requestAnimationFrame(tick)
    }
    tick()
  })
}
const sheetBoxes = (page: Page) =>
  page.evaluate(() => (window as unknown as { __sheet: { boxes: number[][] } }).__sheet.boxes)

const wordStats = (page: Page) =>
  page.evaluate(() => (window as unknown as { __sheet: { wordless: number; drift: number[] } }).__sheet)

/** Guest sign-up plus word-by-word translations that line up with the story. */
async function mockGuestReading(page: Page) {
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url")
  const exp = Math.floor(Date.now() / 1000) + 3600
  const user = {
    id: "00000000-0000-4000-8000-000000000001", aud: "authenticated", role: "authenticated", is_anonymous: true,
    app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00Z",
  }
  await page.route("**/auth/v1/signup**", (route) =>
    route.fulfill({
      json: {
        access_token: `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: user.id, exp, role: "authenticated" })}.x`,
        token_type: "bearer", expires_in: 3600, expires_at: exp, refresh_token: "r", user,
      },
    }),
  )
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) => {
    const { messages } = route.request().postDataJSON() as { messages: { role: string; content: string }[] }
    const text = messages.find((m) => m.role === "user")!.content.split("TEXT:\n").pop()!
    const content = JSON.stringify((text.match(/\p{L}+|[^\p{L}\s]+/gu) ?? []).map((c) => ({ c, m: `m-${c}` })))
    return route.fulfill({ json: { choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }] } })
  })
}

/** Opens on a chapter title, which sits lower on the page and puts the big first letter under it. */
const CHAPTER_STORY = { ...OPEN_STORY, body_text: `CAPÍTULO I\n\n${STORY}`, preview: `CAPÍTULO I\n\n${STORY}` }

for (const [name, viewport, selector, story] of [
  ["phone", { width: 390, height: 750 }, ".landing-guest-pick-line", OPEN_STORY],
  ["desktop", { width: 1280, height: 800 }, ".continue-reading__row .discover-card", OPEN_STORY],
  ["phone, chapter title", { width: 390, height: 750 }, ".landing-guest-pick-line", CHAPTER_STORY],
  ["desktop, chapter title", { width: 1280, height: 800 }, ".continue-reading__row .discover-card", CHAPTER_STORY],
] as const) {
  const phone = name.startsWith("phone")
  test.describe(`words, ${name}`, () => {
    test.use({ viewport, isMobile: phone, hasTouch: phone })
    test("the first lines are on the page from the start and end up where the reader sets them", async ({ page }) => {
      await setupMocks(page, { signedIn: false, discoverItems: [story] })
      await mockGuestReading(page)
      await page.goto("/")
      const card = page.locator(selector).first()
      await expect(card).toBeVisible({ timeout: 20_000 })
      await watchSheet(page)
      await card.click()
      await expect(page.locator("article [data-chunk]").first()).toBeVisible({ timeout: 15_000 })
      await expect(page.getByTestId("card-open-effect")).toHaveCount(0)
      const { wordless, drift } = await wordStats(page)
      expect(wordless).toBe(0)
      expect(drift.length).toBeGreaterThan(0)
      // At the hand-over nothing jumps.
      expect(drift.at(-1)).toBeLessThanOrEqual(1)
    })
  })
}

test("Continue Reading: the page they left is on the card as it opens", async ({ page }) => {
  await setupMocks(page, { discoverItems: [OPEN_STORY] })
  await mockGuestReading(page)
  await page.goto("/")
  await page.locator(".continue-reading__row .discover-card").first().click({ timeout: 20_000 })
  await expect(page.locator("article [data-chunk]").first()).toBeVisible({ timeout: 15_000 })
  await page.getByRole("button", { name: "Back" }).first().click()
  const card = page.locator(".resume-card").first()
  await expect(card).toBeVisible()
  await watchSheet(page)
  await card.click()
  await expect(page.locator("article [data-chunk]").first()).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId("card-open-effect")).toHaveCount(0)
  const { wordless, drift } = await wordStats(page)
  expect(wordless).toBe(0)
  expect(drift.at(-1)).toBeLessThanOrEqual(1)
})

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 750 }, isMobile: true, hasTouch: true })

  test("the short-read button grows into the reading page, then gets out of the way", async ({ page }) => {
    await setupMocks(page, { signedIn: false, discoverItems: [OPEN_STORY] })
    await page.goto("/")
    const button = page.locator(".landing-guest-pick-line")
    await expect(button).toBeVisible({ timeout: 20_000 })
    await page.waitForTimeout(500)
    const card = (await button.boundingBox())!
    await watchSheet(page)
    await button.tap()
    await expect(page.getByTestId("reading-surface")).toBeVisible({ timeout: 15_000 })
    await expect(page.getByTestId("card-open-effect")).toHaveCount(0)

    const boxes = await sheetBoxes(page)
    // First frame: still near the card, not already the whole screen.
    expect(boxes[0][3]).toBeLessThan(500)
    expect(boxes[0][1]).toBeLessThanOrEqual(card.y + 5)
    expect(boxes.at(-1)).toEqual([0, 0, 390, 750])
    // The reader is in place the moment the landing page goes: the sheet never clears onto nothing.
    expect(await page.evaluate(() => (window as unknown as { __sheet: { blankFrames: number } }).__sheet.blankFrames)).toBe(0)
  })

  test("reduced motion: only fades, never moves", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await setupMocks(page, { signedIn: false, discoverItems: [OPEN_STORY] })
    await page.goto("/")
    const button = page.locator(".landing-guest-pick-line")
    await expect(button).toBeVisible({ timeout: 20_000 })
    await watchSheet(page)
    await button.tap()
    await expect(page.getByTestId("reading-surface")).toBeVisible({ timeout: 15_000 })
    await expect(page.getByTestId("card-open-effect")).toHaveCount(0)
    const boxes = await sheetBoxes(page)
    expect(new Set(boxes.map(String))).toEqual(new Set(["0,0,390,750"]))
  })
})

test("desktop: fills the page beside the sidebar, not over it", async ({ page }) => {
  await setupMocks(page, { signedIn: false, discoverItems: [OPEN_STORY] })
  await page.goto("/")
  const card = page.locator(".continue-reading__row .discover-card").first()
  await expect(card).toBeVisible({ timeout: 20_000 })
  // Coming straight from the sidebar, which is open under the mouse and still closing at the click.
  await page.mouse.move(20, 300)
  await expect.poll(async () => (await page.locator("main").boundingBox())!.x).toBe(256)
  await watchSheet(page)
  await card.click()
  await expect(page.getByTestId("reading-surface")).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId("card-open-effect")).toHaveCount(0)
  await expect.poll(async () => (await page.locator("main").boundingBox())!.x).toBe(72)
  const reader = (await page.locator("main").boundingBox())!
  expect((await sheetBoxes(page)).at(-1)).toEqual([reader.x, reader.y, reader.width, reader.height].map(Math.round))
})

test("a book that needs an account goes straight to the sign-in prompt", async ({ page }) => {
  const locked = { ...OPEN_STORY, id: "mock-locked", open_to_guests: false }
  await setupMocks(page, { signedIn: false, discoverItems: [locked] })
  await page.goto("/")
  const card = page.locator(".continue-reading__row .discover-card").first()
  await expect(card).toBeVisible({ timeout: 20_000 })
  await watchSheet(page)
  await card.click()
  await expect(page.getByRole("dialog")).toBeVisible()
  expect(await sheetBoxes(page)).toEqual([])
})

test("too long for the free plan: back to the landing page, with the reason shown", async ({ page }) => {
  const long = { ...OPEN_STORY, id: "mock-long", type: "article", body_text: "La casa es azul. ".repeat(2000) }
  await setupMocks(page, { signedIn: true, discoverItems: [long] })
  await page.goto("/")
  const card = page.locator(".continue-reading__row .discover-card").first()
  await expect(card).toBeVisible({ timeout: 20_000 })
  await card.click()
  await expect(page.getByText(/over the free plan limit/)).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId("card-open-effect")).toHaveCount(0)
  await expect(page.locator(".landing-page")).toBeVisible()
})
