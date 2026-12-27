import { Fragment, useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import { createPortal } from "react-dom"
import { Link } from "react-router-dom"
import { ArrowRight, Check, X } from "lucide-react"
import { useLandingShellNewChat } from "@/components/landing/landing-shell-layout"
import { DiscoverCoverArt } from "@/components/discover/discover-cover-art"
import { TensePicture } from "@/components/learn/tense-picture"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { ContentItem } from "@/lib/discover/content-data"
import { TENSE_NAME } from "@/lib/learn/conjugation"
import {
  challengeFor,
  loadTodaysResult,
  orderOptions,
  saveTodaysResult,
  type ChallengeOption,
  type DailyChallenge,
} from "@/lib/learn/daily-challenge"
import { recordChallengeEvent } from "@/lib/learn/daily-challenge-events"
import { loadTenseStats, recordTenseAnswer } from "@/lib/learn/progress-storage"
import { buildForm, TENSE_LESSONS } from "@/lib/learn/tense-lessons"
import { cn } from "@/lib/utils"

const LABEL = "text-label-2xs font-semibold uppercase tracking-[0.15em]"
const STEPS = ["The word", "The verb", "The sentence"] as const

/**
 * Today's challenge, behind a small calendar page in the top bar. `catalog` finds the book the
 * sentence is from, so finishing leads into reading it.
 */
export function DailyChallengeButton({ catalog, onRead }: { catalog: ContentItem[]; onRead: (book: ContentItem) => void }) {
  const { headerSlot } = useLandingShellNewChat()
  const [open, setOpen] = useState(false)
  const [today, setToday] = useState(() => new Date())
  const [result, setResult] = useState(() => loadTodaysResult(today))
  /** Finished in this opening of the popup: it celebrates then, but not when it's reopened. */
  const [justFinished, setJustFinished] = useState(false)
  if (!headerSlot) return null

  const challenge = challengeFor(today)
  const done = result != null
  const onOpenChange = (next: boolean) => {
    if (next) {
      // A tab left open overnight gets the new day's challenge.
      const now = new Date()
      setToday(now)
      setResult(loadTodaysResult(now))
      setJustFinished(false)
      recordChallengeEvent("opened", now)
    }
    setOpen(next)
  }

  return createPortal(
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        type="button"
        aria-label={done ? "Today's challenge, done" : "Today's challenge"}
        title="Today's challenge"
        className={cn("daily-button", !done && "daily-button--waiting")}
      >
        <CalendarPage day={today.getDate()} done={done} />
        {!done && (
          <span className="daily-button__label">
            <span className="max-md:hidden">Today&apos;s challenge</span>
            <span className="md:hidden">Today</span>
          </span>
        )}
      </DialogTrigger>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          ;(e.currentTarget as HTMLElement).focus()
        }}
        className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md grid-cols-[minmax(0,1fr)] gap-0 overflow-y-auto rounded-2xl p-5 font-sans focus:outline-none sm:rounded-2xl sm:p-7"
      >
        <Challenge
          key={challenge.id}
          challenge={challenge}
          date={today}
          result={result}
          celebrate={justFinished}
          onFinish={(right) => {
            saveTodaysResult(today, right)
            setResult(right)
            setJustFinished(true)
            recordChallengeEvent("finished", today, right)
          }}
          book={catalog.find((item) => item.id === challenge.book.id)}
          onRead={(book) => {
            setOpen(false)
            onRead(book)
          }}
        />
        <DialogClose
          aria-label="Close"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden />
        </DialogClose>
      </DialogContent>
    </Dialog>,
    headerSlot,
  )
}

/** A tear-off calendar page with today's date; a check takes the date's place once it's done.
 *  Drawn in .daily-button's colors (index.css). */
function CalendarPage({ day, done }: { day: number; done: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="daily-button__page" fill="none" aria-hidden>
      <path d="M4 8.5V6.6A2.1 2.1 0 0 1 6.1 4.5h11.8A2.1 2.1 0 0 1 20 6.6v1.9Z" className="daily-button__band" />
      <rect x="4" y="4.5" width="16" height="16.5" rx="2.1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 2.6v3M15.5 2.6v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {done ? (
        <path d="m8.6 14.8 2.4 2.4 4.4-4.8" className="stroke-accent" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <text x="12" y="17.9" textAnchor="middle" className="fill-current font-sans text-[8.5px] font-bold">
          {day}
        </text>
      )}
    </svg>
  )
}

