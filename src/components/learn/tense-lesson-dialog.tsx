import { Fragment, useState } from "react"
import { CircleHelp, X } from "lucide-react"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { conjugate, drillPersons, personShort, TENSE_NAME, type Person, type TenseId } from "@/lib/learn/conjugation"
import { englishForm } from "@/lib/learn/english-forms"
import { buildForm, changesElsewhere, TENSE_LESSONS, verbsLikeIt, type StemChange, type TenseLesson } from "@/lib/learn/tense-lessons"
import { TensePicture } from "@/components/learn/tense-picture"
import { cn } from "@/lib/utils"

const LABEL = "text-label-2xs font-semibold uppercase tracking-[0.15em]"

type Props = {
  verb: string
  tense: TenseId
  person: Person
  /** Until the question is answered, the lesson shows its pieces but not the finished word. */
  answered: boolean
}

/** The tense over a drill question. Tapping it opens a mini lesson on it. */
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
  const answer = conjugate(verb, tense, asked)
  // Some persons share a form (yo and él hablaba), so it's the word that stays hidden, not just the person.
  const isHidden = (p: Person) => !answered && conjugate(verb, tense, p) === answer
  // Before answering, demonstrate on someone else and leave the asked form for the reader to build.
  const [person, setPerson] = useState<Person>(answered ? asked : persons.find((p) => !isHidden(p))!)
  const built = buildForm(verb, tense, person)
  const hidden = isHidden(person)
  const alike = verbsLikeIt(verb, tense, person)
  const dash = tense === "perfect" ? "" : "-"
  // "will be (state, location)" and "will do, will make" are too long for a label: first meaning only.
  const english = englishForm(verb, tense, person)
  const label = english?.split(/,| or | \(/)[0].replace(/!?$/, english.includes("!") ? "!" : "")

  return (
    <>
      <p className={cn(LABEL, "pr-8 text-accent")}>{TENSE_NAME[tense]}</p>
      <DialogTitle className="mt-1.5 text-balance pr-8 font-serif text-[1.7rem] font-medium leading-tight text-foreground">{lesson.title}</DialogTitle>
      <DialogDescription className="mt-1 text-[0.95rem]">{lesson.gist}</DialogDescription>

      <TensePicture tense={tense} label={label} />

      <div className="mt-4 border-t border-border pt-5">
        {built.irregular ? (
          <IrregularNote verb={verb} tense={tense} person={person} />
        ) : (
          <p className="text-sm text-muted-foreground">
            <Spanish text={built.how} />
            {changesElsewhere(verb, tense) && " This form is regular, but some of the others aren't."}
          </p>
        )}
        <div
          key={person}
          data-testid="lesson-build"
          className="mt-3 flex min-h-[3.5rem] flex-wrap items-center gap-x-2.5 gap-y-2 font-reading text-[1.55rem] leading-none"
        >
          {built.parts ? (
            built.parts.map((part, i) => (
              <Fragment key={part.kind}>
                {i > 0 && <Sign>+</Sign>}
                <span className={cn("rounded-lg px-3 py-2.5", part.kind === "verb" ? "bg-primary/10 text-primary" : "bg-accent/15 text-accent", i > 0 && "learn-ending")}>
                  {part.text}
                </span>
              </Fragment>
            ))
          ) : (
            <span className="rounded-lg bg-primary/10 px-3 py-2.5 text-primary">{verb}</span>
          )}
          <span className="flex items-center gap-x-2.5 whitespace-nowrap">
            <Sign>{built.parts ? "=" : "→"}</Sign>
            {hidden ? (
              <span className="font-sans text-base text-muted-foreground">your turn</span>
            ) : (
              <span className="learn-built font-medium text-primary">
                {built.parts
                  ? built.parts.map((part, i) => (
                      <span key={part.kind} className={part.kind === "who" ? "text-accent" : undefined}>
                        {i > 0 && tense === "perfect" && " "}
                        {part.text}
                      </span>
                    ))
                  : built.form}
              </span>
            )}
          </span>
        </div>

        {alike.length > 0 && (
          <p className="mt-3 text-sm text-muted-foreground">
            Others like it:{" "}
            {alike.map(([other, stem], i) => (
              <Fragment key={other}>
                {i > 0 && ", "}
                <span className="whitespace-nowrap font-reading text-base">
                  {other} → <span className="text-foreground">{stem}{dash}</span>
                </span>
              </Fragment>
            ))}
          </p>
        )}

        <div className="mt-4 grid grid-flow-col auto-cols-fr gap-1.5" role="group" aria-label="Pick who">
          {persons.map((p) => {
            const option = buildForm(verb, tense, p)
            return (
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
                <span className="font-reading text-[0.8rem] leading-none text-foreground min-[380px]:text-lg min-[380px]:leading-none">
                  {!option.parts && isHidden(p) ? "?" : option.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
        {lesson.also.text}: <i className="font-reading text-base text-foreground">{lesson.also.es}</i> {lesson.also.en}
      </p>
    </>
  )
}

/** What makes a form irregular, with the letters that change marked: ten[e]r -> ten[d]r-. */
export function IrregularNote({ verb, tense, person }: { verb: string; tense: TenseId; person: Person }) {
  const { change, how } = buildForm(verb, tense, person)
  return (
    <div data-testid="irregular-note">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="rounded-full bg-red-700/10 px-2.5 py-1 text-xs font-semibold text-red-700 dark:bg-red-300/15 dark:text-red-300">
          Irregular
        </span>
        {change && <ChangedStem change={change} dash={tense === "perfect" ? "" : "-"} />}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        <Spanish text={how} />
      </p>
    </div>
  )
}

function ChangedStem({ change: { from, to, dropped }, dash }: { change: StemChange; dash: string }) {
  // The letters that differ are whatever's left between the shared start and the shared end.
  let start = 0
  while (start < from.length && start < to.length && from[start] === to[start]) start++
  let end = 0
  while (end < from.length - start && end < to.length - start && from.at(-1 - end) === to.at(-1 - end)) end++
  const cut = (s: string) => [s.slice(0, start), s.slice(start, s.length - end), s.slice(s.length - end)]
  const [a, removed, b] = cut(from)
  const [c, added, d] = cut(to)
  return (
    <span className="whitespace-nowrap font-reading text-[1.4rem] leading-none text-foreground">
      {a}
      {removed && <del className="text-red-700 decoration-1 dark:text-red-300">{removed}</del>}
      {b}
      <span className="text-muted-foreground">{dropped}</span>
      <span className="mx-2 font-sans text-lg text-muted-foreground">→</span>
      {c}
      {added && <mark className="rounded bg-red-700/10 px-0.5 font-semibold text-red-700 dark:bg-red-300/15 dark:text-red-300">{added}</mark>}
      {d}
      {dash}
    </span>
  )
}

function Sign({ children }: { children: string }) {
  return <span className="font-sans text-lg text-muted-foreground">{children}</span>
}

/** Text with `_Spanish_` words in italics. */
function Spanish({ text }: { text: string }) {
  return text.split("_").map((part, i) =>
    i % 2 === 1 ? (
      <i key={i} className="font-reading text-base text-foreground">
        {part}
      </i>
    ) : (
      part
    ),
  )
}
