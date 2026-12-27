import { mkdirSync, readFileSync } from "node:fs"
import type { Page } from "@playwright/test"
import { test, expect } from "../e2e-mocks/fixtures"
import { findLayoutProblems, waitForSettled } from "../e2e-mocks/layout-checks"
import { CHAT_EDGE_FUNCTIONS_GLOB, setupMocks } from "../e2e-mocks/supabase-mock"
import { PRETEND_TRANSLATORS } from "./pretend-translators"

/** Enough of each book for its opening, first titles and a few dozen pages. */
const SAMPLE_CHARS = 30_000
const PAGES = [1, 2, 3, 6, 9, 13, 20, 28, 35]
const READ_STEPS = 5

const dir = process.env.SWEEP_DATA ?? "/tmp/sweep"
const books = JSON.parse(readFileSync(`${dir}/books.json`, "utf8")) as { title: string; language: string; body_text: string }[]
mkdirSync(`${dir}/screens`, { recursive: true })

async function check(page: Page, where: string, file: string, problems: string[]) {
  await waitForSettled(page)
  // Page-turn fades run from JS, and a next page may still be loading behind a spinner.
  await expect(page.locator("main .animate-spin")).toHaveCount(0, { timeout: 15_000 })
  await page.waitForTimeout(450)
  for (const p of await findLayoutProblems(page, { ignore: ["header.reading-toolbar", ".max-md\\:truncate"] })) problems.push(`${where}: ${p}`)
  const cut = await page.evaluate(() => {
    const words = [...document.querySelectorAll("[data-testid=reading-surface] [data-chunk]")]
    const nav = document.querySelector("[data-page-nav]")?.getBoundingClientRect()
    const bottom = Math.max(...words.map((w) => w.getBoundingClientRect().bottom))
    const top = Math.min(...words.map((w) => w.getBoundingClientRect().top))
    const article = document.querySelector("article")
    const hidden = article ? article.scrollHeight - article.clientHeight : 0
    return { hidden, count: words.length, under: nav ? bottom - nav.top : bottom - innerHeight, top }
  })
  if (cut.count > 0 && cut.under > 4) problems.push(`${where}: text runs ${Math.round(cut.under)}px into the page buttons`)
  if (cut.hidden > 2) problems.push(`${where}: ${cut.hidden}px of text cut off at the bottom`)
  if (cut.count > 0 && cut.top < 0) problems.push(`${where}: text starts above the screen`)
  await page.screenshot({ path: `${dir}/screens/${file}.png` })
}

for (const [size, viewport] of [["phone", { width: 390, height: 750 }], ["desktop", { width: 1280, height: 800 }]] as const) {
  for (const book of books) {
    test(`${size}: ${book.title}`, async ({ page }) => {
      test.setTimeout(90_000)
      await page.setViewportSize(viewport)
      const learning = book.language.toLowerCase()
      const native = learning === "english" ? "spanish" : "english"
      const item = {
        id: "sweep-book", title: book.title, author: "Author", type: "book", difficulty: "advanced", word_count: 5000,
        language: book.language, cover_image: null, tags: [], preview: book.body_text.slice(0, 300),
        body_text: book.body_text.slice(0, SAMPLE_CHARS), estimated_time: "1 h", is_private: false, open_to_guests: false,
        created_at: "2026-09-25T00:00:00.000Z", updated_at: "2026-12-10T00:00:00.000Z",
      }
      await setupMocks(page, {
        discoverItems: [item],
        user: { user_metadata: { learning_language: learning, native_language: native } },
        restTables: { reading_progress: [] },
        subscription: { status: "active", plan_id: "pro", past_due_since: null },
      })
      await page.addInitScript((prefs) => {
        localStorage.setItem("lector-language-learning-preferences", JSON.stringify(prefs))
      }, { learning, native })
      await page.route(CHAT_EDGE_FUNCTIONS_GLOB, async (route) => {
        const user = (route.request().postDataJSON()?.messages ?? []).at(-1)?.content ?? ""
        const text = String(user).split("TEXT:\n").at(-1)!
        const rows = PRETEND_TRANSLATORS.mixed!(text).map((c) => ({ c, m: "meaning" }))
        await route.fulfill({
          headers: { "Access-Control-Allow-Origin": "*" },
          json: { choices: [{ message: { role: "assistant", content: JSON.stringify(rows) }, finish_reason: "stop" }] },
        })
      })

      await page.goto("/discover")
      await page.getByText(book.title).first().click({ timeout: 20_000 })
      await page.getByRole("dialog").getByRole("button", { name: /start reading/i }).click()
      const words = page.locator("[data-testid=reading-surface] [data-chunk]")
      await expect(words.first()).toBeVisible({ timeout: 40_000 })

      const problems: string[] = []
      const name = `${size}-${book.title.slice(0, 16).replace(/[^\p{L}\p{N}]+/gu, "_")}`
      for (const n of PAGES) {
        const jump = page.getByRole("button", { name: /^Go to page/ })
        if (n > 1) {
          if (!(await jump.isVisible())) break
          const last = Number(/of (\d+)/.exec((await jump.getAttribute("aria-label")) ?? "")?.[1])
          if (n > last) break
          await jump.click()
          await page.getByRole("textbox", { name: /^Go to page/ }).fill(String(n))
          await page.keyboard.press("Enter")
          await expect(jump).toHaveText(String(n))
          await expect(words.first()).toBeVisible()
        }
        await check(page, `article p${n}`, `${name}-a${String(n).padStart(2, "0")}`, problems)
      }
      // On a phone the toolbar may be hidden, and the first tap only brings it back.
      const readButton = page.locator("button[aria-pressed]").nth(1)
      await expect(async () => {
        await readButton.click({ force: true })
        await expect(readButton).toHaveAttribute("aria-pressed", "true", { timeout: 500 })
      }).toPass({ timeout: 10_000 })
      for (let i = 1; i <= READ_STEPS; i++) {
        await check(page, `read step ${i}`, `${name}-r${i}`, problems)
        const next = page.getByRole("button", { name: "Next sentence" })
        if (!(await next.isEnabled())) break
        await next.click()
      }
      expect(problems).toEqual([])
    })
  }
}
