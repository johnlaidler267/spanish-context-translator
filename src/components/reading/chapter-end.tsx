"use client"

import { useEffect, useMemo, useRef } from "react"
import { ArrowRight, Loader2 } from "lucide-react"
import { BackArrow } from "@/components/back-link"
import { MobileReadingEdgeTurn } from "@/components/reading/mobile-reading-edge-turn"
import { usePageTurnMotion } from "@/hooks/use-page-turn-motion"
import { useSavedWords } from "@/hooks/use-saved-words"
import { countSavedFrom } from "@/lib/saved-words"
import type { ChapterEnding } from "@/lib/reading/chapters"

/** The reef around Gil fills in through the book: [shown up to this percent, picture height at 600 wide]. */
const REEF_STAGES = [
  [14, 150],
  [29, 150],
  [44, 190],
  [61, 215],
  [79, 250],
  [100, 262],
] as const

interface ChapterEndProps {
  ending: ChapterEnding
  /** "Spanish": what the words were in. */
  languageLabel: string
  bookTitle: string | null
  percentThrough: number
  /** The chapter's source text, to tell which saved words came from it. */
  chapterText: string
  nextLoading: boolean
  onContinue: () => void
  onBack: () => void
}

/** The quiet page between two chapters: what was just read, and the next chapter's opening line. */
export function ChapterEnd({
  ending,
  languageLabel,
  bookTitle,
  percentThrough,
  chapterText,
  nextLoading,
  onContinue,
  onBack,
}: ChapterEndProps) {
  const ref = useRef<HTMLElement>(null)
  const { words: savedWords } = useSavedWords()
  const savedHere = useMemo(
    () => countSavedFrom(savedWords, chapterText, bookTitle),
    [savedWords, chapterText, bookTitle],
  )
  usePageTurnMotion(ref, ending.lastPage, 0, 1)
  const reefStage = Math.max(0, REEF_STAGES.findIndex(([upTo]) => percentThrough <= upTo))

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onContinue()
      else if (e.key === "ArrowLeft") onBack()
      else return
      e.preventDefault()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [onContinue, onBack])

  return (
    <section ref={ref} className="chapter-end" data-testid="chapter-end" aria-label="End of chapter">
      <div className="chapter-end__body">
        <div className="chapter-end__reef" aria-hidden>
          <img src={`/reef/chapter-${reefStage + 1}.webp`} alt="" width={600} height={REEF_STAGES[reefStage]![1]} />
          <div className="chapter-end__gil" />
        </div>
        <p className="chapter-end__eyebrow">End of chapter</p>
        {ending.title && <h2 className="chapter-end__title">{ending.title}</h2>}
        <svg className="chapter-end__flourish" viewBox="0 0 120 14" fill="none" aria-hidden>
          <path d="M4 7.6 C20 5.2 34 9.4 50 7.1" />
          <path d="M70 7.1 C86 9.4 100 5.2 116 7.6" />
          <path d="M60 2.6 L64.4 7.2 L60.2 11.6 L55.8 7 Z" />
        </svg>
        <p className="chapter-end__stat">
          <strong>{ending.words.toLocaleString("en-US")}</strong> words of {languageLabel} read
        </p>
        {savedHere > 0 && (
          <p className="chapter-end__detail">
            {savedHere} {savedHere === 1 ? "word" : "words"} saved along the way
          </p>
        )}
        {percentThrough > 0 && (
          <p className="chapter-end__detail">
            {percentThrough}% of the way through {bookTitle ? <cite>{bookTitle}</cite> : "the book"}
          </p>
        )}
      </div>

      <button type="button" className="chapter-end__next" onClick={onContinue} data-page-nav>
        <span className="chapter-end__eyebrow">{ending.next.title ? `Next: ${ending.next.title}` : "Next chapter"}</span>
        <span className="chapter-end__line" translate="no">
          {ending.next.firstLine}
        </span>
        <span className="chapter-end__go">
          Keep reading
          {nextLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ArrowRight className="h-4 w-4" aria-hidden />}
        </span>
      </button>

      <button type="button" className="back-link chapter-end__back" onClick={onBack} data-page-nav>
        <BackArrow />
        <span>Back to the last page</span>
      </button>

      <MobileReadingEdgeTurn enabled canGoPrevious canGoNext onPrevious={onBack} onNext={onContinue} />
    </section>
  )
}
