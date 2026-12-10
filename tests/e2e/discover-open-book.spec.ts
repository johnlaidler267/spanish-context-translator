/**
 * End to end: a signed-in reader opens a book from Discover.
 *
 * Covers the whole path -- the card on Discover, the preview dialog, "Start reading", and the
 * reader -- and checks the book starts on its own first line. Several Gutenberg imports used to
 * open on the English licence header instead (cleaned up in migration 0038), so the preview and
 * the first page must show the story, never "Project Gutenberg".
 */

import { test, expect } from "../e2e-mocks/fixtures"

const FIRST_LINE = "Una tarde muy calurosa de principios de julio, salió del cuartito que ocupaba."

const CHUNKS = [
  { c: "Una tarde", m: "One afternoon" },
  { c: "muy calurosa", m: "very hot" },
  { c: "de principios de julio,", m: "in early July," },
  { c: "salió", m: "he went out" },
  { c: "del cuartito", m: "of the little room" },
  { c: "que ocupaba.", m: "he lived in." },
]

const BOOK = {
  id: "mock-crimen",
  title: "El crimen y el castigo",
  author: "Fyodor Dostoyevsky",
  type: "book",
  difficulty: "advanced",
  word_count: 15,
  language: "Spanish",
  cover_image: "/covers/crimen-y-castigo.svg",
  tags: ["Classic"],
  preview: FIRST_LINE,
  body_text: FIRST_LINE,
  estimated_time: "1 min",
  is_private: false,
  open_to_guests: false,
  created_at: "2026-09-25T00:00:00.000Z",
  updated_at: "2026-12-10T00:00:00.000Z",
}

test.use({
  mockOptions: {
    discoverItems: [BOOK],
    groqChatContent: JSON.stringify(CHUNKS),
    restTables: { reading_progress: [] },
  },
})

test("a reader opens a Discover book and lands on its first line", async ({ page }) => {
  await page.goto("/discover")

  // The card shows the book's illustrated cover, not the generated fallback plate.
  const card = page.getByRole("button", { name: new RegExp(BOOK.title) }).first()
  await expect(card).toBeVisible({ timeout: 20_000 })
  await expect(page.locator(`img[src="${BOOK.cover_image}"]`).first()).toBeVisible()

  // The preview dialog shows the opening of the book itself.
  await page.getByText(BOOK.title).first().click()
  const dialog = page.getByRole("dialog")
  await expect(dialog.getByText(/Una tarde muy calurosa/)).toBeVisible()
  await expect(dialog.getByText(/Project Gutenberg/i)).toHaveCount(0)

  // Start reading: the reader opens on the same first line.
  await dialog.getByRole("button", { name: /start reading/i }).click()
  await expect(page.getByTestId("reading-surface")).toBeVisible({ timeout: 20_000 })
  const article = page.locator("article")
  await expect(article.locator("[data-chunk]").first()).toBeVisible({ timeout: 20_000 })
  await expect(article.locator("[data-chunk]").first()).toHaveText(/^Una tarde/)
  await expect(article).not.toContainText(/Project Gutenberg/i)
})
