/** Interest in paying is recorded: upgrade taps on a limit popup, plan taps, and checkout starts. */

import { test, expect, type Page } from "@playwright/test"
import { mockEdgeFunction, setupMocks } from "../e2e-mocks/supabase-mock"

function recordedEvents(page: Page): string[] {
  const events: string[] = []
  page.on("request", (request) => {
    if (request.method() === "POST" && request.url().includes("/rest/v1/landing_events")) {
      events.push((request.postDataJSON() as { event: string }).event)
    }
  })
  return events
}

async function tapUpgradeOnLimitPopup(page: Page) {
  await page.goto("/")
  await page.locator(".textarea-field").click()
  await page.locator("textarea").fill("Llovía sobre el puerto viejo. ".repeat(30))
  await page.getByRole("button", { name: "Start reading" }).click()
  await page.getByRole("alertdialog").getByRole("link", { name: "View upgrade options" }).click()
  await expect(page).toHaveURL(/\/upgrade$/)
}

test("free reader: limit popup, plan button, checkout", async ({ page }) => {
  await setupMocks(page)
  await mockEdgeFunction(page, "create-checkout-session", { url: "/upgrade?stripe", type: "checkout" })
  const events = recordedEvents(page)
  await tapUpgradeOnLimitPopup(page)
  await expect.poll(() => events).toEqual(["limit_upgrade_tapped"])
  await page.getByRole("button", { name: "Subscribe to Pro" }).click()
  await page.waitForURL(/\?stripe/)
  expect([...events].sort()).toEqual(["checkout_started", "limit_upgrade_tapped", "plan_tapped"])
})

test("guest: the plan button counts, but checkout hasn't started until they sign in", async ({ page }) => {
  await setupMocks(page, { signedIn: false })
  const events = recordedEvents(page)
  await tapUpgradeOnLimitPopup(page)
  await page.getByRole("button", { name: "Subscribe to Pro" }).click()
  await expect.poll(() => events).toContain("plan_tapped")
  expect(events).not.toContain("checkout_started")
})
