/**
 * UI cleanliness: loads the key screens at phone and desktop sizes and fails if anything looks
 * plainly broken -- sideways page scroll, text running off-screen or cut off by its box, text or
 * controls on top of each other, and (landing, phones) the composer pushed under Instagram's
 * bottom bar. The checks live in tests/e2e-mocks/layout-checks.ts.
 *
 * Set UI_SHEET=1 to also save a screenshot of every screen to test-results/ui-sheet/, then run
 * `node scripts/ui-contact-sheet.mjs` to put them all on one image for a by-eye review.
 */

import { test, expect } from "@playwright/test"
import type { Page } from "@playwright/test"
import {
  CHAT_EDGE_FUNCTIONS_GLOB,
  mockRestTable,
  setupMocks,
  SAMPLE_DISCOVER_ITEMS,
  type SetupMocksOptions,
} from "../e2e-mocks/supabase-mock"
import { findLayoutProblems, findBelowFold, waitForSettled, type LayoutCheckOptions } from "../e2e-mocks/layout-checks"

test.setTimeout(45_000)

const VIEWPORTS = {
  // iPhone-width inside Instagram's in-app browser (~750px tall, see landing-phone-layout notes).
  phone: { width: 390, height: 750 },
  desktop: { width: 1280, height: 800 },
} as const

const LONG_TITLE = "Crónica de una muerte anunciada y otras historias extraordinariamente largas del Caribe"
const LONG_WORD = "Electroencefalografistas"

const READER_CHUNKS = JSON.stringify([
  { c: "El zorro corría", m: "The fox was running", l: "the fox ran" },
  { c: "por el bosque.", m: "through the forest." },
  { c: "De repente,", m: "Suddenly," },
  { c: "se detuvo", m: "it stopped", l: "itself it-stopped" },
  { c: "junto al río.", m: "next to the river." },
])

async function snap(page: Page, name: string) {
  await waitForSettled(page)
  if (process.env.UI_SHEET) await page.screenshot({ path: `test-results/ui-sheet/${name}.png` })
}

async function expectClean(page: Page, name: string, options?: LayoutCheckOptions, extra: string[] = []) {
  await snap(page, name)
  const problems = [...(await findLayoutProblems(page, options)), ...extra]
  expect(problems, `${name} has layout problems`).toEqual([])
}

type Screen = {
  name: string
  mocks?: SetupMocksOptions
  open: (page: Page, viewport: keyof typeof VIEWPORTS) => Promise<void>
  check?: LayoutCheckOptions
}

const USER_ID = "00000000-0000-4000-8000-000000000001"
const savedWord = (i: number, word: string, meaning: string, sentence: string) => ({
  id: `word-${i}`,
  user_id: USER_ID,
  language: "spanish",
  literal: null,
  source_title: LONG_TITLE,
  created_at: `2026-01-0${i}T00:00:00.000Z`,
  word,
  meaning,
  sentence,
})
const SAVED_WORDS = [
  savedWord(1, LONG_WORD, "electroencephalographers", `Los ${LONG_WORD.toLowerCase()} trabajaban de noche en el hospital.`),
  savedWord(2, "se detuvo", "it stopped", "De repente, se detuvo junto al río."),
  savedWord(3, "zorro", "fox", "El zorro corría por el bosque."),
]

async function openReader(page: Page, text: string) {
  await page.goto("/")
  // On phones the box in the page is a button that opens the writing sheet.
  await page.locator(".textarea-field").click()
  await page.locator("textarea").fill(text)
  await page.getByRole("button", { name: "Start reading" }).click()
}