function Challenge({
  challenge,
  date,
  result,
  celebrate,
  onFinish,
  book,
  onRead,
}: {
  challenge: DailyChallenge
  date: Date
  result: number | null
  celebrate: boolean
  onFinish: (right: number) => void
  book?: ContentItem
  onRead: (book: ContentItem) => void
}) {
  const [step, setStep] = useState(0)
  const [chosen, setChosen] = useState<ChallengeOption | null>(null)
  const [right, setRight] = useState(0)
  const nextRef = useRef<HTMLButtonElement>(null)
  const { word, verb, reading } = challenge

  // On a small phone the popup is scrolled down to its button by now. Each step starts at the
  // top, and so does the finish, or the stamp lands out of sight.
  const contentRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    contentRef.current?.parentElement?.scrollTo({ top: 0, behavior: "instant" })
  }, [step, result])

  if (result != null) {
    return (
      <div ref={contentRef}>
        <Finished challenge={challenge} date={date} right={result} celebrate={celebrate} book={book} onRead={onRead} />
      </div>
    )
  }

  const { question, options } = [
    { question: <>What does <Es>{word.text}</Es> mean here?</>, options: word.options },
    { question: <>What does <Es>{verb.text}</Es> tell you?</>, options: verb.options },
    { question: reading.question, options: reading.options },
  ][step]

  const choose = (option: ChallengeOption) => {
    setChosen(option)
    if (option.right) setRight((n) => n + 1)
    // Counts toward the Learn page's per-tense accuracy, which decides what drills lean on.
    if (step === 1) recordTenseAnswer(loadTenseStats(), verb.tense, option.right === true)
    requestAnimationFrame(() => {
      nextRef.current?.focus({ preventScroll: true })
      nextRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" })
    })
  }
  const next = () => {
    if (step === STEPS.length - 1) return onFinish(right)
    setStep(step + 1)
    setChosen(null)
  }

  return (
    <div ref={contentRef}>
      <div className="flex items-center gap-3 pr-9">
        <DialogTitle className={cn(LABEL, "text-accent")}>{STEPS[step]}</DialogTitle>
        <span className="flex gap-1" role="img" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
          {STEPS.map((name, i) => (
            <i key={name} className={cn("h-1 w-5 rounded-full", i <= step ? "bg-accent" : "bg-border")} />
          ))}
        </span>
      </div>
      <DialogDescription className="mt-4 text-[0.95rem]">{challenge.setup}</DialogDescription>
      <Sentence challenge={challenge} step={step} />

      <p className="mt-5 text-[0.98rem] font-medium text-foreground">{question}</p>
      <div className="mt-2.5 flex flex-col gap-2">
        {orderOptions(options, challenge.id + step).map((option) => {
          const isAnswer = chosen != null && option.right
          const isMiss = option === chosen && !option.right
          return (
            <button
              key={option.text}
              type="button"
              disabled={chosen != null}
              onClick={() => choose(option)}
              className={cn(
                "flex min-h-11 items-center justify-between gap-3 rounded-xl border px-4 py-2 text-left text-[0.98rem] text-foreground transition-colors",
                chosen == null && "border-border hover:border-primary",
                isAnswer && "border-emerald-600 text-emerald-700 dark:border-emerald-300 dark:text-emerald-300",
                isMiss && "border-red-600 text-red-700 dark:border-red-300 dark:text-red-300",
                chosen != null && !isAnswer && !isMiss && "border-border opacity-45",
              )}
            >
              {option.text}
              {isAnswer && <Check className="h-4 w-4 shrink-0" aria-hidden />}
              {isMiss && <X className="h-4 w-4 shrink-0" aria-hidden />}
            </button>
          )
        })}
      </div>

      {chosen && (
        <div role="status" className="mt-4 border-t border-border pt-4">
          {step === 0 && <p className="text-sm text-muted-foreground">{word.why}</p>}
          {step === 1 && <VerbLesson verb={verb} />}
          {step === 2 && <p className="text-[0.98rem] text-foreground">“{challenge.english}”</p>}
          <Button ref={nextRef} type="button" className="mt-4 w-full rounded-full" onClick={next}>
            {step === STEPS.length - 1 ? "Finish" : "Next"}
          </Button>
        </div>
      )}
    </div>
  )
}

