/**
 * Picking a book back up on a second device opens straight on the page, with the AI recap as a
 * small note rather than a popup in the way.
 *
 * The bug: a recap made on a phone was only accepted if this device's previous page started on
 * the very same sentence, which it almost never does, so the popup fell back to a raw excerpt --
 * and either way it had to be closed before reading.
 */

import { test, expect, type Locator, type Page } from "@playwright/test"
import { CHAT_EDGE_FUNCTIONS_GLOB, setupMocks } from "../e2e-mocks/supabase-mock"

const BOOK_TEXT = Array.from(
  { length: 400 },
  (_, i) => `La frase número ${i + 1} cuenta cómo el zorro corría por el bosque al amanecer.`,
).join(" ")

const progressRow = (over: Record<string, unknown>) => ({
  content_id: "b1",
  page_index: 40,
  total_pages: 100,
  sentence_index: 163,
  updated_at: "2026-01-01T00:00:00.000Z",
  // The phone's page before that one starts mid-way through one of this screen's pages.
  recap_summary: "The fox crossed the forest at dawn.",
  recap_for_page_index: 39,
  recap_for_sentence_index: 159,
  recap_updated_at: "2026-01-01T00:00:00.000Z",
  ...over,
})

async function setup(page: Page, progress: Record<string, unknown>) {
  await setupMocks(page, {
    subscription: { status: "active", plan_id: "pro", past_due_since: null },
    restTables: {
      user_epubs: [
        {
          id: "b1",
          title: "Libro Largo",
          file_name: "libro.epub",
          char_count: BOOK_TEXT.length,
          body_text: BOOK_TEXT,
          created_at: "2024-01-01T00:00:00.000Z",
          updated_at: "2024-01-01T00:00:00.000Z",
        },
      ],
      reading_progress: [progress],
    },
  })
  // Hands each page's own text back as its translation, so the page loads without an error on top.
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) => {
    const { messages } = route.request().postDataJSON() as { messages: { role: string; content: string }[] }
    const text = messages.find((m) => m.role === "user")!.content.split("TEXT:\n").pop()!
    const content = JSON.stringify([{ c: text, m: "Translation." }])
    return route.fulfill({
      json: { choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }] },
    })
  })
}

async function openFromLibrary(page: Page): Promise<number> {
  await page.getByText("Libro Largo").first().click()
  await page.getByRole("button", { name: "Continue reading" }).click()
  const indicator = page.getByText(/^Page \d+ of \d+$/)
  await expect(indicator).toBeVisible({ timeout: 20_000 })
  return Number((await indicator.innerText()).match(/\d+/)![0])
}

test("opens on the page with the phone's recap as a note, no popup", async ({ page }) => {
  await setup(page, progressRow({}))
  await page.goto("/library", { waitUntil: "domcontentloaded" })
  expect(await openFromLibrary(page)).toBeGreaterThan(1)

  const note = page.getByTestId("previously-note")
  await expect(note).toContainText("The fox crossed the forest at dawn.")
  await expect(page.getByText(/Welcome back/)).toHaveCount(0)

  // Centered on the page being read, not on the window (which includes the sidebar), so it sits
  // between the page arrows instead of on top of the left one.
  const centerX = async (l: Locator) => {
    const box = (await l.boundingBox())!
    return box.x + box.width / 2
  }
  const surface = page.getByTestId("reading-surface")
  await expect
    .poll(async () => Math.abs((await centerX(note)) - (await centerX(surface))))
    .toBeLessThan(2)

  await note.getByRole("button", { name: "Dismiss recap" }).click()
  await expect(note).toHaveCount(0)
})

test("a tab left open picks up the place reached on another device since", async ({ page }) => {
  await setup(page, progressRow({ recap_summary: null }))
  await page.goto("/library", { waitUntil: "domcontentloaded" })
  await expect(page.getByText("Libro Largo").first()).toBeVisible({ timeout: 20_000 })

  // Meanwhile, on the phone: read on to sentence 300.
  await page.route("**/rest/v1/reading_progress**", (route) =>
    route.request().method() === "GET"
      ? route.fulfill({
          json: [
            progressRow({
              page_index: 75,
              sentence_index: 300,
              updated_at: "2026-01-02T00:00:00.000Z",
              recap_summary: null,
            }),
          ],
        })
      : route.fallback(),
  )
  const pulled = page.waitForResponse((r) => r.url().includes("/rest/v1/reading_progress"))
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")))
  await pulled

  await openFromLibrary(page)
  const saved = await page.evaluate(() => {
    const all = JSON.parse(localStorage.getItem("lector-reading-progress") ?? "{}") as Record<
      string,
      Record<string, { sentenceIndex: number }>
    >
    return Object.values(all)[0]!.b1!.sentenceIndex
  })
  expect(saved).toBeGreaterThan(280)
})

test("a page translated on one device isn't translated again on another", async ({ browser }) => {
  // One account's saved translations, shared by a phone and a computer.
  const rows = new Map<string, unknown>()
  let translateCalls = 0

  const readOn = async (viewport: { width: number; height: number }) => {
    const context = await browser.newContext({ viewport })
    const page = await context.newPage()
    await setup(page, progressRow({}))
    page.on("request", (r) => {
      if (/functions\/v1\/(groq|gemini)-chat/.test(r.url()) && r.method() === "POST") translateCalls++
    })
    await page.route("**/rest/v1/user_epub_translations**", (route) => {
      const req = route.request()
      if (req.method() === "POST") {
        const row = req.postDataJSON() as { source_hash: string; chunks: unknown }
        rows.set(row.source_hash, row.chunks)
        return route.fulfill({ status: 201, body: "" })
      }
      const hash = new URL(req.url()).searchParams.get("source_hash")!.replace("eq.", "")
      return route.fulfill({ json: rows.has(hash) ? [{ chunks: rows.get(hash) }] : [] })
    })
    await page.goto("/library", { waitUntil: "domcontentloaded" })
    await openFromLibrary(page)
    await expect(page.locator("[data-chunk-id]").first()).toBeVisible()
    return { page, context }
  }

  // The computer reads this page and, a few seconds later, gets the next one ready too.
  const computer = await readOn({ width: 1280, height: 720 })
  await expect.poll(() => rows.size).toBeGreaterThan(0)
  await computer.context.close()
  expect(translateCalls).toBeGreaterThan(0)

  translateCalls = 0
  const phone = await readOn({ width: 390, height: 844 })
  expect(translateCalls).toBe(0)
  await phone.context.close()
})
