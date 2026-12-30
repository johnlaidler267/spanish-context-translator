/**
 * Practice: fill-in-the-blank rounds over saved words. A missed word comes back at the end of
 * the round, the summary counts first-try answers, each answer saves the word's review
 * schedule, and a new round can be started from the summary.
 */

import { test, expect, type Page } from "@playwright/test"
import { CHAT_EDGE_FUNCTIONS_GLOB, mockRestTable, setupMocks } from "../e2e-mocks/supabase-mock"

type Row = Record<string, unknown>

const USER_ID = "00000000-0000-4000-8000-000000000001"
const WORDS: Row[] = [
  { word: "zorro", meaning: "fox", sentence: "El zorro corría por el bosque.", source_title: "Cuentos de la selva" },
  { word: "detuvo", meaning: "stopped", sentence: "De repente, se detuvo junto al río.", source_title: "Cuentos de la selva" },
  { word: "Adiós.", meaning: "Goodbye.", sentence: "Adiós.", source_title: null },
].map((w, i) => ({
  id: `word-${i + 1}`,
  user_id: USER_ID,
  language: "spanish",
  literal: null,
  created_at: `2026-01-0${i + 1}T00:00:00.000Z`,
  ...w,
}))
const ANSWER_BY_MEANING: Record<string, string> = { fox: "zorro", stopped: "detuvo", "Goodbye.": "adios" }

/** `saved_words` with the review columns: list and PATCH-by-id (records each update). */
async function mockSavedWords(page: Page, mode: "books" | null = "books") {
  // These rounds are about saved words alone; the default mixes common words in.
  if (mode) await page.addInitScript((m) => localStorage.setItem("lexalens-practice-mode", m), mode)
  const rows = WORDS.map((r) => ({ ...r }))
  const updates: Row[] = []
  await page.route("**/rest/v1/saved_words**", async (route) => {
    const req = route.request()
    if (req.method() === "PATCH") {
      const id = new URL(req.url()).searchParams.get("id")?.replace(/^eq\./, "")
      const body = req.postDataJSON() as Row
      updates.push({ id, ...body })
      Object.assign(rows.find((r) => r.id === id) ?? {}, body)
      return route.fulfill({ status: 204 })
    }
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(rows) })
  })
  return updates
}

/** The dictionary behind "Where X comes from": the same made-up entry for every word. */
async function mockWiktionary(page: Page, etymology = "Inherited from Latin exemplum (“example”). Cognate with English example.") {
  const extract = etymology && `\n== Spanish ==\n\n\n=== Etymology ===\n${etymology}\n\n\n=== Noun ===\nx\n`
  await page.route("https://en.wiktionary.org/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ query: { pages: [{ extract }] } }),
    }),
  )
}

async function currentAnswer(page: Page) {
  const meaning = (await page.getByTestId("practice-meaning").textContent())!.replace(/[“”]/g, "")
  return ANSWER_BY_MEANING[meaning]
}