/** The sentence, with the piece being asked about marked and the ones already done underlined. */
function Sentence({ challenge: { sentence, word, verb }, step }: { challenge: DailyChallenge; step: number }) {
  const marks = [word.text, verb.text]
  const pieces = sentence.split(new RegExp(`(${marks.join("|")})`))
  return (
    <p lang="es" className="mt-1.5 text-pretty font-reading text-[1.5rem] leading-snug text-foreground">
      {pieces.map((piece, i) => {
        const at = marks.indexOf(piece)
        if (at < 0) return piece
        return (
          <span
            key={i}
            className={cn(
              at === step && "rounded bg-accent/20 px-1 -mx-1 box-decoration-clone",
              at < step && "underline decoration-accent/60 decoration-dotted decoration-2 underline-offset-[5px]",
            )}
          >
            {piece}
          </span>
        )
      })}
    </p>
  )
}

/** The mini lesson: the tense's picture, then the ending that gave it away. */
function VerbLesson({ verb }: { verb: DailyChallenge["verb"] }) {
  const { parts, form } = buildForm(verb.verb, verb.tense, verb.person)
  return (
    <>
      <p className="font-serif text-xl font-medium leading-tight text-foreground">{TENSE_LESSONS[verb.tense].title}</p>
      <TensePicture tense={verb.tense} label={`${verb.who} ${verb.label}`} />
      <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-reading text-xl leading-none">
        {(parts ?? [{ kind: "verb", text: form }]).map((part) => (
          <span
            key={part.kind}
            className={cn("rounded-lg px-2.5 py-2", part.kind === "verb" ? "bg-primary/10 text-primary" : "bg-accent/15 text-accent")}
          >
            {part.text}
          </span>
        ))}
        <span className="font-sans text-sm text-muted-foreground">
          {verb.verb}, {TENSE_NAME[verb.tense].toLowerCase()}, “{verb.who}”
        </span>
      </p>
      <p className="mt-3 text-sm text-muted-foreground">{verb.why}</p>
    </>
  )
}

function Finished({
  challenge,
  date,
  right,
  celebrate,
  book,
  onRead,
}: {
  challenge: DailyChallenge
  date: Date
  right: number
  celebrate: boolean
  book?: ContentItem
  onRead: (book: ContentItem) => void
}) {
  const tense = challenge.verb.tense
  return (
    <div className={cn(celebrate && "daily-finish")}>
      <div className="flex flex-col items-center text-center">
        <CircledDate date={date} />
        <DialogTitle className="mt-3 text-balance font-serif text-[1.6rem] font-medium leading-tight text-foreground">
          You just read {challenge.book.author}.
        </DialogTitle>
        <p lang="es" className="mt-4 text-balance font-reading text-[1.35rem] leading-snug text-foreground">
          {challenge.sentence.split(" ").map((word, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              <span className="daily-ink" style={{ "--word": i } as CSSProperties}>{word}</span>
            </Fragment>
          ))}
        </p>
        <DialogDescription className="mt-2 text-balance text-[0.95rem]">{challenge.english}</DialogDescription>
      </div>

      <div className="mt-6 flex items-center gap-4 border-t border-border pt-5">
        {book && (
          <span className="block aspect-[2/3] w-16 shrink-0 overflow-hidden rounded-md">
            <DiscoverCoverArt content={book} className="h-full w-full object-cover" eager />
          </span>
        )}
        <span className="min-w-0">
          <span className="block font-serif text-lg font-medium leading-tight text-foreground">{challenge.book.title}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{challenge.next}</span>
        </span>
      </div>
      {book && (
        <Button type="button" className="mt-4 w-full rounded-full" onClick={() => onRead(book)}>
          Read the book <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
        </Button>
      )}
      <p className="mt-3.5 text-center text-sm text-muted-foreground">
        <Link to={`/learn/conjugation?tense=${tense}`} className="text-primary underline underline-offset-4">
          Practice the {TENSE_NAME[tense].toLowerCase()}
        </Link>
        <span aria-hidden> · </span>{right === STEPS.length ? "All three right" : `${right} of ${STEPS.length} right`}
      </p>
    </div>
  )
}

/** Today's date with a pen ring around it, the way you'd mark a day on a wall calendar. */
function CircledDate({ date }: { date: Date }) {
  return (
    <span className="daily-date" data-testid="daily-date">
      <span className="daily-date__month">{date.toLocaleDateString("en-US", { month: "long" })}</span>
      <span className="daily-date__day">{date.getDate()}</span>
      <svg viewBox="0 0 120 84" preserveAspectRatio="none" className="daily-date__ring" aria-hidden>
        <path
          pathLength={1}
          d="M78 6C48 -1 13 11 9 40 5 67 41 79 68 76 97 73 115 57 112 35 108 13 78 3 48 7"
        />
      </svg>
    </span>
  )
}

function Es({ children }: { children: string }) {
  return (
    <i lang="es" className="font-reading text-lg">
      {children}
    </i>
  )
}
