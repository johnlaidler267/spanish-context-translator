/**
 * In an uploaded book, tapping a person's name opens a card built from the book's own text with
 * no AI lookup. "Explain the word" on it falls back to the normal explanation.
 */

import { test, expect } from "../e2e-mocks/fixtures"
import { CHAT_EDGE_FUNCTIONS_GLOB } from "../e2e-mocks/supabase-mock"

const TEXT =
  "Su hermana Marta llegó tarde a Sevilla. —¿Dónde estabas, Marta? —preguntó Octavio Nébel desde la puerta. " +
  "Marta no contestó. En Sevilla llovía, y Octavio Nébel cerró la ventana. Al final Nébel miró a Marta con Octavio Nébel."

test.use({
  mockOptions: {
    restTables: {
      user_epubs: [
        {
          id: "mock-epub-1",
          title: "Mi Libro",
          file_name: "mi-libro.epub",
          char_count: TEXT.length,
          body_text: TEXT,
          created_at: "2024-01-01T00:00:00.000Z",
          updated_at: "2024-01-01T00:00:00.000Z",
        },
      ],
      reading_progress: [],
    },
  },
})

test("a name in an uploaded book opens an automatic card", async ({ page }) => {
  // Translate word by word, so the chunks line up with whatever text the page asks for.
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) => {
    const { messages } = route.request().postDataJSON() as { messages: { role: string; content: string }[] }
    const text = messages.find((m) => m.role === "user")!.content.split("TEXT:\n").pop()!
    const content = JSON.stringify((text.match(/\p{L}+|[^\p{L}\s]+/gu) ?? []).map((c) => ({ c, m: `m-${c}` })))
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }] }),
    })
  })
  let lookups = 0
  page.on("request", (r) => {
    if (r.url().includes("/chunk-details") && r.method() === "POST") lookups++
  })

  await page.goto("/library")
  await page.getByText("Mi Libro").first().click()
  await page.getByRole("button", { name: /(start|continue) reading/i }).click()
  const word = (t: string) => page.locator("article [data-chunk]", { hasText: new RegExp(`^\\P{L}*${t}\\P{L}*$`, "u") })
  const sheet = page.locator("[data-details-box]")
  const card = page.getByTestId("character-card")

  await word("Marta").nth(2).click({ timeout: 20_000 })
  await expect(card).toContainText("First mention")
  await expect(card).toContainText("Latest mention")
  await expect(card).toContainText("su hermana (his/her sister)")
  await expect(card).toContainText("Su hermana Marta llegó tarde a Sevilla.")
  await expect(card).toContainText("—¿Dónde estabas, Marta? —preguntó Octavio Nébel desde la puerta.")
  await expect(card.locator("strong")).toHaveText(["Marta", "Marta"])
  await page.getByRole("button", { name: "Close details" }).click()
  await expect(sheet).toHaveCount(0)

  // A surname on its own is tied to the full name seen earlier.
  await word("Nébel").nth(2).click()
  await expect(sheet).toContainText("Octavio Nébel")
  expect(lookups).toBe(0)

  await page.getByRole("button", { name: /explain the word/i }).click()
  await expect(sheet).toContainText("Mocked grammar explanation")
  expect(lookups).toBe(1)
  await page.getByRole("button", { name: "Close details" }).click()
  await expect(sheet).toHaveCount(0)

  await word("Sevilla").first().click()
  await expect(sheet).toContainText("Mocked grammar explanation")
  await expect(card).toHaveCount(0)
})
