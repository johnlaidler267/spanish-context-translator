/**
 * How the phrase popup feels under a finger (lib/reading/popup-motion.ts): the phrase lights up in
 * the first frame after a touch, its popup grows out of it, and sliding to the next phrase carries
 * the popup across -- over a comma too -- instead of closing it and opening another.
 */

import { test, expect } from "@playwright/test"
import type { Page } from "@playwright/test"
import { setupMocks } from "../e2e-mocks/supabase-mock"

test.setTimeout(45_000)

const CHUNKS = [
  { c: "Primero", m: "first" },
  { c: "la casa", m: "the house, where she had lived since she was a girl", l: "the house" },
  { c: "vieja", m: "old" },
]

interface Frame {
  t: number
  popups: number
  meaning: string
  /** Painted card, as it looks this frame. */
  left: number
  width: number
  opacity: number
  /** Tint behind the first phrase. */
  tint: string
}

async function openReader(page: Page) {
  await setupMocks(page, { groqChatContent: JSON.stringify(CHUNKS) })
  await page.goto("/")
  await page.locator(".textarea-wrapper .textarea-field").tap()
  await page.locator("textarea:focus").fill("Primero, la casa vieja.")
  await page.getByRole("button", { name: "Start reading" }).tap()
  await expect(page.locator("article [data-chunk]")).toHaveCount(3, { timeout: 20_000 })
  await page.waitForTimeout(900) // page-enter animation
}

async function record(page: Page) {
  await page.evaluate(() => {
    const w = window as unknown as { frames: unknown[]; recording: boolean }
    w.frames = []
    w.recording = true
    const tick = (t: number) => {
      const popups = [...document.querySelectorAll<HTMLElement>("[data-popup]")].filter(
        (p) => getComputedStyle(p).opacity !== "0" || p.getAnimations().length > 0,
      )
      const p = popups[0]
      const card = (p?.firstElementChild ?? null) as HTMLElement | null
      const r = card?.getBoundingClientRect()
      const word = document.querySelector("article [data-chunk] .underline")!
      w.frames.push({
        t,
        popups: popups.length,
        meaning: p?.textContent ?? "",
        left: r?.left ?? 0,
        width: r?.width ?? 0,
        opacity: p ? Number(getComputedStyle(p).opacity) : 0,
        tint: getComputedStyle(word).backgroundColor,
      })
      if (w.recording) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}

const stop = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as { frames: Frame[]; recording: boolean }
    w.recording = false
    return w.frames
  }) as Promise<Frame[]>

async function finger(page: Page) {
  const cdp = await page.context().newCDPSession(page)
  const send = (type: string, touchPoints: { x: number; y: number }[]) =>
    cdp.send("Input.dispatchTouchEvent", { type: type as "touchStart", touchPoints })
  const at = async (i: number) => {
    const b = (await page.locator("article [data-chunk]").nth(i).boundingBox())!
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 }
  }
  return { send, at }
}

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

test("a touch lights the phrase at once and the popup grows out of it", async ({ page }) => {
  await openReader(page)
  const { send, at } = await finger(page)
  await record(page)
  await send("touchStart", [await at(0)])
  await page.waitForTimeout(400)
  const frames = await stop(page)
  await send("touchEnd", [])

  const open = frames.filter((f) => f.popups > 0)
  const settled = open.at(-1)!
  expect(settled.meaning).toContain("first")
  // Fully tinted from the popup's very first frame, not fading in behind it.
  expect(open[0].tint).toBe(settled.tint)
  // Starts smaller and fainter, ends at full size.
  expect(open[0].width).toBeLessThan(settled.width)
  expect(open[0].opacity).toBeLessThan(1)
  expect(settled.opacity).toBe(1)
  await expect(page.locator("[data-popup]")).toHaveCount(0)
})

test("sliding to the next phrase carries the popup across, comma included", async ({ page }) => {
  await openReader(page)
  const { send, at } = await finger(page)
  const [a, b] = [await at(0), await at(1)]
  await send("touchStart", [a])
  await page.waitForTimeout(300)
  await record(page)
  const steps = 12
  for (let i = 1; i <= steps; i++) {
    await send("touchMove", [{ x: a.x + ((b.x - a.x) * i) / steps, y: a.y + ((b.y - a.y) * i) / steps }])
    await page.waitForTimeout(16)
  }
  await page.waitForTimeout(400)
  const frames = await stop(page)
  await send("touchEnd", [])

  // Exactly one popup in every frame: never closed on the way over.
  expect(new Set(frames.map((f) => f.popups))).toEqual(new Set([1]))
  const settled = frames.at(-1)!
  expect(settled.meaning).toContain("the house")
  const narrow = frames[0].width
  expect(settled.width).toBeGreaterThan(narrow + 40)
  // The card passes through sizes in between rather than snapping to the new one.
  const between = frames.filter((f) => f.width > narrow + 3 && f.width < settled.width - 3)
  expect(between.length).toBeGreaterThan(0)
  // It never fades out: only the words change.
  expect(Math.min(...frames.map((f) => f.opacity))).toBe(1)
})

test("reduced motion: the popup is simply there", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await openReader(page)
  const { send, at } = await finger(page)
  await record(page)
  await send("touchStart", [await at(0)])
  await page.waitForTimeout(300)
  const open = (await stop(page)).filter((f) => f.popups > 0)
  await send("touchEnd", [])
  expect(new Set(open.map((f) => f.width)).size).toBe(1)
  expect(new Set(open.map((f) => f.opacity))).toEqual(new Set([1]))
})