const SCREENS: Screen[] = [
  {
    name: "landing-guest",
    mocks: { signedIn: false },
    open: async (page) => {
      await page.goto("/")
      await expect(page.getByRole("heading", { name: /^Read real Spanish or French\./ })).toBeVisible({ timeout: 20_000 })
      // Let the walkthrough finish so the hand/cursor isn't mid-glide.
      await expect(page.locator(".landing-demo__hand--on")).toHaveCount(0, { timeout: 15_000 })
    },
    // The demo's tooltip sits over the passage on purpose.
    check: { ignore: ["[data-popup]"] },
  },
  {
    name: "discover-long-title",
    mocks: { discoverItems: [{ ...SAMPLE_DISCOVER_ITEMS[0], title: LONG_TITLE }, ...SAMPLE_DISCOVER_ITEMS.slice(1)] },
    open: async (page) => {
      await page.goto("/discover")
      await expect(page.getByText(LONG_TITLE).first()).toBeVisible({ timeout: 20_000 })
    },
  },
  {
    name: "discover-empty",
    mocks: { discoverItems: [] },
    open: async (page) => {
      await page.goto("/discover")
      await expect(page.getByRole("heading", { name: "Discover" })).toBeVisible({ timeout: 20_000 })
    },
  },
  {
    name: "reader-tooltip",
    mocks: { groqChatContent: READER_CHUNKS },
    open: async (page) => {
      await openReader(page, "El zorro corría por el bosque. De repente, se detuvo junto al río.")
      const chunk = page.locator("[data-chunk]").filter({ hasText: "se detuvo" })
      await expect(chunk).toBeVisible({ timeout: 20_000 })
      await chunk.hover()
      await expect(page.locator("[data-popup]").first()).toBeVisible()
    },
    check: { ignore: ["[data-popup]"] },
  },
  {
    name: "reader-long-word",
    mocks: {
      groqChatContent: JSON.stringify([
        { c: `Los ${LONG_WORD.toLowerCase()}`, m: "The electroencephalographers" },
        { c: "trabajaban de noche", m: "worked at night", l: "they-worked of night" },
        { c: "en el hospital.", m: "in the hospital." },
      ]),
    },
    open: async (page) => {
      await openReader(page, `Los ${LONG_WORD.toLowerCase()} trabajaban de noche en el hospital.`)
      const chunk = page.locator("[data-chunk]").first()
      await expect(chunk).toBeVisible({ timeout: 20_000 })
      await chunk.hover()
      await expect(page.locator("[data-popup]").first()).toBeVisible()
    },
    check: { ignore: ["[data-popup]"] },
  },
  {
    name: "reader-error",
    open: async (page) => {
      await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) =>
        route.request().method() === "OPTIONS"
          ? route.fulfill({ status: 200 })
          : route.fulfill({ status: 500, contentType: "application/json", body: JSON.stringify({ error: "upstream" }) }),
      )
      await openReader(page, "El zorro corría por el bosque.")
      await expect(page.getByText(/hit a snag/)).toBeVisible({ timeout: 20_000 })
    },
  },
  {
    name: "words",
    open: async (page) => {
      await mockRestTable(page, "saved_words", SAVED_WORDS)
      await page.goto("/words")
      await expect(page.getByText(LONG_WORD).first()).toBeVisible({ timeout: 20_000 })
    },
  },
  {
    name: "words-empty",
    open: async (page) => {
      await mockRestTable(page, "saved_words", [])
      await page.goto("/words")
      await expect(page.getByText(/No saved Spanish words yet/)).toBeVisible({ timeout: 20_000 })
    },
  },
  {
    name: "practice",
    open: async (page) => {
      await mockRestTable(page, "saved_words", SAVED_WORDS)
      await page.goto("/words/practice")
      await expect(page.getByText("1 of 10")).toBeVisible({ timeout: 20_000 })
    },
  },
  {
    name: "library-empty",
    mocks: { restTables: { user_epubs: [] } },
    open: async (page) => {
      await page.goto("/library")
      await expect(page.getByText("No books yet")).toBeVisible({ timeout: 20_000 })
    },
  },
  {
    name: "upgrade-free",
    open: async (page) => {
      await page.goto("/upgrade")
      await expect(page.getByRole("heading").first()).toBeVisible({ timeout: 20_000 })
    },
  },
  {
    name: "upgrade-pro",
    mocks: { subscription: { status: "active", plan_id: "pro", past_due_since: null } },
    open: async (page) => {
      await page.goto("/upgrade")
      await expect(page.getByRole("heading").first()).toBeVisible({ timeout: 20_000 })
    },
  },
  {
    name: "settings",
    open: async (page) => {
      await page.goto("/settings")
      await expect(page.getByRole("heading").first()).toBeVisible({ timeout: 20_000 })
    },
  },
]

for (const [vpName, viewport] of Object.entries(VIEWPORTS) as [keyof typeof VIEWPORTS, (typeof VIEWPORTS)["phone"]][]) {
  test.describe(`${vpName} ${viewport.width}x${viewport.height}`, () => {
    // Phones get real touch emulation: several phone layouts (landing headline, short-read
    // button) key off a coarse pointer, not just the width.
    test.use(vpName === "phone" ? { viewport, isMobile: true, hasTouch: true } : { viewport })
    for (const screen of SCREENS) {
      test(screen.name, async ({ page }) => {
        await setupMocks(page, screen.mocks ?? {})
        await screen.open(page, vpName)
        await expectClean(page, `${screen.name}-${vpName}`, screen.check)
      })
    }
  })
}

// Instagram's in-app browser on an iPhone: short and tall phones, with the ~34px home-indicator
// safe area (which Chromium doesn't emulate) simulated as 42px of padding under the composer, the
// way the landing page's own CSS pads it on a real iPhone. Headline, demo, short-read button and
// composer must all fit without scrolling.
test.describe("Instagram browser fit", () => {
  test.use({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 750 } })
  for (const height of [640, 750, 800]) {
  test(`landing fits Instagram's browser at 390x${height} with the bottom safe area`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height })
    await setupMocks(page, { signedIn: false })
    await page.goto("/")
    await expect(page.getByRole("heading", { name: /^Read real Spanish or French\./ })).toBeVisible({ timeout: 20_000 })
    await page.locator(".textarea-wrapper").evaluate((el) => {
      ;(el.parentElement as HTMLElement).style.paddingBottom = "42px"
    })
    await expect(page.locator(".landing-demo__hand--on")).toHaveCount(0, { timeout: 15_000 })
    await page.evaluate(() => document.fonts.ready)
    await waitForSettled(page)
    const extra = [
      ...(await findBelowFold(page, ".textarea-wrapper", 0)),
      ...(await page.evaluate(() => {
        const heading = document.querySelector("h1, h2")!.getBoundingClientRect()
        const scrolls = document.scrollingElement!.scrollHeight > window.innerHeight + 1
        // The hero is its own scroll box on phones, so "doesn't fit" shows up as that box (or any
        // other) needing to scroll, not as the page scrolling.
        const scrollBoxes = Array.from(document.querySelectorAll("*")).filter((el) => {
          const s = getComputedStyle(el)
          return /auto|scroll/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1 && el.clientHeight > 0
        })
        return [
          ...(heading.top < 0 ? [`headline starts above the screen (top ${Math.round(heading.top)}px)`] : []),
          ...(scrolls ? ["page scrolls vertically"] : []),
          ...scrollBoxes.map((el) => `needs scrolling: <${el.tagName.toLowerCase()}.${String(el.className).split(/\s+/)[0]}> content is ${el.scrollHeight - el.clientHeight}px taller than its box`),
        ]
      })),
    ]
    await expectClean(page, `landing-ig-390x${height}`, { ignore: ["[data-popup]"] }, extra)
  })
  }
})
