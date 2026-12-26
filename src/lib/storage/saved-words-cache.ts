/**
 * This device's copy of the reader's saved words and their practice progress, so the Words page
 * can show the list straight away on a refresh while the real one loads behind it. Per account
 * and learning language. Display only: the server copy always replaces it, and practice schedules
 * are never worked out from it.
 */
import type { SavedWordReviewRow, SavedWordRow } from "@/lib/db-types"

const PREFIX = "lexa.saved-words.v1."

type Kind = "words" | "reviews"

function cacheKey(kind: Kind, userId: string, language: string): string {
  return `${PREFIX}${kind}.${userId}.${language}`
}

function read<T>(kind: Kind, userId: string, language: string): T[] | null {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(cacheKey(kind, userId, language)) ?? "null")
    return Array.isArray(parsed) ? (parsed as T[]) : null
  } catch {
    return null
  }
}

function write(kind: Kind, userId: string, language: string, rows: unknown[]) {
  const key = cacheKey(kind, userId, language)
  try {
    localStorage.setItem(key, JSON.stringify(rows))
  } catch {
    // Storage full or blocked. Drop the old copy rather than keep showing an outdated one.
    try {
      localStorage.removeItem(key)
    } catch {
      /* storage unavailable */
    }
  }
}

export function readCachedWords(userId: string, language: string): SavedWordRow[] | null {
  return read<SavedWordRow>("words", userId, language)
}

export function writeCachedWords(userId: string, language: string, words: SavedWordRow[]) {
  write("words", userId, language, words)
}

export function readCachedReviews(userId: string, language: string): SavedWordReviewRow[] | null {
  return read<SavedWordReviewRow>("reviews", userId, language)
}

export function writeCachedReviews(userId: string, language: string, reviews: SavedWordReviewRow[]) {
  write("reviews", userId, language, reviews)
}

/** Forget every account's copy (sign-out), so the next person on this device can't see it. */
export function clearSavedWordsCache() {
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(PREFIX)) localStorage.removeItem(key)
    }
  } catch {
    /* storage unavailable */
  }
}
