import { fileURLToPath } from "node:url"
import base from "../../playwright.config"

/** `npm run sweep:books:screens` -- opens every book for real; kept out of the normal browser tests. */
const root = fileURLToPath(new URL("../..", import.meta.url))

export default {
  ...base,
  webServer: { ...base.webServer, cwd: root },
  testDir: ".", testMatch: "*.screens.ts", workers: 4, retries: 0 }
