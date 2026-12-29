/** Errors a visitor runs into are written to `client_errors`, with the real cause and window size. */
import { test, expect } from "@playwright/test"
import { CHAT_EDGE_FUNCTIONS_GLOB, recordedClientErrors, setupMocks } from "../e2e-mocks/supabase-mock"

const text = "El zorro corría por el bosque."

for (const signedIn of [false, true]) {
  test(`${signedIn ? "free" : "guest"}: a failed translation is recorded once`, async ({ page }) => {
    await setupMocks(page, { signedIn })
    await page.route(CHAT_EDGE_FUNCTIONS_GLOB, (route) =>
      route.fulfill({ status: 400, contentType: "application/json", body: JSON.stringify({ error: "upstream" }) }),
    )
    const errors = recordedClientErrors(page)
    await page.goto("/")
    await page.locator(".textarea-field").click()
    await page.locator("textarea").fill(text)
    await page.getByRole("button", { name: "Start reading" }).click()
    await expect(page.getByText("Translation failed")).toBeVisible({ timeout: 20_000 })
    await expect.poll(() => errors.length).toBe(1)
    expect(errors[0]).toMatchObject({
      kind: "shown",
      title: "Translation failed",
      message: "The translator hit a snag. Try again in a moment.",
      detail: expect.stringContaining("upstream"),
      path: "/",
      screen: "1280x720",
    })
    expect(JSON.stringify(errors)).not.toContain("zorro")
  })
}

test("an uncaught error in the page's code is recorded", async ({ page }) => {
  await setupMocks(page)
  const errors = recordedClientErrors(page)
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 20_000 })
  await page.evaluate(() => void setTimeout(() => { throw new Error("boom") }))
  await expect.poll(() => errors.map((e) => [e.kind, e.message])).toEqual([["script", "Uncaught Error: boom"]])
})
