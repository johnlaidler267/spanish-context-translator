import type { User } from "@supabase/supabase-js"
import { getReadingProgressEntry } from "@/lib/storage/reading-progress-storage"

/**
 * The words of the page each recent read was left on, so the landing page's opening effect can
 * show them the moment a Continue Reading card is tapped (see card-open-effect.tsx). This browser
 * only, and only ever a stand-in: the reader still opens on its own freshly worked-out page.
 */
export const RESUME_PAGE_STORAGE_KEY = "lexa-resume-pages"

/** The landing page shows fewer cards than this. */
const MAX_PAGES = 6
/** More than any screen shows; keeps one unbroken page of verse from filling storage. */
const MAX_CHARS = 4000

export type ResumePage = { text: string; pageIndex: number; topFillPaddingPx?: number }
type SavedPage = ResumePage & { key: string; sentenceIndex: number }

const keyFor = (user: User | null, contentId: string) => `${user?.id ?? "guest"}:${contentId}`

function readPages(): SavedPage[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(RESUME_PAGE_STORAGE_KEY) ?? "[]")
    return Array.isArray(parsed) ? (parsed as SavedPage[]) : []
  } catch {
    return []
  }
}

export function saveResumePage(
  user: User | null,
  contentId: string,
  sentenceIndex: number | undefined,
  page: ResumePage,
): void {
  if (sentenceIndex == null || !page.text) return
  const key = keyFor(user, contentId)
  const saved: SavedPage = { ...page, text: page.text.slice(0, MAX_CHARS), key, sentenceIndex }
  try {
    localStorage.setItem(
      RESUME_PAGE_STORAGE_KEY,
      JSON.stringify([saved, ...readPages().filter((p) => p.key !== key)].slice(0, MAX_PAGES)),
    )
  } catch {
    /* quota / private mode: the card opens without its words */
  }
}

/** Null when there's none, or when the reader has since moved on (e.g. on another device). */
export function getResumePage(user: User | null, contentId: string): ResumePage | null {
  const page = readPages().find((p) => p.key === keyFor(user, contentId))
  if (!page || typeof page.text !== "string") return null
  if (getReadingProgressEntry(user, contentId)?.sentenceIndex !== page.sentenceIndex) return null
  return { text: page.text, pageIndex: page.pageIndex, topFillPaddingPx: page.topFillPaddingPx }
}