test("practice a round: blanks in context, missed words come back, then start a new round", async ({ page }) => {
  await setupMocks(page)
  const updates = await mockSavedWords(page)

  await page.goto("/words")
  await page.getByRole("link", { name: "Practice", exact: true }).click()
  await expect(page).toHaveURL(/\/words\/practice$/)
  await expect(page.getByText("1 of 3")).toBeVisible({ timeout: 20_000 })
  await page.screenshot({ path: "test-results/practice-card.png" })

  // First card: answer right (no accents needed).
  const input = page.getByLabel("Your answer")
  await input.fill(await currentAnswer(page))
  await input.press("Enter")
  await expect(page.getByRole("status")).toContainText(/Correct|accents/)
  await page.screenshot({ path: "test-results/practice-correct.png" })
  await page.getByRole("button", { name: "Continue" }).click()

  // Second card: give up; it should come back at the end.
  await expect(page.getByText("2 of 3")).toBeVisible()
  const missed = await currentAnswer(page)
  await page.getByRole("button", { name: "Show answer" }).click()
  await expect(page.getByRole("status")).toContainText("The answer was")
  await expect(page.getByText("2 of 3")).toBeVisible()
  await page.screenshot({ path: "test-results/practice-missed.png" })
  await page.getByRole("button", { name: "Continue" }).click()

  // Enter checks the answer, and Enter again moves on.
  await expect(page.getByText("3 of 3")).toBeVisible()
  await input.fill(await currentAnswer(page))
  await input.press("Enter")
  await expect(page.getByRole("status")).toBeVisible()
  await page.keyboard.press("Enter")

  await expect(page.getByText("Once more")).toBeVisible()
  expect(await currentAnswer(page)).toBe(missed)
  await input.fill(missed)
  await input.press("Enter")
  await page.getByRole("button", { name: "Continue" }).click()

  await expect(page.getByText("Round complete")).toBeVisible()
  await expect(page.getByText("2 of 3 right on the first try.")).toBeVisible()
  // One fish per word, the missed one faded.
  await expect(page.getByTestId("word-fish").locator("img")).toHaveCount(3)
  await expect(page.getByTestId("word-fish").locator(".word-fish__missed")).toHaveCount(1)
  await page.screenshot({ path: "test-results/practice-summary.png" })

  // One saved schedule per word -- the retry doesn't reschedule it again.
  expect(updates).toHaveLength(3)
  expect(updates.filter((u) => u.review_stage === 1)).toHaveLength(2)
  expect(updates.filter((u) => u.review_stage === 0)).toHaveLength(1)

  await page.getByRole("button", { name: "Start a new round" }).click()
  await expect(page.getByText("1 of 3")).toBeVisible()
})

test("accent keys type the letter at the caret without taking focus off the answer", async ({ page }) => {
  await setupMocks(page)
  await mockSavedWords(page)

  await page.goto("/words/practice")
  await expect(page.getByText("1 of 3")).toBeVisible({ timeout: 20_000 })
  const input = page.getByLabel("Your answer")
  const keys = page.getByRole("group", { name: "Insert accented letter" })
  await expect(keys.getByRole("button")).toHaveText(["á", "é", "í", "ó", "ú", "ñ", "ü"])

  await input.pressSequentially("ni")
  await keys.getByRole("button", { name: "ñ" }).click()
  await expect(input).toHaveValue("niñ")
  await expect(input).toBeFocused()

  // Inserts where the caret is, not just at the end.
  await input.press("Home")
  await keys.getByRole("button", { name: "á" }).click()
  await input.pressSequentially("x")
  await expect(input).toHaveValue("áxniñ")
  await page.screenshot({ path: "test-results/practice-accent-keys.png" })

  // Gone once the answer is checked.
  await page.getByRole("button", { name: "Show answer" }).click()
  await expect(keys).toHaveCount(0)
})

test("Enter in an empty answer box shows the answer", async ({ page }) => {
  await setupMocks(page)
  await mockSavedWords(page)

  await page.goto("/words/practice")
  await expect(page.getByText("1 of 3")).toBeVisible({ timeout: 20_000 })
  const input = page.getByLabel("Your answer")
  await input.press("Enter")
  await expect(page.getByRole("status")).toContainText("The answer was")
  // And Enter again moves on, as usual.
  await page.keyboard.press("Enter")
  await expect(page.getByText("2 of 3")).toBeVisible()
})

test("on a phone, Done in an empty answer box shows the answer too", async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
  const page = await context.newPage()
  await setupMocks(page)
  await mockSavedWords(page)

  await page.goto("/words/practice")
  await expect(page.getByText("1 of 3")).toBeVisible({ timeout: 20_000 })
  await page.getByLabel("Your answer").press("Enter")
  await expect(page.getByRole("status")).toContainText("The answer was")
  await context.close()
})

