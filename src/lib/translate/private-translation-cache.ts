import { supabase } from "@/lib/supabase"
import { hasLargeUntranslatedStretch } from "@/lib/translate/chunk-reconcile"
import { hashSourceText, modelVersion } from "@/lib/translate/shared-translation-cache"
import type { ReconciledItem } from "@/lib/translate/types"

/**
 * Account-wide translation cache for a reader's own uploaded books (table:
 * `user_epub_translations`, see supabase/migrations/0043_user_epub_translations.sql): a page
 * translated on their phone is ready when they open the book on their computer.
 *
 * The private counterpart of shared-translation-cache.ts, which only ever holds Discover books.
 * Rows belong to one reader (`user_id` defaults to the signed-in user, and RLS hides everyone
 * else's), so there are no `pending` claims to coordinate. Best-effort in the same way: if the
 * table can't be read or written, the batch is just translated.
 */
export async function loadBatchWithPrivateCache(
  { epubId, targetLang }: { epubId: string; targetLang: string },
  sourceText: string,
  translate: (text: string) => Promise<ReconciledItem[]>,
): Promise<ReconciledItem[]> {
  let sourceHash: string
  let saved: ReconciledItem[] | null = null
  try {
    sourceHash = await hashSourceText(sourceText)
    const { data } = await supabase
      .from("user_epub_translations")
      .select("chunks")
      .eq("epub_id", epubId)
      .eq("source_hash", sourceHash)
      .eq("target_lang", targetLang)
      .eq("model_version", modelVersion())
      .maybeSingle()
    if (Array.isArray(data?.chunks)) saved = data.chunks as ReconciledItem[]
  } catch {
    return translate(sourceText)
  }
  if (saved) return saved

  const chunks = await translate(sourceText)
  // Never save a mostly untranslated reply: rows aren't overwritten, so it would stick.
  if (!hasLargeUntranslatedStretch(chunks)) {
    void supabase
      .from("user_epub_translations")
      .insert({
        epub_id: epubId,
        source_hash: sourceHash,
        target_lang: targetLang,
        model_version: modelVersion(),
        chunks,
      })
      // 23505: another of their devices saved the same piece first.
      .then(({ error }) => {
        if (error && error.code !== "23505") {
          console.warn("[book-translations] save failed:", error.message)
        }
      })
  }
  return chunks
}
