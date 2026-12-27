import { mergeConfig } from "vite"
import base from "../../vite.config.js"

/** `npm run sweep:books` -- kept out of `npm run test` because it reads whole books. */
export default mergeConfig(
  { ...base, test: { ...base.test, include: undefined } },
  { test: { include: ["tests/book-sweep/*.sweep.ts"], testTimeout: 1_800_000 } },
)