test("a wrong answer can be marked right, explained, and the round ends with confetti", async ({ page }) => {
  await setupMocks(page)
  const updates = await mockSavedWords(page)
  await mockWiktionary(page)

  await page.goto("/words/practice")
  await expect(page.getByText("1 of 3")).toBeVisible({ timeout: 20_000 })
  const input = page.getByLabel("Your answer")

  // A slip of the keyboard: marked wrong, then overridden.
  const first = await currentAnswer(page)
  await input.fill("qqqq")
  await input.press("Enter")
  await expect(page.getByRole("status")).toContainText("The answer was")
  await page.getByRole("button", { name: "Explain" }).click()
  await expect(page.getByTestId("practice-explanation")).toContainText("From Latin exemplum (“example”). The English word “example” is a relative.")
  await expect(page.getByRole("link", { name: "Wiktionary" })).toHaveAttribute("href", /en\.wiktionary\.org\/wiki\/.+#Spanish$/)
  await page.getByRole("button", { name: "I was right" }).click()
  await expect(page.getByRole("status")).toContainText("Marked as right")
  await expect(page.getByRole("button", { name: "I was right" })).toHaveCount(0)
  await page.screenshot({ path: "test-results/practice-overridden.png" })
  // Enter still moves on after clicking around the feedback.
  await page.keyboard.press("Enter")

  for (const n of [2, 3]) {
    await expect(page.getByText(`${n} of 3`)).toBeVisible()
    await input.fill(await currentAnswer(page))
    await input.press("Enter")
    await page.getByRole("button", { name: "Continue" }).click()
  }

  // The overridden word didn't come back for a retry and counts as right first time.
  await expect(page.getByText("Round complete")).toBeVisible()
  await expect(page.getByText("3 of 3 right on the first try.")).toBeVisible()
  await expect(page.getByTestId("confetti")).toBeAttached()
  await page.waitForTimeout(400)
  await page.screenshot({ path: "test-results/practice-confetti.png" })

  // Its saved schedule is the overridden one (wrong first, then right).
  const firstId = WORDS.find((w) => ANSWER_BY_MEANING[w.meaning as string] === first)!.id
  const saved = updates.filter((u) => u.id === firstId)
  expect(saved).toHaveLength(2)
  expect(saved[1].review_stage).toBe(1)
})

test("Explain compares what you wrote with the answer, and a misfire still leaves the word's origin", async ({ page }) => {
  await setupMocks(page)
  await mockSavedWords(page)
  await mockWiktionary(page)
  const asked: Row[] = []
  let failing = false
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) => {
    if (failing) return route.fulfill({ status: 500, contentType: "application/json", body: "{}" })
    const { messages } = route.request().postDataJSON() as { messages: { role: string; content: string }[] }
    asked.push(JSON.parse(messages.find((m) => m.role === "user")!.content) as Row)
    const content = JSON.stringify({ same: false, slip: "", problem: "Perro means dog, not that.", difference: "" })
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ choices: [{ message: { role: "assistant", content } }] }),
    })
  })

  await page.goto("/words/practice")
  await expect(page.getByText("1 of 3")).toBeVisible({ timeout: 20_000 })
  const input = page.getByLabel("Your answer")
  const comparison = page.getByTestId("practice-comparison")

  const answer = await currentAnswer(page)
  await input.fill("perro")
  await input.press("Enter")
  await page.getByRole("button", { name: "Explain" }).click()
  await expect(comparison).toContainText("Why not perro?")
  await expect(comparison).toContainText("Perro means dog")
  await expect(page.getByTestId("practice-explanation")).toContainText("From Latin exemplum")
  expect(asked[0]).toMatchObject({ learner_answer: "perro" })
  expect((asked[0].expected_answer as string).toLowerCase().replace("ó", "o")).toBe(answer)
  await page.screenshot({ path: "test-results/practice-comparison.png" })
  await page.getByRole("button", { name: "Continue" }).click()

  // The comparison can't be reached: the origin shows on its own.
  await expect(page.getByText("2 of 3")).toBeVisible()
  failing = true
  await input.fill("perro")
  await input.press("Enter")
  await page.getByRole("button", { name: "Explain" }).click()
  await expect(page.getByTestId("practice-explanation")).toBeVisible()
  await expect(comparison).toHaveCount(0)
  await page.getByRole("button", { name: "Continue" }).click()

  // Nothing written: nothing to compare.
  await expect(page.getByText("3 of 3")).toBeVisible()
  failing = false
  await page.getByRole("button", { name: "Show answer" }).click()
  await page.getByRole("button", { name: "Explain" }).click()
  await expect(page.getByTestId("practice-explanation")).toBeVisible()
  await expect(comparison).toHaveCount(0)
  expect(asked).toHaveLength(1)
})

