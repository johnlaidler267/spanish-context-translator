/**
 * The character card in an uploaded book lists every earlier mention. Opening one goes to its
 * page without losing the reader's saved place, and "Back to page N" returns to it.
 */

import { test, expect, type Page } from "@playwright/test"
import { CHAT_EDGE_FUNCTIONS_GLOB, setupMocks } from "../e2e-mocks/supabase-mock"

const filler = (n: number) =>
  Array.from({ length: n }, (_, i) => `La frase ${i + 1} cuenta que llovía sobre el puerto viejo.`).join(" ")

const TEXT = [
  "Su hermana Marta llegó tarde a casa. —¿Dónde estabas, Marta? —preguntó Luis.",
  filler(60),
  "Entonces Marta se sentó junto al fuego. Luego vio a Marta desde la puerta.",
  filler(60),
  "Al final Marta abrió la carta. Nadie dijo nada. La niña miró a Marta otra vez.",
  filler(60),
].join(" ")

async function openBook(page: Page) {
  await setupMocks(page, {
    subscription: { status: "active", plan_id: "pro", past_due_since: null },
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
  })
  // Translate word by word, so the chunks line up with whatever text the page asks for.
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) => {
    const { messages } = route.request().postDataJSON() as { messages: { role: string; content: string }[] }
    const text = messages.find((m) => m.role === "user")!.content.split("TEXT:\n").pop()!
    const content = JSON.stringify((text.match(/[\p{L}\d]+|[^\p{L}\d\s]+/gu) ?? []).map((c) => ({ c, m: `m-${c}` })))
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ choices: [{ message: { role: "assistant", content }, finish_reason: "stop" }] }),
    })
  })
  await page.goto("/library")
  await page.getByText("Mi Libro").first().click()
  await page.getByRole("button", { name: /(start|continue) reading/i }).click()
  await expect(page.locator("article [data-chunk]").first()).toBeVisible({ timeout: 20_000 })
}

const pageNumber = async (page: Page) =>
  Number(/Page\s*(\d+)/.exec(await page.getByText(/^Page \d+ of \d+$/).innerText())![1])

/** The page the book would reopen on. */
const savedPageIndex = (page: Page) =>
  page.evaluate(() => {
    const saved = Object.entries(localStorage)
      .filter(([key]) => key.startsWith("lector-reading-progress"))
      .map(([, value]) => value)
      .join()
    const match = /"mock-epub-1":\{[^}]*?"pageIndex":(\d+)/.exec(saved)
    return match ? Number(match[1]) : null
  })

test("every mention so far is listed, and opening one keeps the reader's place", async ({ page }) => {
  test.setTimeout(60_000)
  await openBook(page)

  // Read on to the third part of the book.
  const carta = page.locator("article [data-chunk]", { hasText: "carta" })
  while (!(await carta.count())) {
    const before = await pageNumber(page)
    await page.getByRole("button", { name: "Next page" }).click()
    await expect.poll(() => pageNumber(page)).toBe(before + 1)
    await expect(page.locator("article [data-chunk]").first()).toBeVisible()
  }
  const place = await pageNumber(page)
  await expect.poll(() => savedPageIndex(page)).toBe(place - 1)

  await page.locator("article [data-chunk]", { hasText: /^Marta$/ }).last().click()
  const card = page.getByTestId("character-card")
  await card.getByRole("button", { name: /mentions? in between/ }).click()
  const mentions = card.getByRole("button", { name: /^Page \d+/ })
  await expect(mentions.first()).toContainText("Su hermana Marta llegó tarde a casa.")
  await expect(mentions).not.toContainText(["otra vez"])
  await expect(mentions.filter({ hasText: "junto al fuego" })).toHaveCount(1)

  await mentions.first().click()
  await expect.poll(() => pageNumber(page)).toBe(1)
  await expect(page.getByText("Su").first()).toBeVisible()
  const back = page.getByRole("button", { name: `Back to page ${place}` })
  await expect(back).toBeVisible()
  expect(await savedPageIndex(page)).toBe(place - 1)

  await back.click()
  await expect.poll(() => pageNumber(page)).toBe(place)
  await expect(back).toHaveCount(0)
})

test("staying on the earlier page makes it the reader's place", async ({ page }) => {
  await openBook(page)
  await page.getByRole("button", { name: "Next page" }).click()
  await expect.poll(() => pageNumber(page)).toBe(2)
  const marta = page.locator("article [data-chunk]", { hasText: /^Marta$/ })
  while (!(await marta.count())) {
    const before = await pageNumber(page)
    await page.getByRole("button", { name: "Next page" }).click()
    await expect.poll(() => pageNumber(page)).toBe(before + 1)
    await expect(page.locator("article [data-chunk]").first()).toBeVisible()
  }
  await marta.first().click()
  await page.getByTestId("character-card").getByRole("button", { name: /^First mention, page 1/ }).click()
  await page.getByRole("button", { name: "Stay on this page" }).click()
  await expect(page.getByTestId("look-back-note")).toHaveCount(0)
  await expect.poll(() => savedPageIndex(page)).toBe(0)
})
