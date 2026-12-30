/** Chapters: each opens a fresh page, and turning past its last page shows a closing screen first. */
import { test, expect, type Page } from "@playwright/test"
import { CHAT_EDGE_FUNCTIONS_GLOB, setupMocks } from "../e2e-mocks/supabase-mock"

const chapter = (title: string, n: number) =>
  `${title}\n\n` +
  Array.from({ length: 60 }, (_, i) => `En la hora ${n}${i} el zorro corría por el bosque buscando a su hermano perdido.`).join(" ")
const BOOK = [chapter("LA SALIDA", 1), chapter("EL REGRESO", 2), chapter("LA CASA", 3)].join("\n\n")

async function openBook(page: Page) {
  await setupMocks(page, {
    subscription: { status: "active", plan_id: "pro", past_due_since: null },
    restTables: {
      reading_progress: [],
      // One word saved from the first chapter, one from another book.
      saved_words: [
        { id: "w1", word: "zorro", sentence: "En la hora 13 el zorro corría por el bosque buscando a su hermano perdido.", source_title: "El zorro" },
        { id: "w2", word: "gato", sentence: "El gato duerme.", source_title: "Otro libro" },
      ].map((w) => ({ user_id: "u", language: "spanish", meaning: "x", literal: null, created_at: "2024-01-01T00:00:00Z", ...w })),
      user_epubs: [
        {
          id: "b1", title: "El zorro", file_name: "z.epub", char_count: BOOK.length, body_text: BOOK,
          created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
        },
      ],
    },
  })
  await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) => {
    const user = (route.request().postDataJSON() as { messages: { role: string; content: string }[] }).messages.at(-1)!
    const words = user.content.split("TEXT:\n").at(-1)!.match(/\S+/g) ?? []
    return route.fulfill({
      json: { choices: [{ message: { role: "assistant", content: JSON.stringify(words.map((c) => ({ c, m: "x" }))) }, finish_reason: "stop" }] },
    })
  })
  await page.goto("/library", { waitUntil: "domcontentloaded" })
  await page.getByText("El zorro").first().click()
  await page.getByRole("button", { name: /reading/ }).click()
  await expect(page.locator("article [data-chunk]").first()).toBeVisible({ timeout: 20_000 })
}

const ending = (page: Page) => page.getByTestId("chapter-end")

async function pageNumber(page: Page) {
  return Number(await page.getByRole("button", { name: /^Go to page/ }).innerText())
}

async function readToEnding(page: Page) {
  let turns = 0
  while (!(await ending(page).isVisible())) {
    const before = await pageNumber(page)
    await page.getByRole("button", { name: "Next page" }).click()
    await expect
      .poll(async () => (await ending(page).isVisible()) || (await pageNumber(page)) === before + 1)
      .toBe(true)
    expect(++turns).toBeLessThan(40)
  }
}

for (const [name, viewport] of [["desktop", { width: 1280, height: 800 }], ["phone", { width: 390, height: 664 }]] as const) {
  test(`${name}: a chapter closes with its own screen, and the next opens a fresh page`, async ({ page }) => {
    test.setTimeout(90_000)
    await page.setViewportSize(viewport)
    await openBook(page)
    await expect(page.locator(".section-heading")).toHaveText("LA SALIDA")

    await readToEnding(page)

    await expect(ending(page)).toContainText("LA SALIDA")
    await expect(ending(page)).toContainText("840 words of Spanish read")
    await expect(ending(page)).toContainText("1 word saved along the way")
    await expect(ending(page)).toContainText("Next: EL REGRESO")
    await expect(ending(page)).toContainText("En la hora 20 el zorro")
    const fits = await ending(page).evaluate((el) => {
      const parts = [...el.querySelectorAll("p, h2, button")].map((e) => e.getBoundingClientRect())
      return Math.min(...parts.map((r) => r.top)) >= 0 && Math.max(...parts.map((r) => r.bottom)) <= innerHeight
    })
    expect(fits).toBe(true)

    // The reef is part-grown this far into the book, and clear of the words under it.
    const reef = ending(page).locator(".chapter-end__reef img")
    await expect(reef).toHaveAttribute("src", /chapter-[2-5]\.webp$/)
    const reefBox = (await reef.boundingBox())!
    expect(reefBox.y).toBeGreaterThanOrEqual(0)
    expect(reefBox.x).toBeGreaterThanOrEqual(0)
    expect(reefBox.y + reefBox.height).toBeLessThanOrEqual((await ending(page).getByText("End of chapter").boundingBox())!.y)

    // Back is the chapter's last page; forward again is the ending.
    await page.getByRole("button", { name: "Back to the last page" }).click()
    await expect(page.locator("article")).toBeVisible()
    const last = await pageNumber(page)
    await page.getByRole("button", { name: "Next page" }).click()
    await ending(page).getByRole("button", { name: /Keep reading/ }).click()
    await expect.poll(() => pageNumber(page)).toBe(last + 1)
    await expect(page.locator("article > *").first()).toHaveText("EL REGRESO")
    await expect(page.locator("article .article-drop-cap")).toHaveCount(1)

    // Turning back from the new chapter goes straight to the text.
    await page.getByRole("button", { name: "Previous page" }).click()
    await expect.poll(() => pageNumber(page)).toBe(last)
    await expect(ending(page)).toHaveCount(0)
  })
}

test("read mode gets the ending too, and back returns to the last step", async ({ page }) => {
  test.setTimeout(90_000)
  await openBook(page)
  await readToEnding(page)
  await page.getByRole("button", { name: "Back to the last page" }).click()
  await page.locator("button[aria-pressed]").nth(1).click()
  const sentence = page.locator("[data-testid=reading-surface] .text-balance")
  await expect(sentence).toBeVisible()
  let lastText = ""
  for (let i = 0; i < 60 && !(await ending(page).isVisible()); i++) {
    lastText = await sentence.innerText()
    await page.keyboard.press("ArrowRight")
    await page.waitForTimeout(60)
  }
  await expect(ending(page)).toBeVisible()
  await page.keyboard.press("ArrowLeft")
  await expect(sentence).toHaveText(lastText)
})

test("a new page comes in from the side it was turned from", async ({ page }) => {
  test.setTimeout(60_000)
  await page.addInitScript(() => {
    const seen: string[] = ((window as unknown as { turns: string[] }).turns = [])
    const animate = Element.prototype.animate
    Element.prototype.animate = function (frames, options) {
      const from = Array.isArray(frames) ? String((frames[0] as Keyframe | undefined)?.transform) : ""
      if (from.startsWith("translateX")) seen.push(from)
      return animate.call(this, frames, options)
    }
  })
  await openBook(page)
  const turns = () => page.evaluate(() => (window as unknown as { turns: string[] }).turns)
  expect(await turns()).toEqual([])
  await page.getByRole("button", { name: "Next page" }).click()
  await expect.poll(turns).toEqual(["translateX(28px)"])
  await page.getByRole("button", { name: "Previous page" }).click()
  await expect.poll(turns).toEqual(["translateX(28px)", "translateX(-28px)"])
})