test("a common word with its own memory trick shows that, marked as made up, instead of an origin", async ({ page }) => {
  await setupMocks(page)
  await mockSavedWords(page)
  await mockWiktionary(page)
  const row = { ...WORDS[0], word: "sobrino", meaning: "nephew", sentence: "Mi sobrino vive en Madrid." }
  await page.route("**/rest/v1/saved_words**", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify([row]) }),
  )
  await page.goto("/words/practice")
  await page.getByRole("button", { name: "Show answer" }).click({ timeout: 20_000 })
  await page.getByRole("button", { name: "Explain" }).click()
  const trick = page.getByTestId("practice-trick")
  await expect(trick).toContainText("A trick to remember sobrino")
  await expect(trick).toContainText("So... Brie? No!")
  await expect(trick).toContainText("Just a memory trick, not the word's history.")
  await expect(page.getByTestId("practice-explanation")).toHaveCount(0)
  await page.screenshot({ path: "test-results/practice-trick.png", animations: "disabled" })
})

test("a phrase shows its literal words and how they get to the meaning", async ({ page }) => {
  await setupMocks(page)
  await mockSavedWords(page)
  const row = { ...WORDS[0], word: "hacer caso", meaning: "listen to", sentence: "Le tienes que hacer caso al médico." }
  await page.route("**/rest/v1/saved_words**", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify([row]) }),
  )
  await page.goto("/words/practice")
  await page.getByRole("button", { name: "Show answer" }).click({ timeout: 20_000 })
  await page.getByRole("button", { name: "Explain" }).click()
  const literal = page.getByTestId("practice-literal")
  await expect(literal).toContainText("hacer caso, word for word")
  await expect(literal).toContainText("“to make a matter of”")
  await expect(literal).toContainText("Treat what someone says as a matter that counts")
  await page.screenshot({ path: "test-results/practice-literal.png", animations: "disabled" })
})

test("the Words page groups words by source, and Practice these practices only that source", async ({ page }) => {
  await setupMocks(page)
  await mockSavedWords(page)
  // The author comes from the reader's library book with the same title.
  await mockRestTable(page, "user_epubs", [{ title: "Cuentos de la selva", author: "Horacio Quiroga" }])

  await page.goto("/words")
  const book = page.getByRole("region", { name: "Cuentos de la selva" })
  await expect(book.getByRole("heading")).toHaveText("Cuentos de la selvaHoracio Quiroga", { timeout: 20_000 })
  await expect(book.getByText("2 words")).toBeVisible({ timeout: 20_000 })
  await expect(book.getByRole("button", { name: /^zorro/ })).toBeVisible()
  await expect(page.getByRole("region", { name: "Other" }).getByRole("button", { name: /^Adiós/ })).toBeVisible()

  // Search narrows the groups, too.
  await page.getByLabel("Search saved words").fill("adios")
  await expect(page.getByRole("region", { name: "Cuentos de la selva" })).toHaveCount(0)
  await expect(page.getByRole("region", { name: "Other" })).toBeVisible()
  await page.getByLabel("Search saved words").fill("")

  // Any other sort is one flat list.
  await page.getByRole("group", { name: "Sort words" }).getByRole("button", { name: "A–Z" }).click()
  await expect(page.getByRole("region")).toHaveCount(0)
  await page.getByRole("group", { name: "Sort words" }).getByRole("button", { name: "By source" }).click()

  await book.getByRole("link", { name: "Practice these" }).click()
  await expect(page).toHaveURL(/\/words\/practice\?source=Cuentos/)
  await expect(page.getByText("Words from Cuentos de la selva")).toBeVisible()
  await expect(page.getByText("1 of 2")).toBeVisible({ timeout: 20_000 })
})

/** `common_word_reviews`, starting empty; returns what gets saved. */
async function mockCommonReviews(page: Page) {
  const saved: Row[] = []
  await page.route("**/rest/v1/common_word_reviews**", (route) => {
    if (route.request().method() === "GET") {
      return route.fulfill({ status: 200, contentType: "application/json", body: "[]" })
    }
    saved.push(route.request().postDataJSON() as Row)
    return route.fulfill({ status: 201 })
  })
  return saved
}

