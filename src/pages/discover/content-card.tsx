"use client"

import type { KeyboardEvent } from "react"
import { Pencil, Trash2 } from "lucide-react"
import { DiscoverCoverArt } from "@/components/discover/discover-cover-art"
import { DifficultyMark, normalizeDifficulty } from "@/components/discover/difficulty-mark"
import { contentTypeLabels } from "@/lib/discover/content-data"
import type { ContentItem } from "@/lib/discover/content-data"
import { cn } from "@/lib/utils"

interface ContentCardProps {
  content: ContentItem
  onClick: () => void
  /** Larger landscape treatment used by Discover's single featured spot. */
  featured?: boolean
  /** One-sentence pitch shown under the title of the featured card. */
  hook?: string
  /** The book's first lines, in its own language, shown beside the featured copy on wide screens. */
  opening?: string
  onDelete?: (id: string) => void
  /** Accessible name for the delete control -- defaults to "Delete <title>" (the curator's
   *  catalog delete); the Library passes "Remove <title> from your library" instead. */
  deleteLabel?: string
  onEdit?: () => void
  /** 1-100. Shown as a small pill on the cover (landing page's Continue Reading row). */
  progressPercent?: number | null
  /**
   * Skip lazy loading for this card's cover. For the handful of cards that are reliably
   * above the fold (the landing page's Continue Reading row), lazy loading only buys an
   * extra intersection-observer pass before the request starts -- which is visible as the
   * cover filling in a beat after the title.
   */
  eagerCover?: boolean
}

export function ContentCard({
  content,
  onClick,
  featured = false,
  hook,
  opening,
  onDelete,
  deleteLabel,
  onEdit,
  progressPercent,
  eagerCover = false,
}: ContentCardProps) {
  const difficulty = normalizeDifficulty(content.difficulty)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return
    event.preventDefault()
    onClick()
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      aria-label={`${content.title} by ${content.author}${hook ? `. ${hook}` : ""}`}
      className={cn("discover-card", featured && "discover-card--featured")}
    >
      <div className="discover-card__frame">
        <DiscoverCoverArt content={content} className="discover-card__art" eager={featured || eagerCover} />
        {!featured && <span className="discover-card__type">{contentTypeLabels[content.type]}</span>}
        {progressPercent != null && (
          <>
            <span className="discover-card__progress">{progressPercent}% read</span>
            {/* Only shown in the desktop Continue Reading row -- see .continue-reading__row in index.css. */}
            <span className="discover-card__progress-bar" aria-hidden>
              <span style={{ width: `${progressPercent}%` }} />
            </span>
          </>
        )}

        {(onEdit || onDelete) && (
          <div className="discover-card__tools">
            {onEdit && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  onEdit()
                }}
                aria-label={`Edit ${content.title}`}
              >
                <Pencil className="size-3.5" aria-hidden />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  onDelete(content.id)
                }}
                aria-label={deleteLabel ?? `Delete ${content.title}`}
              >
                <Trash2 className="size-3.5" aria-hidden />
              </button>
            )}
          </div>
        )}
      </div>

      <div className="discover-card__body">
        {featured && <p className="discover-card__eyebrow">Featured read</p>}
        <p className="discover-card__author">{content.author}</p>
        {progressPercent != null && (
          // Only shown in the mobile Continue Reading row -- see .continue-reading-mobile__row in index.css.
          <span className="discover-card__progress-inline">
            {progressPercent}%<span className="sr-only"> read</span>
          </span>
        )}
        <h3 className="discover-card__title">{content.title}</h3>
        {hook && <p className="discover-card__hook">{hook}</p>}
        <div className="discover-card__meta">
          <DifficultyMark level={difficulty} />
          <span className="discover-card__time">
            {featured ? `${content.wordCount.toLocaleString()} words · ` : ""}
            {content.estimatedTime}
          </span>
          {content.isPrivate && <span className="discover-card__time">· Private</span>}
        </div>
      </div>

      {opening && (
        <figure className="discover-card__opening">
          <figcaption>How it opens</figcaption>
          <blockquote lang={content.language.toLowerCase() === "french" ? "fr" : "es"}>{opening}</blockquote>
        </figure>
      )}
    </div>
  )
}
