import type { ContentItem } from "@/lib/discover/content-data"

/**
 * Hand-picked titles for Discover's single "Featured for you" spot, each with a one-sentence
 * hook and the opening lines, quoted from the text itself. At most one per language; a learner only ever sees items in their own language.
 * To change what's featured, swap the entry here.
 */
const FEATURED_PICKS: Array<{ id: string; hook: string; opening: string }> = [
  {
    // Ventanilla 3 (Spanish)
    id: "b0000001-0000-4000-8000-000000000010",
    hook: "A bored tax clerk opens a tax return from next year and finds his own name, and his own handwriting, on it.",
    opening:
      "Me llamo Gil y trabajo en Hacienda. Ya lo sé. Nadie quiere ser amigo de alguien que trabaja en Hacienda.",
  },
  {
    // Arsène Lupin, gentleman-cambrioleur (French)
    id: "2e03bc67-c333-48a8-b8f3-0db5f1fca36b",
    hook: "A famous thief is hiding on an ocean liner, and any one of the passengers could be him.",
    opening: "L'étrange voyage! Il avait si bien commencé cependant!",
  },
]

export type FeaturedPick = { item: ContentItem; hook?: string; opening?: string }

/** The one title to feature. Falls back to the newest item, without the extras, if no pick is available. */
export function pickFeatured(items: ContentItem[]): FeaturedPick | null {
  for (const { id, hook, opening } of FEATURED_PICKS) {
    const item = items.find((candidate) => candidate.id === id)
    if (item) return { item, hook, opening }
  }
  return items.length > 0 ? { item: items[0] } : null
}
