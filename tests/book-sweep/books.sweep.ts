import { readFileSync, writeFileSync } from "node:fs"
import { expect, it } from "vitest"
import { checkPage, checkSource, type Problem } from "./checks"
import { PRETEND_TRANSLATORS } from "./pretend-translators"
import { normalizeChunkingSource } from "@/lib/translate/chunk-reconcile"
import {
  buildSentencePages,
  pageSourceText,
  prepareSourceText,
  resolvePageSplitLimits,
  splitSourceIntoSentences,
} from "@/lib/translate/page-split"
import { stripStandaloneRomanChapterLines } from "@/lib/translate/roman-chapters"
import { chunkReplyToItems } from "@/lib/translate/translate-page"
import { BatchedPageTranslator } from "@/lib/translate/translation-batches"
import { reconciledItemsText } from "@/lib/translate/paragraph-blocks"
import type { ReconciledItem } from "@/lib/translate/types"

type Book = { title: string; body_text: string }
type SavedPage = { title: string; chunks: ReconciledItem[] }

const dir = process.env.SWEEP_DATA ?? "/tmp/sweep"
const load = <T>(name: string): T => JSON.parse(readFileSync(`${dir}/${name}.json`, "utf8")) as T

/** SWEEP_SHARD="0/4" checks every fourth book, so four runs can go side by side. */
const [shard = 0, shards = 1] = (process.env.SWEEP_SHARD ?? "0/1").split("/").map(Number)

type Found = Problem & { book: string; how: string; page: number }

it("sweeps every book", async () => {
  const found: Found[] = []
  let pagesChecked = 0
  for (const book of load<Book[]>("books").filter((_, i) => i % shards === shard)) {
    const text = prepareSourceText(book.body_text)
    checkSource(text).forEach((p) => found.push({ ...p, book: book.title, how: "source", page: 0 }))
    const sentences = splitSourceIntoSentences(text)
    for (const isMobile of [true, false]) {
      const pages = buildSentencePages(sentences, resolvePageSplitLimits(isMobile))
      for (const [how, cut] of Object.entries(PRETEND_TRANSLATORS)) {
        const translate = async (input: string) => {
          const { stripped, markers } = stripStandaloneRomanChapterLines(input)
          const canonical = normalizeChunkingSource(stripped)
          const rows = cut(canonical).map((c) => ({ c, m: "x" }))
          return chunkReplyToItems(JSON.stringify(rows), canonical, markers)
        }
        const translator = BatchedPageTranslator.create(sentences, pages, translate, translate)
        if (!translator) found.push({ kind: "batches don't line up with pages", detail: "", book: book.title, how, page: 0 })
        for (let i = 0; i < pages.length; i++) {
          const source = pageSourceText(pages[i]!)
          pagesChecked++
          try {
            const items = await (translator?.translatePage ?? translate)(source)
            for (const p of checkPage(items, source, i === 0)) found.push({ ...p, book: book.title, how, page: i + 1 })
          } catch (e) {
            found.push({ kind: `page failed: ${(e as Error).message.slice(0, 80)}`, detail: source.slice(0, 60), book: book.title, how, page: i + 1 })
          }
        }
      }
    }
  }
  if (shard === 0) load<SavedPage[]>("saved").forEach((row, i) => {
    pagesChecked++
    for (const p of checkPage(row.chunks, reconciledItemsText(row.chunks), false))
      found.push({ ...p, book: row.title, how: "real translation", page: i })
  })

  writeFileSync(`${dir}/report-${shard}.json`, JSON.stringify(found, null, 1))
  const kinds = Map.groupBy(found, (f) => f.kind)
  const lines = [...kinds].sort((a, b) => b[1].length - a[1].length).map(([kind, list]) => {
    const books = [...Map.groupBy(list, (f) => f.book)].sort((a, b) => b[1].length - a[1].length)
    const samples = [...new Map(list.map((f) => [f.detail, f])).values()].slice(0, 6)
    return `\n## ${kind}: ${list.length}\n${books.slice(0, 6).map(([b, l]) => `${b} ${l.length}`).join(", ")}\n${samples
      .map((s) => `  - [${s.book.slice(0, 12)} p${s.page}, ${s.how}] ${s.detail}`)
      .join("\n")}`
  })
  writeFileSync(`${dir}/report-${shard}.md`, `${pagesChecked} pages checked\n${lines.join("\n")}\n`)
  expect(pagesChecked).toBeGreaterThan(0)
  // Slips in a book's own text are listed in the report, but only display bugs fail the sweep.
  const display = found.filter((f) => f.how !== "source")
  expect(display.slice(0, 20), `${display.length} display problems; see ${dir}/report-${shard}.md`).toEqual([])
})
