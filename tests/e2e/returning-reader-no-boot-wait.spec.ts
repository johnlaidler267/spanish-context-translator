/**
 * Opening or refreshing the site must not sit on "Preparing your read…" waiting for the plan
 * check when this device already knows the reader's plan. The check still runs behind the page.
 */

import { test, expect } from "../e2e-mocks/fixtures"
import type { Page } from "@playwright/test"

const PLAN_CHECK_DELAY_MS = 2500

async function slowPlanCheck(page: Page, rows: unknown[]) {
  await page.route("**/rest/v1/user_subscriptions**", async (route) => {
    await new Promise((r) => setTimeout(r, PLAN_CHECK_DELAY_MS))
    await route
      .fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(rows) })
      .catch(() => undefined) // page reloaded while this was held open
  })
}

const boot = (page: Page) => page.locator(".boot-screen")
const composer = (page: Page) => page.locator("textarea").first()

test("a refresh opens straight away while the plan check is still running", async ({ page }) => {
  await slowPlanCheck(page, [])
  await page.goto("/")
  // First time on this device: nothing known yet, so it does wait.
  await expect(boot(page)).toBeVisible()
  await expect(composer(page)).toBeVisible({ timeout: 10_000 })

  await page.reload()
  await expect(composer(page)).toBeVisible({ timeout: PLAN_CHECK_DELAY_MS - 1000 })
  await expect(boot(page)).toHaveCount(0)
})

test("a remembered lapsed plan does not nag someone who has since resubscribed", async ({ page, mockUser }) => {
  await page.addInitScript(
    (id) => localStorage.setItem(`lector.subscription-status.${id}`, "lapsed"),
    mockUser!.id,
  )
  await slowPlanCheck(page, [{ status: "active", plan_id: "pro", past_due_since: null }])
  await page.goto("/")
  await expect(composer(page)).toBeVisible()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect
    .poll(() => page.evaluate((id) => localStorage.getItem(`lector.subscription-status.${id}`), mockUser!.id))
    .toBe("active")
  await expect(page.getByRole("dialog")).toHaveCount(0)
})

test.describe("guest", () => {
  test.use({ mockOptions: { signedIn: false } })
  test("a guest never waits on a plan check", async ({ page }) => {
    await slowPlanCheck(page, [])
    await page.goto("/")
    await expect(page.locator("h1").first()).toBeVisible({ timeout: PLAN_CHECK_DELAY_MS - 500 })
    await expect(boot(page)).toHaveCount(0)
  })
})
