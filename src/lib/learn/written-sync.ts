/**
 * Shares the list of finished "Write it" sentences between a reader's devices, through the
 * `written_sentences` table (supabase/migrations/0046_written_sentences.sql).
 *
 * localStorage stays the copy the pages read. A sync adds what the account has to it, and gives the
 * account what only this device had, so progress from before there was an account isn't lost. It's
 * best-effort: when the network or database is down, the device's own list still works, and what it
 * gathered goes up with the next sync.
 */
import { useEffect, useState } from "react"
import type { User } from "@supabase/supabase-js"
import { useAuth } from "@/contexts/auth-context"
import { loadWrittenSentences, markSentenceWritten, saveWrittenSentences } from "@/lib/learn/progress-storage"
import { supabase } from "@/lib/supabase"

/** Whose list is in localStorage. Unset for a guest's. */
export const LEARN_WRITTEN_OWNER_KEY = "lexalens-learn-written-owner"

/** Going from Learn to Write it shouldn't ask again; coming back from another device should. */
const FRESH_MS = 60_000
/** Longest a page waits for the account's list before going ahead with the device's. */
const MAX_WAIT_MS = 2_500

let last: { userId: string; at: number; done: Promise<void> } | null = null

const hasAccount = (user: User | null): user is User => user != null && user.is_anonymous !== true

function readOwner(): string | null {
  try {
    return localStorage.getItem(LEARN_WRITTEN_OWNER_KEY)
  } catch {
    return null
  }
}

function writeOwner(userId: string) {
  try {
    localStorage.setItem(LEARN_WRITTEN_OWNER_KEY, userId)
  } catch {
    // Storage blocked: there's no local list to own either.
  }
}

async function pull(userId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from("written_sentences")
    .select("sentence_id")
    .eq("user_id", userId)
    .order("written_at", { ascending: true })
  if (error || !data) {
    console.warn("[write-it] sync failed:", error?.message)
    return false
  }
  const cloud = data.map((row) => row.sentence_id)
  const owner = readOwner()
  // Someone else's list from this device isn't this reader's progress.
  const local = owner == null || owner === userId ? loadWrittenSentences() : []
  const onlyHere = local.filter((id) => !cloud.includes(id))
  saveWrittenSentences([...cloud, ...onlyHere])
  writeOwner(userId)
  if (onlyHere.length > 0) {
    // A millisecond apart, so the account keeps their order too.
    const start = Date.now() - onlyHere.length
    await push(onlyHere.map((sentence_id, i) => ({ user_id: userId, sentence_id, written_at: new Date(start + i).toISOString() })))
  }
  return true
}

async function push(rows: { user_id: string; sentence_id: string; written_at: string }[]) {
  const { error } = await supabase.from("written_sentences").upsert(rows, { onConflict: "user_id,sentence_id" })
  if (error) console.warn("[write-it] sync failed:", error.message)
}

/** Brings this device's list and the account's together. Never rejects. */
export function syncWrittenSentences(user: User | null): Promise<void> {
  if (!hasAccount(user)) return Promise.resolve()
  if (last?.userId === user.id && Date.now() - last.at < FRESH_MS) return last.done
  const done = pull(user.id)
    .catch((e) => {
      console.warn("[write-it] sync failed:", e)
      return false
    })
    .then((ok) => {
      if (!ok && last?.done === done) last = null
    })
  last = { userId: user.id, at: Date.now(), done }
  return done
}

/** Marks a sentence done on this device, and on the account if there is one. */
export function recordWrittenSentence(user: User | null, id: string) {
  markSentenceWritten(id)
  if (!hasAccount(user)) return
  void push([{ user_id: user.id, sentence_id: id, written_at: new Date().toISOString() }]).catch((e) =>
    console.warn("[write-it] sync failed:", e),
  )
}

/**
 * The finished sentences, oldest first: this device's right away, then with the account's added.
 * `isReady` once the list can be relied on, for a page that has to pick sentences from it.
 */
export function useWrittenSentences(): { written: string[]; isReady: boolean } {
  const { user, isLoading } = useAuth()
  const [written, setWritten] = useState(loadWrittenSentences)
  const [readyFor, setReadyFor] = useState<string | null>(null)
  const waitsFor = hasAccount(user) ? user.id : null

  useEffect(() => {
    if (!waitsFor) return
    let live = true
    const settle = () => {
      if (!live) return
      setWritten(loadWrittenSentences())
      setReadyFor(waitsFor)
    }
    const timer = window.setTimeout(settle, MAX_WAIT_MS)
    void syncWrittenSentences(user).then(() => {
      window.clearTimeout(timer)
      settle()
    })
    return () => {
      live = false
      window.clearTimeout(timer)
    }
    // The id, not the object: auth hands out a new one on every token refresh.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waitsFor])

  return { written, isReady: !isLoading && readyFor === waitsFor }
}

/** Test-only. */
export function resetWrittenSync() {
  last = null
}
