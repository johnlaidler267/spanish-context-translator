/**
 * "Write it": help on a tapped phrase, the book comparison, and the AI second opinion on wording
 * the built-in check doesn't know (including when that call fails).
 */
import { test, expect } from "@playwright/test"
import { CHAT_EDGE_FUNCTIONS_GLOB, setupMocks } from "../e2e-mocks/supabase-mock"
import { WRITE_SENTENCES } from "../../src/lib/learn/write-sentences"

const reply = (content: string) => ({
  status: 200,
  contentType: "application/json",
  headers: { "access-control-allow-origin": "*" },
  body: JSON.stringify({ choices: [{ message: { content } }] }),
})

const PRO = { status: "active", plan_id: "pro", past_due_since: null }

test("help in steps, then a round with every kind of answer", async ({ page }) => {
  await setupMocks(page, { subscription: PRO })
  const asked: string[] = []
  let answer = reply('{"problems": [{"kind": "wording", "what": "order"}], "note": "You put the time first, which is fine."}')
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) => {
    if (route.request().method() === "OPTIONS") return route.fallback()
    asked.push(route.request().postData() ?? "")
    return route.fulfill(answer)
  })
  await page.goto("/learn")
  await page.getByRole("link", { name: /Write it/ }).click()

  const box = page.getByLabel("Your translation")
  const status = page.getByRole("status")
  const next = page.getByRole("button", { name: /^(Next|See results)$/ })

  // 1. Help climbs from a nudge to the phrase, and the box keeps focus for typing.
  await expect(page.getByTestId("write-english")).toHaveText("The family arrives at eight.")
  await page.getByRole("button", { name: "arrives" }).click()
  await expect(status).toContainText("The verb is llegar")
  await page.getByRole("button", { name: "Show first letters" }).click()
  await expect(status).toContainText("l____")
  await page.getByRole("button", { name: "Show the phrase" }).click()
  await expect(status).toContainText("llega")
  await expect(box).toBeFocused()
  await page.keyboard.type("La familia llega a las ocho")
  await page.keyboard.press("Enter")
  await expect(status).toContainText("Just like the book")
  await page.keyboard.press("Enter")

  // 2. Accent keys land at the caret; a listed answer never costs an AI call.
  await expect(page.getByText("2 of 5")).toBeVisible()
  await page.keyboard.type("d")
  await page.getByRole("button", { name: "ó" }).click()
  await page.keyboard.type("nde esta el hombre")
  await page.keyboard.press("Enter")
  await expect(status).toContainText("Just mind the accents")
  expect(asked).toHaveLength(0)
  await next.click()

  // 3. Unknown wording: the AI says it works.
  await box.fill("Lucía va al supermercado el sábado temprano")
  await page.keyboard.press("Enter")
  await expect(status).toContainText("That works too")
  await expect(status).toContainText("You put the time first")
  expect(asked).toHaveLength(1)
  await next.click()

  // 4. The AI says it doesn't. The right word that isn't the book's gets a question, not a mark.
  answer = reply('{"problems": [{"kind": "grammar", "what": "ser"}], "note": "Use está for how he feels right now."}')
  await box.fill("Es muy tranquilo y muy feliz")
  await page.keyboard.press("Enter")
  await expect(status.first()).toContainText("Use está for how he feels right now.")
  await expect(page.getByTestId("write-yours").locator("mark")).toHaveText("Es")
  await expect(page.getByTestId("write-book").locator("mark")).toHaveText("Está")
  answer = reply("Feliz is deeper; contento is pleased right now.")
  await page.getByRole("button", { name: "feliz or contento?" }).click()
  await expect(page.getByTestId("write-difference")).toHaveText("Feliz is deeper; contento is pleased right now.")
  await next.click()

  // 5. The AI can't be reached: the reader decides.
  answer = { ...reply(""), status: 500 }
  await box.fill("En casa Lucía empieza cocinar")
  await page.keyboard.press("Enter")
  await expect(status).toContainText("Here's what differs")
  await page.getByRole("button", { name: "Mine means the same" }).click()
  await expect(status).toContainText("Marked as right")
  await next.click()

  await expect(page.getByText("Round complete")).toBeVisible()
  await expect(page.getByText("/ 5")).toBeVisible()
  await expect(page.getByRole("heading", { name: "You asked for help with" })).toBeVisible()
  await page.getByRole("button", { name: "Done" }).click()
  await expect(page.getByText(`5 of ${WRITE_SENTENCES.length}`)).toBeVisible()
})

for (const [who, options] of [
  ["a free reader", {}],
  ["a guest", { signedIn: false }],
  ["a lapsed subscriber", { subscription: { status: "canceled", plan_id: "pro", past_due_since: null } }],
] as const) {
  test(`${who} gets one free round, then the way to Pro`, async ({ page }) => {
    await setupMocks(page, options)
    await page.goto("/learn")
    const row = page.getByRole("link", { name: /Write it\s*Pro/ })
    await expect(row).toContainText("Your first 5 sentences are free")
    await row.click()
    const write = async (n: number) => {
      for (let i = 0; i < n; i++) {
        await page.getByRole("button", { name: "Show answer" }).click()
        await page.getByRole("button", { name: /^(Next|See results)$/ }).click()
      }
    }

    // Leaving partway keeps what's left instead of starting over or locking early.
    await write(2)
    await page.getByRole("button", { name: "End round" }).click()
    await expect(row).toContainText("3 free sentences left")
    await row.click()
    await expect(page.getByText("1 of 3")).toBeVisible()
    await write(3)
    await expect(page.getByText("That was your free round.")).toBeVisible()
    await expect(page.getByRole("button", { name: "Another round" })).toHaveCount(0)

    await page.goto("/learn/write")
    await expect(page.getByText("You've written your 5 free sentences.")).toBeVisible()
    await expect(page.getByLabel("Your translation")).toHaveCount(0)
    await page.getByRole("link", { name: "See Pro" }).click()
    await expect(page).toHaveURL(/\/upgrade$/)
    await expect(page.getByText("Every Write it sentence")).toBeVisible()
  })
}

test("the sentence on the Learn page is the one the round opens with", async ({ page }) => {
  await setupMocks(page, { subscription: PRO })
  await page.addInitScript(() => localStorage.setItem("lexalens-learn-written", JSON.stringify(["x"])))
  await page.goto("/learn")
  const row = page.getByRole("link", { name: /Write it/ })
  const teaser = await row.innerText()
  await row.click()
  const english = await page.getByTestId("write-english").innerText()
  expect(teaser).toContain(english)
})

test("a one-letter typo can be claimed with I was right", async ({ page }) => {
  await setupMocks(page, { subscription: PRO })
  const at = WRITE_SENTENCES.findIndex((s) => s.id === "ninos-en-cocina")
  await page.addInitScript((ids) => localStorage.setItem("lexalens-learn-written", JSON.stringify(ids)), WRITE_SENTENCES.slice(0, at).map((s) => s.id))
  const note = JSON.stringify({ problems: [{ kind: "grammar", what: "el" }], note: "Use en instead of el." })
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ choices: [{ message: { content: note } }] }) }),
  )
  await page.goto("/learn/write")
  const box = page.getByLabel("Your translation")
  await box.fill("Los ninos estan aqui, el la cocina")
  await page.keyboard.press("Enter")
  await expect(page.getByText("One thing to fix")).toBeVisible()
  await expect(page.getByRole("button", { name: "Mine means the same" })).toHaveCount(0)
  await page.getByRole("button", { name: "I was right" }).click()
  await expect(page.getByText("Marked as right")).toBeVisible()
})