test("common words are mixed in with saved ones, and the switch picks which to practice", async ({ page }) => {
  await setupMocks(page)
  await mockSavedWords(page, null)
  const saved = await mockCommonReviews(page)

  await page.goto("/words/practice")
  await expect(page.getByText("1 of 10")).toBeVisible({ timeout: 20_000 })
  const modes = page.getByRole("group", { name: "What to practice" })
  await expect(modes.getByRole("button", { name: "Both" })).toHaveAttribute("aria-pressed", "true")

  // A phrase comes first. Another way of saying it is right too.
  const card = page.locator("form")
  await expect(card).toContainText("Common phrase")
  await expect(page.getByTestId("practice-meaning")).toHaveText("“I don't mind either way”")
  const input = page.getByLabel("Your answer")
  await page.screenshot({ path: "test-results/practice-common.png" })
  await input.fill("no me importa")
  await input.press("Enter")
  await expect(page.getByRole("status")).toContainText("“no me importa” works here too. This card is for me da igual, so you'll be asked for it again at the end.")
  // How the two differ shows on its own.
  await expect(page.getByTestId("practice-difference")).toContainText("no me importa or me da igual?No me importa can sound cold")
  await page.screenshot({ path: "test-results/practice-common-other.png" })
  await page.keyboard.press("Enter")

  // The rest of the round, missing everything: saved words take turns with common ones.
  for (let n = 2; n <= 10; n++) {
    await expect(page.getByText(`${n} of 10`)).toBeVisible()
    if (n === 2) await expect(card).not.toContainText("Common")
    if (n === 3) await expect(card).toContainText("Common word, in the top 500")
    await page.getByRole("button", { name: "Show answer" }).click()
    await page.keyboard.press("Enter")
  }
  // The one answered with another phrase comes back first, asking for this phrase in particular.
  await expect(page.getByTestId("practice-pointed")).toHaveText("This time, the phrase that starts m… d… i…")
  await page.screenshot({ path: "test-results/practice-common-pointed.png" })
  await input.fill("me da igual")
  await input.press("Enter")
  await expect(page.getByRole("status")).toContainText("Correct!")
  await page.keyboard.press("Enter")
  for (let n = 0; n < 9; n++) {
    await expect(page.getByText("Once more")).toBeVisible()
    await page.getByRole("button", { name: "Show answer" }).click()
    await page.keyboard.press("Enter")
  }
  await expect(page.getByText("1 of 10 right on the first try.")).toBeVisible()
  await expect(page.getByTestId("common-gaps")).toContainText("7 common words to work on")
  await page.screenshot({ path: "test-results/practice-common-summary.png", fullPage: true })

  expect(saved).toHaveLength(7)
  expect(new Set(saved.map((r) => r.word_id)).size).toBe(7)
  expect(saved[0]).toMatchObject({ user_id: USER_ID, language: "spanish", word_id: "me da igual", was_known: true, gave_other: true, review_stage: 1 })
  expect(saved[1]).toMatchObject({ was_known: false, review_stage: 0 })

  // Enter starts the next round, once the results have had a moment on screen.
  await page.waitForTimeout(500)
  await page.keyboard.press("Enter")
  await expect(page.getByText("1 of 10", { exact: true })).toBeVisible()

  // Only their own words, and the choice is remembered.
  await modes.getByRole("button", { name: "Your books" }).click()
  await expect(page.getByText("1 of 3")).toBeVisible()
  await page.reload()
  await expect(page.getByText("1 of 3")).toBeVisible({ timeout: 20_000 })
})

test("with nothing saved yet, Practice still has common words", async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
  const page = await context.newPage()
  await setupMocks(page)
  await mockRestTable(page, "saved_words", [])
  const saved = await mockCommonReviews(page)

  await page.goto("/words")
  await page.getByRole("link", { name: "Practice", exact: true }).click()
  await expect(page.getByText("1 of 10")).toBeVisible({ timeout: 20_000 })
  await expect(page.getByRole("group", { name: "What to practice" })).toHaveCount(0)

  // Knowing one puts it away for weeks.
  await page.getByLabel("Your answer").fill("me da igual")
  await page.getByLabel("Your answer").press("Enter")
  await expect(page.getByRole("status")).toContainText("Correct!")
  expect(saved[0]).toMatchObject({ word_id: "me da igual", was_known: true, review_stage: 5 })
  await context.close()
})
