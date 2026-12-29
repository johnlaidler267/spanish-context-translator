/**
 * "Write it": help on a tapped phrase, the book comparison, and the AI second opinion on wording
 * the built-in check doesn't know (including when that call fails).
 */
import { test, expect } from "@playwright/test"
import { CHAT_EDGE_FUNCTIONS_GLOB, setupMocks } from "../e2e-mocks/supabase-mock"
import { englishOf, WRITE_SENTENCES } from "../../src/lib/learn/write-sentences"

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

  // 4. The AI says it doesn't: the reader gets a hint and fixes it, with the book's version held back.
  // The right word that isn't the book's gets a question at the end, not a mark.
  answer = reply(
    '{"problems": [{"kind": "grammar", "words": "Es", "fix": "Está", "hint": "How he feels right now takes the other verb."}], "note": "Use está here."}',
  )
  await box.fill("Es muy tranquilo y muy feliz")
  await page.keyboard.press("Enter")
  await expect(status).toContainText("One thing to fix")
  await expect(status).toContainText("How he feels right now takes the other verb.")
  await expect(page.getByTestId("write-marks").locator("mark")).toHaveText("Es")
  await expect(page.getByTestId("write-book")).toHaveCount(0)
  await expect(page.getByRole("button", { name: "Check again" })).toBeDisabled()
  await expect(box).toBeFocused()
  await box.fill("Está muy tranquilo y muy feliz")
  await expect(page.getByTestId("write-marks").locator("mark")).toHaveCount(0)
  await page.keyboard.press("Enter")
  await expect(status).toContainText("You fixed it")
  expect(asked).toHaveLength(2)
  answer = reply("Feliz is deeper; contento is pleased right now.")
  await page.getByRole("button", { name: "feliz or contento?" }).click()
  await expect(page.getByTestId("write-difference")).toHaveText("Feliz is deeper; contento is pleased right now.")
  await next.click()

  // 5. The AI can't be reached: the reader decides.
  answer = { ...reply(""), status: 500 }
  await box.fill("En casa Lucía empieza cocinar")
  await page.keyboard.press("Enter")
  await expect(status).toContainText("Not how the book says it")
  await expect(status).toContainText("We couldn't check this one fully")
  await expect(page.getByRole("button", { name: "Check again" })).toBeEnabled()
  // Every book phrase plus extra words leaves no phrase hint, but never an empty card.
  await box.fill("Hoy en casa Lucía empieza a cocinar")
  await page.keyboard.press("Enter")
  await expect(status).toContainText("The book doesn’t have the underlined words")
  await page.getByRole("button", { name: "I was right" }).click()
  await expect(status).toContainText("Marked as right")
  await next.click()

  await expect(page.getByText("Round complete")).toBeVisible()
  await expect(page.getByText("/ 5")).toBeVisible()
  await expect(page.getByRole("heading", { name: "You asked for help with" })).toBeVisible()
  // Enter starts another round, once the results have had a moment on screen.
  await page.waitForTimeout(500)
  await page.keyboard.press("Enter")
  await expect(page.getByText("1 of 5", { exact: true })).toBeVisible()
  await page.getByRole("button", { name: "End round" }).click()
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

test("giving up on a fix shows the book's version and the note, and it isn't counted", async ({ page }) => {
  await setupMocks(page, { subscription: PRO })
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) =>
    route.fulfill(
      reply('{"problems": [{"kind": "grammar", "words": "llegan", "fix": "llega", "hint": "Try llega."}], "note": "Familia is singular: llega."}'),
    ),
  )
  await page.goto("/learn/write")
  await page.getByLabel("Your translation").fill("La familia llegan a las ocho")
  await page.keyboard.press("Enter")
  // The hint had the answer in it, so it's replaced.
  const status = page.getByRole("status")
  await expect(status).toContainText("Look again at “llegan.”")
  await expect(status).not.toContainText("llega.")
  await page.getByRole("button", { name: "Show answer" }).click()
  await expect(status).toContainText("Here's how the book says it")
  await expect(status).toContainText("Familia is singular: llega.")
  await expect(page.getByTestId("write-book")).toHaveText("La familia llega a las ocho.")
  await expect(page.getByRole("button", { name: "I was right" })).toBeVisible()
})

test("a second device picks up where the first left off", async ({ page }) => {
  const [first, second, third, fourth] = WRITE_SENTENCES.map((s) => s.id)
  await setupMocks(page, { subscription: PRO })
  // The account knows the first two; this device did the third while signed out.
  const saved: { sentence_id: string }[] = []
  await page.route("**/rest/v1/written_sentences**", async (route) => {
    if (route.request().method() === "POST") {
      const body = route.request().postDataJSON() as { sentence_id: string }[] | { sentence_id: string }
      saved.push(...[body].flat())
      return route.fulfill({ status: 201, body: "" })
    }
    if (route.request().method() !== "GET") return route.fallback()
    // Slower than the page: it has to wait instead of opening with a finished sentence.
    await new Promise((r) => setTimeout(r, 600))
    return route.fulfill({ json: [{ sentence_id: first }, { sentence_id: second }] })
  })
  await page.addInitScript((id) => {
    if (!localStorage.getItem("lexalens-learn-written")) localStorage.setItem("lexalens-learn-written", JSON.stringify([id]))
  }, third)
  await page.goto("/learn/write")
  await expect(page.getByRole("status", { name: "Loading" })).toBeVisible()
  await expect(page.getByTestId("write-english")).toHaveText(englishOf(WRITE_SENTENCES[3]))
  await expect.poll(() => saved.map((r) => r.sentence_id)).toEqual([third])
  await page.getByRole("button", { name: "Show answer" }).click()
  await page.getByRole("button", { name: "Next" }).click()
  await expect.poll(() => saved.map((r) => r.sentence_id)).toEqual([third, fourth])
  await page.getByRole("button", { name: "End round" }).click()
  await expect(page.getByText(`4 of ${WRITE_SENTENCES.length}`)).toBeVisible()
})

test("a word the reader doesn't know can be shown on its own", async ({ page }) => {
  await setupMocks(page, { subscription: PRO })
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) =>
    route.request().method() === "OPTIONS"
      ? route.fallback()
      : route.fulfill(
          reply('{"problems": [{"kind": "spelling", "words": "arriva", "fix": "llega", "hint": "Arriva isn\'t a Spanish word."}], "note": "Use llega."}'),
        ),
  )
  await page.goto("/learn/write")
  const box = page.getByLabel("Your translation")
  const status = page.getByRole("status")

  // A phrase with no written nudge goes straight to its first letters.
  await page.getByRole("button", { name: "The family" }).click()
  await expect(status).toContainText("f______")
  await page.getByRole("button", { name: "The family" }).click()

  await box.fill("La familia arriva a las ocho")
  await page.keyboard.press("Enter")
  await expect(status).toContainText("“arriva” isn't a Spanish word.")
  await expect(status).not.toContainText("llega")
  await expect(page.getByText("Tap a phrase for help")).toBeVisible()
  await page.getByRole("button", { name: "Show me" }).click()
  await expect(status).toContainText("llega")
  await expect(page.getByTestId("write-book")).toHaveCount(0)
  await expect(box).toBeFocused()
  await box.fill("La familia llega a las ocho")
  await page.keyboard.press("Enter")
  await expect(status).toContainText("You fixed it")
})
