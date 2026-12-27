/**
 * `npm run sweep:books:fetch` -- downloads what the sweep reads: every public Discover book, and the
 * translations readers' visits have already saved. Read-only, and only what a signed-out visitor can
 * see: the key below is the publishable one, which the live site sends to every browser.
 */
import { mkdirSync, writeFileSync } from "node:fs"

const url = process.env.SWEEP_SUPABASE_URL ?? "https://bbyckfgylazwxohqjhlf.supabase.co"
const key = process.env.SWEEP_SUPABASE_KEY ?? "sb_publishable_yo8poPt-rxCvxII6WCxtgg_jrC1XqGq"
const dir = process.env.SWEEP_DATA ?? "/tmp/sweep"

async function get(query) {
  const res = await fetch(`${url}/rest/v1/${query}`, { headers: { apikey: key }, signal: AbortSignal.timeout(60_000) })
  if (!res.ok) throw new Error(`${res.status} for ${query.slice(0, 80)}: ${(await res.text()).slice(0, 200)}`)
  return res.json()
}

/** The database has slow spells, so one slow answer shouldn't fail the night. */
async function getWithRetry(query) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await get(query)
    } catch (e) {
      if (attempt === 4) throw e
      await new Promise((resolve) => setTimeout(resolve, attempt * 5_000))
    }
  }
}

const list = await getWithRetry("discover_items?select=id,title&body_text=not.is.null&order=id")
const books = []
for (const { id } of list) {
  books.push(...(await getWithRetry(`discover_items?select=id,title,language,body_text&id=eq.${id}`)))
}

const titles = new Map(books.map((b) => [b.id, b.title]))
const saved = []
const PAGE = 100
for (let offset = 0; ; offset += PAGE) {
  const rows = await getWithRetry(
    `translation_cache?select=discover_item_id,chunks&status=eq.ready&order=id&limit=${PAGE}&offset=${offset}`,
  )
  for (const { discover_item_id, chunks } of rows) {
    if (Array.isArray(chunks) && titles.has(discover_item_id)) saved.push({ title: titles.get(discover_item_id), chunks })
  }
  if (rows.length < PAGE) break
}

if (books.length === 0) throw new Error("No books came back, so there is nothing to sweep.")
mkdirSync(dir, { recursive: true })
writeFileSync(`${dir}/books.json`, JSON.stringify(books))
writeFileSync(`${dir}/saved.json`, JSON.stringify(saved))
console.log(`${books.length} books and ${saved.length} saved translations in ${dir}`)
