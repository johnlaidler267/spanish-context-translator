// Puts every screenshot from the UI cleanliness run on one image, for a quick by-eye check of
// whether the screens look intentional together. Run via `npm run ui:sheet` (which first runs
// tests/e2e/ui-cleanliness.spec.ts with UI_SHEET=1 to take the screenshots).
// Output: test-results/ui-contact-sheet.png

import { readdirSync, readFileSync, existsSync } from "node:fs"
import { join } from "node:path"
import { chromium } from "@playwright/test"

const dir = "test-results/ui-sheet"
const out = "test-results/ui-contact-sheet.png"
if (!existsSync(dir)) {
  console.error(`No screenshots in ${dir}. Run: npm run ui:sheet`)
  process.exit(1)
}
const files = readdirSync(dir).filter((f) => f.endsWith(".png")).sort()
const tile = (f) =>
  `<figure><img src="data:image/png;base64,${readFileSync(join(dir, f)).toString("base64")}"><figcaption>${f.replace(/\.png$/, "")}</figcaption></figure>`
const isDesktop = (f) => f.includes("-desktop")

const html = `<!doctype html><html><head><style>
  body { margin: 0; padding: 24px; background: #2b2b2b; font: 13px system-ui, sans-serif; color: #ddd; }
  h2 { margin: 8px 0 12px; font-weight: 600; }
  .grid { display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 28px; }
  figure { margin: 0; }
  img { display: block; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,.4); }
  .phone img { width: 260px; }
  .desktop img { width: 560px; }
  figcaption { margin-top: 6px; }
</style></head><body>
  <h2>Phone</h2><div class="grid phone">${files.filter((f) => !isDesktop(f)).map(tile).join("")}</div>
  <h2>Desktop</h2><div class="grid desktop">${files.filter(isDesktop).map(tile).join("")}</div>
</body></html>`

const browser = await chromium.launch(
  existsSync("/opt/pw-browsers/chromium") ? { executablePath: "/opt/pw-browsers/chromium" } : {},
)
const page = await browser.newPage({ viewport: { width: 2400, height: 1000 } })
await page.setContent(html)
await page.screenshot({ path: out, fullPage: true })
await browser.close()
console.log(`Contact sheet: ${out} (${files.length} screens)`)
