/** The word details' "How do I remember this?": our own trick, else a dictionary origin, else a trick from the AI. */

import { test, expect } from "../e2e-mocks/fixtures"
import { CHAT_EDGE_FUNCTIONS_GLOB } from "../e2e-mocks/supabase-mock"

const CHUNKS = [
  { c: "Sobrino", m: "nephew" },
  { c: "ejemplo", m: "example" },
  { c: "esmero", m: "great care" },
]
const EXTRACT = "\n== Spanish ==\n\n\n=== Etymology ===\nBorrowed from Latin exemplum (“sample”).\n\n\n=== Noun ===\nx\n"

test.use({ mockOptions: { groqChatContent: JSON.stringify(CHUNKS) } })

test("shows a memory trick or a word origin, each under its own name", async ({ page }) => {
  await page.route("https://en.wiktionary.org/**", (route) => {
    const found = route.request().url().includes("ejemplo")
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ query: { pages: [found ? { extract: EXTRACT } : {}] } }),
    })
  })
  await page.goto("/")
  await page.locator("textarea").fill(CHUNKS.map((x) => x.c).join(" "))
  await page.getByRole("button", { name: "Start reading" }).click()

  const chunks = page.locator("article [data-chunk]")
  const sheet = page.locator("[data-details-box]").first()
  const ask = sheet.getByRole("button", { name: "How do I remember this?" })

  await chunks.first().click()
  await ask.click({ timeout: 20_000 })
  await expect(sheet).toContainText("Memory trick")
  await expect(sheet).toContainText("So... Brie? No!")
  await page.screenshot({ path: "test-results/details-trick.png", animations: "disabled" })

  // A click away from an open sheet closes it; the next one opens the other word.
  await sheet.getByRole("button", { name: "Close" }).click()
  await chunks.nth(1).click()
  await ask.click()
  await expect(sheet).toContainText("Word origin")
  await expect(sheet).toContainText("Borrowed from Latin exemplum")
  await expect(sheet).not.toContainText("Memory trick")
  await page.screenshot({ path: "test-results/details-origin.png", animations: "disabled" })

  // From here the AI is asked twice: to write some, then to pick one.
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) => {
    const writing = (route.request().postData() ?? "").includes("keyword method")
    const content = JSON.stringify(
      writing ? { said: "es-meh-ro", tricks: ["A [smile] for care.", "A [smear] of paint, applied with great care."] } : { pick: 2, good: true },
    )
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ choices: [{ message: { role: "assistant", content } }] }),
    })
  })
  await sheet.getByRole("button", { name: "Close" }).click()
  await chunks.nth(2).click()
  await ask.click()
  await expect(sheet).toContainText("Memory trick")
  await expect(sheet).toContainText("A smear of paint, applied with great care.")
})
