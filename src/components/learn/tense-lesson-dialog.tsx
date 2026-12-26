import { useState } from "react"
import { CircleHelp, X } from "lucide-react"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { drillPersons, personShort, TENSE_NAME, type Person, type TenseId } from "@/lib/learn/conjugation"
import { englishForm } from "@/lib/learn/english-forms"
import { buildForm, TENSE_LESSONS, type TenseLesson } from "@/lib/learn/tense-lessons"
import { cn } from "@/lib/utils"

const LABEL = "text-label-2xs font-semibold uppercase tracking-[0.15em]"

type Props = {
  verb: string
  tense: TenseId
  person: Person
  /** Until the question is answered, the lesson shows its pieces but not the finished word. */
  answered: boolean
}

/** The tense over a drill question. Tapping it opens a mini lesson, for tenses that have one. */
export function TenseLabel({
  open,
  onOpenChange,
  onClosed,
  ...question
}: Props & {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Where focus goes when the lesson closes. */
  onClosed: () => void
}) {
  const lesson = TENSE_LESSONS[question.tense]
  const name = TENSE_NAME[question.tense]
  if (!lesson) return <p className={cn(LABEL, "text-accent")}>{name}</p>
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        type="button"
        aria-label={`${name}: how this tense works`}
        className={cn(LABEL, "group -mx-2 -my-3 flex items-center gap-1.5 rounded-md px-2 py-3 text-accent")}
      >
        <span className="underline decoration-dotted decoration-1 underline-offset-4 group-hover:decoration-solid">{name}</span>
        <CircleHelp className="h-3.5 w-3.5" aria-hidden />
      </DialogTrigger>
      <DialogContent
        onOpenAutoFocus={(e) => {
          // Focus the popup itself, so it doesn't open with a ring around its first button.
          e.preventDefault()
          ;(e.currentTarget as HTMLElement).focus()
        }}
        onCloseAutoFocus={(e) => {
          e.preventDefault()
          onClosed()
        }}
        className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md grid-cols-[minmax(0,1fr)] gap-0 overflow-y-auto rounded-2xl p-5 font-sans focus:outline-none sm:rounded-2xl sm:p-7"
      >
        <LessonBody lesson={lesson} {...question} />
        <DialogClose
          aria-label="Close"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden />
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

function LessonBody({ lesson, verb, tense, person: asked, answered }: Props & { lesson: TenseLesson }) {
  const persons = drillPersons(tense)
  // Before answering, demonstrate on someone else and leave the asked form for the reader to build.
  const [person, setPerson] = useState<Person>(answered ? asked : persons.find((p) => p !== asked)!)
  const { stem, ending, irregular } = buildForm(verb, tense, person)
  const hidden = person === asked && !answered
  // "will be (state, location)" and "will do, will make" are too long for a label: first meaning only.
  const english = englishForm(verb, tense, person)?.split(/,| \(/)[0]

  return (
    <>
      <p className={cn(LABEL, "text-accent")}>{TENSE_NAME[tense]}</p>
      <DialogTitle className="mt-1.5 pr-8 font-serif text-[1.7rem] font-medium leading-tight text-foreground">{lesson.title}</DialogTitle>
      <DialogDescription className="mt-1 text-[0.95rem]">{lesson.gist}</DialogDescription>

      <FutureTimeline label={english} />

      <div className="mt-5 border-t border-border pt-5">
        <p className="text-sm text-muted-foreground">
          {irregular ? (
            <>
              <span className="font-medium text-foreground">Irregular:</span> <i className="font-reading text-base">{verb}</i> {irregular},
              giving <i className="font-reading text-base text-primary">{stem}-</i>. The endings stay the same.
            </>
          ) : (
            lesson.rule
          )}
        </p>
        <div
          key={person}
          data-testid="lesson-build"
          className="mt-3 flex min-h-[3.5rem] flex-wrap items-center gap-x-2.5 gap-y-2 font-reading text-[1.55rem] leading-none"
        >
          <span className="rounded-lg bg-primary/10 px-3 py-2.5 text-primary">{stem}</span>
          <Sign>+</Sign>
          <span className="learn-ending rounded-lg bg-accent/15 px-3 py-2.5 text-accent">{ending}</span>
          <span className="flex items-center gap-x-2.5 whitespace-nowrap">
            <Sign>=</Sign>
            {hidden ? (
              <span className="font-sans text-base text-muted-foreground">your turn</span>
            ) : (
              <span className="learn-built font-medium">
                <span className="text-primary">{stem}</span>
                <span className="text-accent">{ending}</span>
              </span>
            )}
          </span>
        </div>

        <div className="mt-4 grid grid-flow-col auto-cols-fr gap-1.5" role="group" aria-label="Pick who">
          {persons.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={p === person}
              onClick={() => setPerson(p)}
              className={cn(
                "flex min-w-0 flex-col items-center gap-1 rounded-lg border py-2 transition-colors",
                p === person ? "border-accent bg-accent/10" : "border-border hover:border-accent/50",
              )}
            >
              <span className="text-[0.65rem] leading-4 text-muted-foreground min-[380px]:text-xs">{personShort(tense, p)}</span>
              <span className="font-reading text-lg leading-none text-foreground">-{lesson.endings[p]}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
        {lesson.also.text}: <i className="font-reading text-base text-foreground">{lesson.also.es}</i> {lesson.also.en}
      </p>
    </>
  )
}

function Sign({ children }: { children: string }) {
  return <span className="font-sans text-lg text-muted-foreground">{children}</span>
}

/** Past, now, future on a line, with an arc from now to where the action happens. */
function FutureTimeline({ label }: { label?: string }) {
  return (
    <div className="mt-5">
      <svg viewBox="0 0 360 84" className="block w-full" role="img" aria-label={`Timeline: the action comes after now${label ? ` (${label})` : ""}`}>
        <path d="M8 62H352" className="stroke-border" strokeWidth="2" strokeLinecap="round" />
        <path d="M180 62H352" className="stroke-accent/40" strokeWidth="2" strokeLinecap="round" />
        <path d="M184 52C204 24 256 22 282 48" pathLength={1} className="learn-arc fill-none stroke-accent" strokeWidth="2" strokeLinecap="round" />
        <circle cx="180" cy="62" r="6" className="fill-background stroke-muted-foreground" strokeWidth="2" />
        <circle cx="288" cy="62" r="8" className="learn-dot fill-accent" />
        <text x="288" y="18" textAnchor="middle" className="fill-foreground text-[15px] font-medium">
          {label}
        </text>
      </svg>
      <div className="relative mt-1 h-4 text-xs text-muted-foreground" aria-hidden>
        <span className="absolute left-0">past</span>
        <span className="absolute left-1/2 -translate-x-1/2">now</span>
        <span className="absolute left-[80%] -translate-x-1/2">later</span>
      </div>
    </div>
  )
}
