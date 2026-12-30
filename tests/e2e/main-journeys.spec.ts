/**
 * The main things people come here to do, as each kind of reader on each size of screen, with the
 * real plan limits on. Written after guests and free accounts on large windows got "Translation
 * failed" on every book: nothing here ran a free reader against real limits on a big screen.
 */

import { test, expect, type Page } from "@playwright/test"
import {
  mockWordByWordTranslator,
  recordedClientErrors,
  setupMocks,
  type SetupMocksOptions,
} from "../e2e-mocks/supabase-mock"

test.setTimeout(60_000)

const PRO = { status: "active", plan_id: "pro", past_due_since: null }
const READERS: Record<string, SetupMocksOptions> = {
  guest: { signedIn: false },
  free: {},
  pro: { subscription: PRO },
}
const SCREENS = {
  phone: { viewport: { width: 390, height: 750 }, isMobile: true, hasTouch: true },
  laptop: { viewport: { width: 1280, height: 720 } },
  "large desktop": { viewport: { width: 2560, height: 1300 } },
}

/** Exactly `length` characters of ordinary sentences. */
function prose(length: number) {
  let text = ""
  for (let i = 1; text.length < length; i++) text += `La frase ${i} cuenta que llovía sobre el puerto viejo. `
  return text.slice(0, length - 1).trimEnd().padEnd(length - 1, "a") + "."
}

const BODY = prose(40_000)
const STORY = {
  id: "journey-story",
  title: "El puerto viejo",
  author: "LexaLens Originals",
  type: "book",
  difficulty: "beginner",
  word_count: 400,
  language: "Spanish",
  cover_image: "",
  tags: ["Short Story"],
  preview: "Llovía sobre el puerto viejo.",
  body_text: BODY,
  estimated_time: "3 min",
  is_private: false,
  open_to_guests: true,
  created_at: "2026-11-03T00:00:00.000Z",
  updated_at: "2026-11-03T00:00:00.000Z",
}
const UPLOAD = {
  id: "journey-upload",
  title: "Mi novela",
  file_name: "mi-novela.epub",
  char_count: BODY.length,
  body_text: BODY,
  created_at: "2024-01-01T00:00:00.000Z",
  updated_at: "2024-01-01T00:00:00.000Z",
}

/** Anything the app itself would report to us as broken; plan-limit messages are expected here. */
let errors: Record<string, unknown>[] = []
test.beforeEach(({ page }) => {
  errors = recordedClientErrors(page)
})
test.afterEach(() => {
  expect(errors.filter((e) => e.kind !== "limit")).toEqual([])
})

async function arrive(page: Page, reader: SetupMocksOptions, path = "/") {
  await setupMocks(page, { discoverItems: [STORY], restTables: { user_epubs: [UPLOAD] }, ...reader })
  await mockWordByWordTranslator(page)
  await page.goto(path)
}

const popups = (page: Page) => page.locator("[role=alertdialog], [role=dialog]")
const phrases = (page: Page) => page.locator("article [data-chunk]")

/** The page has its translation, and nothing (an error, a plan limit) popped up over it. */
async function expectReadable(page: Page) {
  await expect(phrases(page).or(page.getByRole("alertdialog")).first()).toBeVisible({ timeout: 20_000 })
  await expect(popups(page)).toHaveCount(0)
  await expect(phrases(page).first()).toBeVisible()
}

async function paste(page: Page, text: string) {
  await page.locator(".textarea-field").click() // on phones this opens the writing sheet
  await page.locator("textarea").fill(text)
  await page.getByRole("button", { name: "Start reading" }).click()
}

