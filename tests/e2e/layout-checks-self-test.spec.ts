/**
 * Proves tests/e2e-mocks/layout-checks.ts actually catches broken layouts (so a green
 * ui-cleanliness run means "clean", not "the checker can't see anything"), and that it leaves
 * intentional patterns alone. Plain HTML, no app or mocks needed.
 */

import { test, expect } from "@playwright/test"
import { findLayoutProblems } from "../e2e-mocks/layout-checks"

test.use({ viewport: { width: 390, height: 700 } })

const page = (body: string) => `<!doctype html><html><body style="margin:0;font:16px/1.4 sans-serif">${body}</body></html>`

test("flags sideways page overflow", async ({ page: p }) => {
  await p.setContent(page(`<div style="width:600px">wide</div>`))
  expect((await findLayoutProblems(p)).join("\n")).toMatch(/page-overflow/)
})

test("flags text cut off by its own box (like a clipped wordmark)", async ({ page: p }) => {
  await p.setContent(page(`<h1 style="width:60px;overflow:hidden;white-space:nowrap">LexaLens</h1>`))
  expect((await findLayoutProblems(p)).join("\n")).toMatch(/clipped: <h1> "LexaLens"/)
})

test("flags text running off the edge of the screen", async ({ page: p }) => {
  await p.setContent(page(`<p style="margin-left:300px;white-space:nowrap">Try a short read today</p>`))
  expect((await findLayoutProblems(p)).join("\n")).toMatch(/offscreen|page-overflow/)
})

test("flags two controls on top of each other", async ({ page: p }) => {
  await p.setContent(
    page(`<div style="position:relative;height:60px">
      <button style="position:absolute;left:10px;top:10px;width:120px">Sign in</button>
      <button style="position:absolute;left:60px;top:12px;width:120px">Upgrade</button>
    </div>`),
  )
  expect((await findLayoutProblems(p)).join("\n")).toMatch(/overlap: <button> "Sign in" overlaps <button> "Upgrade"/)
})

test("leaves intentional patterns alone", async ({ page: p }) => {
  await p.setContent(
    page(`
      <p style="width:120px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">A very long book title that is truncated</p>
      <p style="width:120px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical">A long description that is clamped to two lines on purpose here</p>
      <div style="width:200px;overflow-x:auto;white-space:nowrap">A horizontal carousel of cards that scrolls sideways on purpose</div>
      <nav style="position:fixed;left:-300px;top:0;width:280px">Closed drawer menu</nav>
      <p style="width:200px">Una frase <span>que se parte en dos líneas</span> sin problema.</p>
      <span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)">Screen-reader only</span>
    `),
  )
  expect(await findLayoutProblems(p)).toEqual([])
})
