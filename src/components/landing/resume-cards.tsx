"use client"

import type { ReactNode } from "react"
import { DiscoverCoverArt } from "@/components/discover/discover-cover-art"
import { LibraryCoverArt } from "@/components/library/library-card"
import { useTapOpen } from "@/hooks/use-tap-open"
import type { ContentItem } from "@/lib/discover/content-data"
import type { ContinueReadingItem } from "@/lib/discover/continue-reading"
import { formatTimeLeft } from "@/lib/reading/resume-line"
import type { LibraryEpub } from "@/lib/storage/epub-library"
import { cn } from "@/lib/utils"

interface ResumeCardsProps {
  /** Most recently read first. The first gets the wide card. */
  items: ContinueReadingItem[]
  /** The sentence the reader stopped on in the first item, when it's known. */
  resumeLine: string | null
  onContinue: (content: ContentItem, card: HTMLElement) => void
  onOpenLibraryBook: (book: LibraryEpub, card: HTMLElement) => Promise<void> | void
}

/** Landing page Continue Reading: the last book read as one wide card, the rest small beside it. */
export function ResumeCards({ items, resumeLine, onContinue, onOpenLibraryBook }: ResumeCardsProps) {
  const [lead, ...others] = items
  if (!lead) return null
  const open = (item: ContinueReadingItem) => (card: HTMLElement) =>
    item.kind === "discover" ? onContinue(item.content, card) : void onOpenLibraryBook(item.book, card)

  return (
    <div className="resume-cards">
      <ResumeCard key={itemId(lead)} item={lead} onOpen={open(lead)} lead resumeLine={resumeLine} />
      {others.length > 0 && (
        <div className="resume-cards__others">
          {others.map((item) => (
            <ResumeCard key={itemId(item)} item={item} onOpen={open(item)} />
          ))}
        </div>
      )}
    </div>
  )
}

function itemId(item: ContinueReadingItem): string {
  return item.kind === "discover" ? item.content.id : item.book.id
}

const LANG_CODES: Record<string, string> = { spanish: "es", french: "fr", english: "en" }

function ResumeCard({
  item,
  onOpen,
  lead = false,
  resumeLine,
}: {
  item: ContinueReadingItem
  onOpen: (card: HTMLElement) => void
  lead?: boolean
  resumeLine?: string | null
}) {
  const tapHandlers = useTapOpen(onOpen)
  const { title, author, language } = item.kind === "discover" ? item.content : item.book
  const timeLeft = item.minutesLeft != null ? formatTimeLeft(item.minutesLeft) : null

  return (
    <div
      role="button"
      tabIndex={0}
      {...tapHandlers}
      aria-label={[`Continue reading ${title}`, timeLeft].filter(Boolean).join(", ")}
      className={cn("discover-card resume-card", lead && "resume-card--lead", lead && !resumeLine && "resume-card--no-line")}
    >
      <div className="discover-card__frame">
        {item.kind === "discover" ? (
          <DiscoverCoverArt content={item.content} className="discover-card__art" eager />
        ) : (
          <LibraryCoverArt book={item.book} />
        )}
      </div>
      <div className="discover-card__body">
        <h3 className="discover-card__title">{title}</h3>
        {lead && author && <p className="discover-card__author">{author}</p>}
        {lead && resumeLine && (
          <p className="resume-card__line" lang={LANG_CODES[language?.toLowerCase() ?? ""]}>
            {resumeLine}
          </p>
        )}
        {timeLeft && (
          <div className="resume-card__left">
            {lead && (
              <span className="resume-card__bar" aria-hidden>
                <span style={{ width: `${item.percent ?? 0}%` }} />
              </span>
            )}
            <span>{timeLeft}</span>
          </div>
        )}
      </div>
    </div>
  )
}

/** Same boxes as the real cards, so nothing moves when they arrive. */
export function ResumeCardsSkeleton({ count }: { count: number }) {
  const card = (key: number, lead = false): ReactNode => (
    <div
      key={key}
      aria-hidden
      className={cn("discover-card discover-card--skeleton resume-card", lead && "resume-card--lead")}
    >
      <div className="discover-card__frame">
        <span className="discover-loading-shimmer block h-full w-full" />
      </div>
      <div className="discover-card__body">
        <span className="discover-loading-shimmer block h-3 w-3/5 shrink-0 rounded-full" />
        <span className="discover-loading-shimmer mt-2 block h-3 w-2/5 shrink-0 rounded-full" />
      </div>
    </div>
  )
  return (
    <div className="resume-cards">
      {card(0, true)}
      {count > 1 && (
        <div className="resume-cards__others">{Array.from({ length: count - 1 }, (_, i) => card(i + 1))}</div>
      )}
    </div>
  )
}