for (const [screenName, screen] of Object.entries(SCREENS)) {
  test.describe(screenName, () => {
    test.use(screen)

    for (const [readerName, reader] of Object.entries(READERS)) {
      test(`${readerName}: opens a story, looks up a phrase, turns the page`, async ({ page }) => {
        await arrive(page, reader)
        if (screenName === "phone" && readerName !== "guest") {
          // A new account's home page has no story button on phones, so they go through Discover.
          await page.goto("/discover")
          await page.getByText(STORY.title).first().click()
          await page.getByRole("button", { name: "Start reading" }).first().click()
        } else {
          await page.getByText(STORY.title).filter({ visible: true }).first().click()
        }
        await expectReadable(page)
        // What makes the large screen worth testing: one page outgrows the limit on pasted text.
        if (screenName === "large desktop") {
          expect((await page.locator("article").innerText()).length).toBeGreaterThan(600)
        }

        const word = phrases(page).filter({ hasText: /^cuenta$/ }).first()
        await word.hover()
        await expect(page.locator("[data-popup]").filter({ hasText: "m-cuenta" }).first()).toBeVisible()
        await page.mouse.move(1, 1)

        await page.getByRole("button", { name: "Next page" }).filter({ visible: true }).first().click()
        await expect(page.getByText(/^Page 2 of \d+$/).first()).toBeVisible({ timeout: 20_000 })
        await expectReadable(page)
      })

      test(`${readerName}: pastes a text up to the free limit, and past it`, async ({ page }) => {
        await arrive(page, reader)
        await paste(page, prose(600))
        await expectReadable(page)

        await page.goto("/")
        await paste(page, prose(601))
        if (readerName === "pro") await expectReadable(page)
        else await expect(page.getByText(/Free texts can be up to 600/)).toBeVisible()
      })
    }
  })
}

test.describe("plan limits, large desktop", () => {
  test.use(SCREENS["large desktop"])

  for (const [readerName, reader] of Object.entries(READERS)) {
    test(`${readerName}: ${readerName === "pro" ? "reads past" : "is asked to upgrade after"} page 10 of a book`, async ({ page }) => {
      await arrive(page, reader)
      await page.getByText(STORY.title).filter({ visible: true }).first().click()
      await expectReadable(page)
      const goTo = async (n: number) => {
        await page.getByRole("button", { name: /^Go to page/ }).click()
        await page.getByRole("textbox", { name: /^Go to page/ }).fill(String(n))
        await page.keyboard.press("Enter")
      }
      await goTo(10)
      await expect(page.getByText(/^Page 10 of \d+$/).first()).toBeVisible({ timeout: 20_000 })
      await expectReadable(page)
      await goTo(11)
      if (readerName === "pro") {
        await expect(page.getByText(/^Page 11 of \d+$/).first()).toBeVisible({ timeout: 20_000 })
        await expectReadable(page)
      } else {
        await expect(page.getByText(/first 10 pages of every book/)).toBeVisible()
      }
    })
  }

  for (const readerName of ["free", "pro"]) {
    test(`${readerName}: opens an uploaded book`, async ({ page }) => {
      await arrive(page, READERS[readerName]!, "/library")
      await page.getByText(UPLOAD.title).first().click()
      await page.getByRole("button", { name: "Start reading" }).click()
      await expectReadable(page)
    })
  }

  test("free: the 5th text of the day opens, the 6th asks to upgrade", async ({ page }) => {
    await arrive(page, { startingUsage: { texts_submitted: 4, texts_submitted_today: 4 } })
    await paste(page, "Llovía sobre el puerto viejo.")
    await expectReadable(page)
    await page.goto("/")
    await arrive(page, { startingUsage: { texts_submitted: 5, texts_submitted_today: 5 } })
    await paste(page, "La niña miró el mar.")
    await expect(page.getByText(/your 5 free texts for today/)).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(page.locator("textarea").first()).toHaveValue("La niña miró el mar.")
  })

  test("free: a text that's too long can be read up to the limit, and stays in the box", async ({ page }) => {
    await arrive(page, READERS.free!)
    const text = prose(900)
    await paste(page, text)
    await page.getByRole("button", { name: "Read the first part free" }).click()
    await expectReadable(page)
    await page.goto("/")
    await expect(page.locator("textarea").first()).toHaveValue(text)
  })
})
