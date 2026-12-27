/**
 * Tapping a character's name opens their card (who they are, and only what has happened up to
 * here) instead of asking the AI to explain the word. Other words keep the normal explanation.
 */

import { test, expect } from "../e2e-mocks/fixtures"

const TEXT =
  "Raskolnikoff llegó. El joven la dejó caer sobre la cabeza de la vieja. Entonces Rodia salió."

test.use({
  mockOptions: {
    discoverItems: [
      {
        id: "39c04872-1e6f-411e-8f75-55134b7f2e60",
        title: "El crimen y el castigo",
        author: "Fyodor Dostoyevsky",
        type: "book",
        difficulty: "advanced",
        word_count: 18,
        language: "Spanish",
        cover_image: "/covers/crimen-y-castigo.svg",
        tags: ["Classic"],
        preview: TEXT,
        body_text: TEXT,
        estimated_time: "1 min",
        is_private: false,
        open_to_guests: false,
        created_at: "2026-09-25T00:00:00.000Z",
        updated_at: "2026-12-10T00:00:00.000Z",
      },
    ],
    groqChatContent: JSON.stringify(TEXT.split(" ").map((c) => ({ c, m: `m-${c}` }))),
    restTables: { reading_progress: [] },
  },
})

test("a name opens a spoiler-free character card with no AI lookup", async ({ page }) => {
  let lookups = 0
  page.on("request", (r) => {
    if (r.url().includes("/chunk-details") && r.method() === "POST") lookups++
  })

  await page.goto("/discover")
  await page.getByText("El crimen y el castigo").first().click()
  await page.getByRole("dialog").getByRole("button", { name: /start reading/i }).click()
  const word = (t: string) => page.locator("article [data-chunk]", { hasText: t }).first()
  const sheet = page.locator("[data-details-box]")
  const card = page.getByTestId("character-card")

  // Before the murder has been read, the card says nothing about it.
  await word("Raskolnikoff").click({ timeout: 20_000 })
  await expect(card).toContainText("The main character")
  await expect(card).not.toContainText("Killed")
  await page.getByRole("button", { name: "Close details" }).click()
  await expect(sheet).toHaveCount(0)

  // After it, under his nickname, it does.
  await word("Rodia").click()
  await expect(sheet).toContainText("Raskolnikoff")
  await expect(card).toContainText("Killed the pawnbroker")
  expect(lookups).toBe(0)
  await page.getByRole("button", { name: "Close details" }).click()
  await expect(sheet).toHaveCount(0)

  await word("joven").click()
  await expect(sheet).toContainText("Mocked grammar explanation")
  expect(lookups).toBe(1)
})
