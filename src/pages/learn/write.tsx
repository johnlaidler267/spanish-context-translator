import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Link, useNavigate } from "react-router-dom"
import { Check } from "lucide-react"
import { Confetti } from "@/components/words/confetti"
import { InkText, inkWord } from "@/components/ink-text"
import { ThinkingMark } from "@/components/thinking-mark"
import { Button } from "@/components/ui/button"
import { DrillTopBar } from "@/components/learn/conjugation-answer"
import { LearnHeading, LearnPageShell } from "@/components/learn/learn-page-shell"
import { useHasFeature } from "@/hooks/use-has-feature"
import { loadWrittenSentences, markSentenceWritten } from "@/lib/learn/progress-storage"
import { askIfItWorks, askTheDifference, MAX_ANSWER_CHARS, type WriteVerdict } from "@/lib/learn/write-ai-check"
import { checkWriting, firstLetters, swapFromMarks, type MarkedWord, type Swap, type WriteCheck } from "@/lib/learn/write-check"
import { englishOf, pickWriteRound, quoteOf, WRITE_SENTENCES, type WritePhrase, type WriteSentence } from "@/lib/learn/write-sentences"
import { FREE_WRITE_IT_SENTENCES } from "@/lib/subscription/tiers"
import { cn } from "@/lib/utils"

const ACCENT_KEYS = ["á", "é", "í", "ó", "ú", "ñ"]

/** How far help went on a phrase: 1 the nudge, 2 its first letters, 3 the phrase itself. */
type HelpLevel = 1 | 2 | 3
type Done = { sentence: WriteSentence; right: boolean; helped: WritePhrase[] }

/** Write it is part of Pro, after a free round: then everyone else sees where to get more. */
export default function LearnWritePage() {
  const { has, isLoading } = useHasFeature("writeIt")
  // Counted once, on opening: the free round must not lock itself while it's being written.
  const [freeLeft] = useState(() => FREE_WRITE_IT_SENTENCES - loadWrittenSentences().length)
  if (has || (!isLoading && freeLeft > 0)) return <WriteRound size={has ? undefined : freeLeft} hasPro={has} />
  return (
    <LearnPageShell back={{ to: "/learn", label: "Learn" }}>
      {isLoading ? <ThinkingMark label="Loading" /> : <WriteLocked />}
    </LearnPageShell>
  )
}

/** A finished answer as the example: the comparison is the part worth paying for. */
function WriteLocked() {
  return (
    <div>
      <LearnHeading
        eyebrow="Escribe"
        title="Write it"
        lede="Read a line from a real book in English, write it in Spanish, and see what to fix."
      />
      <figure className="rounded-xl bg-card px-5 py-5">
        <figcaption className="text-sm text-muted-foreground">For example, about a tortilla</figcaption>
        <p className="mt-1 font-serif text-[1.5rem] font-medium leading-snug tracking-tight text-foreground">
          It isn&apos;t very pretty, but it&apos;s in one piece.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">You write</p>
        <p lang="es" translate="no" className="font-reading text-[1.4rem] leading-snug text-foreground">
          No es muy linda, pero está <mark className="write-mark--yours">entero</mark>
        </p>
        <p className="mt-4 border-t border-border pt-3 text-[0.95rem] text-foreground">
          <span className="font-semibold">One thing to fix.</span> Tortilla is feminine, so entero becomes entera. And linda
          is just as right as the book&apos;s bonita.
        </p>
      </figure>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <SeePro />
        <span className="text-sm text-muted-foreground">
          You&apos;ve written your {FREE_WRITE_IT_SENTENCES} free sentences. The rest are part of Pro.
        </span>
      </div>
    </div>
  )
}

function SeePro() {
  return (
    <Link
      to="/upgrade"
      className="inline-flex h-10 items-center rounded-full bg-primary px-7 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      See Pro
    </Link>
  )
}

/** Read an English sentence, write the Spanish, then see how the book put it. */
function WriteRound({ size, hasPro }: { size?: number; hasPro: boolean }) {
  const navigate = useNavigate()
  const [round, setRound] = useState(() => pickWriteRound(loadWrittenSentences(), size))
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState<Done[]>([])

  if (index >= round.length) {
    return (
      <LearnPageShell back={{ to: "/learn", label: "Learn" }}>
        <WriteResults
          done={done}
          hasPro={hasPro}
          onAgain={() => {
            setRound(pickWriteRound(loadWrittenSentences()))
            setIndex(0)
            setDone([])
          }}
          onDone={() => navigate("/learn")}
        />
      </LearnPageShell>
    )
  }

  const sentence = round[index]
  return (
    <LearnPageShell>
      <WriteCard
        key={sentence.id}
        sentence={sentence}
        position={index}
        total={round.length}
        onQuit={() => navigate("/learn")}
        onNext={(right, helped) => {
          markSentenceWritten(sentence.id)
          setDone((d) => [...d, { sentence, right, helped }])
          setIndex((i) => i + 1)
        }}
      />
    </LearnPageShell>
  )
}

function WriteCard({
  sentence,
  position,
  total,
  onQuit,
  onNext,
}: {
  sentence: WriteSentence
  position: number
  total: number
  onQuit: () => void
  onNext: (right: boolean, helped: WritePhrase[]) => void
}) {
  const [typed, setTyped] = useState("")
  const [help, setHelp] = useState<Record<number, HelpLevel>>({})
  const [open, setOpen] = useState<number | null>(null)
  // "shown": the reader asked for the answer instead of writing one.
  const [result, setResult] = useState<WriteCheck | "shown" | null>(null)
  const [verdict, setVerdict] = useState<WriteVerdict | "asking" | null>(null)
  const [claimed, setClaimed] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (result) nextRef.current?.focus({ preventScroll: true })
    else inputRef.current?.focus({ preventScroll: true })
  }, [result])

  const judged = typeof verdict === "object" ? verdict : null
  const matched = result != null && result !== "shown" && (result.kind === "same" || result.kind === "variant")
  const right = matched || judged?.works === true || claimed

  const check = () => {
    if (result || !typed.trim()) return
    const r = checkWriting(sentence, typed)
    setResult(r)
    if (r.kind === "same" || r.kind === "variant") return
    // The comparison shows straight away; this only adds whether the reader's own wording works too.
    setVerdict("asking")
    void askIfItWorks(sentence, typed).then(setVerdict)
  }

  const openHelp = (i: number) => {
    setOpen(open === i ? null : i)
    setHelp((h) => ({ ...h, [i]: h[i] ?? 1 }))
    inputRef.current?.focus({ preventScroll: true })
  }

  // Puts the letter where the caret is (replacing any selection) and keeps the caret after it.
  const insertLetter = (letter: string) => {
    const input = inputRef.current
    const start = input?.selectionStart ?? typed.length
    const end = input?.selectionEnd ?? typed.length
    flushSync(() => setTyped((typed.slice(0, start) + letter + typed.slice(end)).slice(0, MAX_ANSWER_CHARS)))
    input?.focus({ preventScroll: true })
    input?.setSelectionRange(start + letter.length, start + letter.length)
  }

  const helped = sentence.phrases.filter((_, i) => help[i])

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        check()
      }}
    >
      <DrillTopBar value={position / total} label={`${position + 1} of ${total}`} onClose={onQuit} closeLabel="End round" />
      <div className="pt-4 sm:pt-12">
        <p
          data-testid="write-english"
          className="text-pretty font-serif text-[1.7rem] font-medium leading-[1.3] tracking-tight text-foreground sm:text-[2.2rem]"
        >
          {sentence.phrases.map((p, i) => (
            <span key={i}>
              {i > 0 && " "}
              {p.nudge && !result ? (
                <button
                  type="button"
                  aria-expanded={open === i}
                  // Keep focus in the answer box so the phone keyboard stays open.
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => openHelp(i)}
                  className={cn("write-phrase", open === i ? "write-phrase--open" : help[i] && "write-phrase--used")}
                >
                  {p.en}
                </button>
              ) : (
                p.en
              )}
            </span>
          ))}
        </p>

        {result ? (
          <WriteResult
            sentence={sentence}
            result={result}
            verdict={verdict}
            right={right}
            claimed={claimed}
          />
        ) : (
          <>
            {open == null ? (
              <p className="mt-3 text-sm text-muted-foreground">Stuck? Tap a phrase for help.</p>
            ) : (
              <PhraseHelp
                phrase={sentence.phrases[open]}
                level={help[open] ?? 1}
                onMore={() => {
                  setHelp((h) => ({ ...h, [open]: Math.min((h[open] ?? 1) + 1, 3) as HelpLevel }))
                  inputRef.current?.focus({ preventScroll: true })
                }}
              />
            )}
            {/* The hidden copy sizes the box to its text, so a long answer wraps instead of scrolling away. */}
            <div className="mt-5 grid font-reading text-2xl leading-snug sm:mt-7">
              <span aria-hidden className="invisible col-start-1 row-start-1 whitespace-pre-wrap break-words border-b-2 px-0.5 py-2">
                {typed + " "}
              </span>
              <textarea
                ref={inputRef}
                aria-label="Your translation"
                value={typed}
                maxLength={MAX_ANSWER_CHARS}
                onChange={(e) => setTyped(e.target.value.replace(/\n/g, " "))}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" || e.nativeEvent.isComposing) return
                  e.preventDefault()
                  if (!e.repeat) check()
                }}
                rows={1}
                placeholder="Write it in Spanish"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="done"
                lang="es"
                className="col-start-1 row-start-1 w-full resize-none overflow-hidden rounded-none border-0 border-b-2 border-border bg-transparent px-0.5 py-2 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Insert accented letter">
              {ACCENT_KEYS.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  tabIndex={-1}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => insertLetter(letter)}
                  className="h-9 min-w-[2.25rem] rounded-md border border-border bg-card px-2 font-reading text-lg leading-none text-foreground transition-colors hover:bg-secondary"
                >
                  {letter}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          {result ? (
            <>
              <Button ref={nextRef} type="button" className="rounded-full px-7" onClick={() => onNext(right, helped)}>
                {position + 1 === total ? "See results" : "Next"}
              </Button>
              {result !== "shown" && !right && verdict !== "asking" && (
                <button type="button" onClick={() => setClaimed(true)} className="text-sm text-primary underline underline-offset-4">
                  {result.maybeTypo ? "I was right" : "Mine means the same"}
                </button>
              )}
            </>
          ) : (
            <>
              <Button type="submit" className="rounded-full px-7" disabled={!typed.trim()}>
                Check
              </Button>
              <button
                type="button"
                onClick={() => setResult("shown")}
                className="ml-auto text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Show answer
              </button>
            </>
          )}
        </div>
      </div>
    </form>
  )
}

function PhraseHelp({ phrase, level, onMore }: { phrase: WritePhrase; level: HelpLevel; onMore: () => void }) {
  return (
    <div role="status" className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1 rounded-xl bg-card px-4 py-3 sm:px-5">
      <div className="min-w-0 flex-1 basis-56 text-[0.95rem] text-foreground">
        {phrase.nudge}
        {level === 2 && (
          <span className="mt-1 flex flex-wrap gap-x-3 font-reading text-xl tracking-[0.12em]" aria-label="First letters">
            {firstLetters(phrase.es).map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </span>
        )}
        {level === 3 && (
          <span lang="es" translate="no" className="mt-1 block font-reading text-xl">
            {phrase.es.replace(/[.,;!?¡¿]/g, "")}
          </span>
        )}
      </div>
      {level < 3 && (
        <button
          type="button"
          onPointerDown={(e) => e.preventDefault()}
          onClick={onMore}
          className="min-h-[2.25rem] text-sm text-primary underline underline-offset-4"
        >
          {level === 1 ? "Show first letters" : "Show the phrase"}
        </button>
      )}
    </div>
  )
}

function headline(result: WriteCheck | "shown", verdict: WriteVerdict | "asking" | null, claimed: boolean): string {
  if (result === "shown") return "Here's how the book says it"
  if (result.kind === "same") return "Just like the book"
  if (result.kind === "variant" || (typeof verdict === "object" && verdict?.works)) return "That works too"
  if (claimed) return "Marked as right"
  if (typeof verdict === "object" && verdict) return "One thing to fix"
  return result.kind === "reordered" ? "Same words, different order" : "Here's what differs"
}

function WriteResult({
  sentence,
  result,
  verdict,
  right,
  claimed,
}: {
  sentence: WriteSentence
  result: WriteCheck | "shown"
  verdict: WriteVerdict | "asking" | null
  right: boolean
  claimed: boolean
}) {
  const judged = typeof verdict === "object" ? verdict : null
  // Once the wording is known to be fine, stop pointing at it.
  const marks = !right
  // The AI's one fix replaces the phrase notes; two sets of advice would compete.
  const notes = result !== "shown" && !right && !judged ? result.missed.filter((p) => p.nudge) : []
  const accepted = result !== "shown" && judged?.works ? swapFromMarks(result) : null
  const swaps = result === "shown" || verdict === "asking" ? [] : accepted ? [...result.swaps, accepted] : result.swaps
  return (
    <div className="mt-6 rounded-xl bg-card px-5 py-4 sm:mt-8">
      <div role="status">
        <p
          className={cn(
            "flex items-center gap-2 font-semibold",
            right ? "text-emerald-700 dark:text-emerald-300" : "text-foreground",
          )}
        >
          {right && <Check className="h-4 w-4 shrink-0" aria-hidden />}
          <InkText text={headline(result, verdict, claimed)} />
        </p>
        {result !== "shown" && result.accents && <p className="mt-1 text-sm text-muted-foreground">Just mind the accents.</p>}
        {result !== "shown" && result.misspelled.length > 0 && (
          <p className="mt-1 text-sm text-muted-foreground">
            Check the spelling:{" "}
            <span lang="es" translate="no" className="font-reading text-lg text-foreground">
              {result.misspelled.join(", ")}
            </span>
          </p>
        )}
        {judged?.note && !claimed && <p className="mt-1 text-[0.95rem] text-foreground"><InkText text={judged.note} startAt={2} /></p>}
        {verdict === "asking" && (
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <ThinkingMark className="-my-0.5 -ml-1" /> Checking if yours works too
          </p>
        )}
      </div>
      {result !== "shown" && (
        <>
          <p className="mt-4 text-sm text-muted-foreground">You wrote</p>
          <MarkedText words={result.yours} marks={marks} className="write-mark--yours" testId="write-yours" />
        </>
      )}
      <p className="mt-3 text-sm text-muted-foreground">
        From <span className="italic">{sentence.book}</span>
      </p>
      {result === "shown" ? (
        <p lang="es" translate="no" data-testid="write-book" className="font-reading text-[1.4rem] leading-snug text-foreground">
          <InkText text={quoteOf(sentence)} />
        </p>
      ) : (
        <MarkedText words={result.book} marks={marks} className="write-mark--book" testId="write-book" arrives />
      )}
      {swaps.length > 0 && <Differences sentence={sentence} swaps={swaps} />}
      {notes.length > 0 && (
        <ul className="mt-4 flex flex-col gap-1.5 border-t border-border pt-3 text-sm text-foreground">
          {notes.map((p) => (
            <li key={p.es}>
              <span className="text-muted-foreground">{p.en.replace(/[.,;!?]$/, "")}:</span> {p.nudge}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Longest wording to spell out in a link; past this it reads as two sentences side by side. */
const MAX_LABEL_CHARS = 24

function swapLabel({ yours, book }: Swap) {
  const es = (w: string) => (
    <span lang="es" translate="no" className="font-reading text-[1.05rem] italic">
      {w}
    </span>
  )
  if (!book) return <>Do I need {es(yours)}?</>
  if (yours.length > MAX_LABEL_CHARS || book.length > MAX_LABEL_CHARS) return <>How do the two compare?</>
  return (
    <>
      {es(yours)} or {es(book)}?
    </>
  )
}

/**
 * For the curious: how the reader's right wording compares with the book's. It stays a quiet
 * question under the line, never a mark on it, because nothing here is a mistake.
 */
function Differences({ sentence, swaps }: { sentence: WriteSentence; swaps: Swap[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Record<number, string | "asking" | "failed">>({})
  const ask = (i: number) => {
    setOpen(open === i && answers[i] !== "failed" ? null : i)
    if (answers[i] && answers[i] !== "failed") return
    setAnswers((a) => ({ ...a, [i]: "asking" }))
    void askTheDifference(sentence, swaps[i]).then((text) => setAnswers((a) => ({ ...a, [i]: text ?? "failed" })))
  }
  const answer = open == null ? undefined : answers[open]
  return (
    <div className="mt-2">
      <div className="flex flex-wrap gap-x-5">
        {swaps.map((s, i) => (
          <button
            key={i}
            type="button"
            aria-expanded={open === i}
            onClick={() => ask(i)}
            className={cn(
              "min-h-[2.25rem] text-sm underline decoration-dotted decoration-foreground/30 underline-offset-4 transition-colors hover:text-foreground",
              open === i ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {swapLabel(s)}
          </button>
        ))}
      </div>
      {answer && (
        <p role="status" data-testid="write-difference" className="text-[0.95rem] text-foreground">
          {answer === "asking" ? (
            <ThinkingMark label="Looking it up" className="-ml-1" />
          ) : answer === "failed" ? (
            "Couldn't look that up. Tap again to retry."
          ) : (
            <InkText text={answer} />
          )}
        </p>
      )}
    </div>
  )
}

function MarkedText({
  words,
  marks,
  className,
  testId,
  arrives,
}: {
  words: MarkedWord[]
  marks: boolean
  className: string
  testId: string
  /** Word by word on first showing: for text the reader hasn't seen, not their own. */
  arrives?: boolean
}) {
  return (
    <p lang="es" translate="no" data-testid={testId} className="break-words font-reading text-[1.4rem] leading-snug text-foreground">
      {words.map((w, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span {...(arrives ? inkWord(i) : {})}>{marks && w.mark ? <mark className={className}>{w.text}</mark> : w.text}</span>
        </span>
      ))}
    </p>
  )
}

function WriteResults({
  done,
  hasPro,
  onAgain,
  onDone,
}: {
  done: Done[]
  hasPro: boolean
  onAgain: () => void
  onDone: () => void
}) {
  const right = done.filter((d) => d.right).length
  const helped = done.flatMap((d) => d.helped)
  return (
    <div>
      {right === done.length && <Confetti />}
      <p className="text-label-2xs font-semibold uppercase tracking-[0.15em] text-accent">Round complete</p>
      <p className="mt-2 font-serif text-[4rem] font-medium leading-none tracking-tight text-foreground tabular-nums">
        {right}
        <span className="text-[0.4em] tracking-normal text-muted-foreground"> / {done.length}</span>
      </p>
      <ul className="mt-6 border-t border-border">
        {done.map(({ sentence, right }) => (
          <li key={sentence.id} className="flex items-baseline gap-3 border-b border-border py-3">
            <span className="w-4 shrink-0 self-center text-emerald-700 dark:text-emerald-300">
              {right && <Check className="h-4 w-4" aria-label="Right" />}
            </span>
            <span className="min-w-0">
              <span lang="es" translate="no" className="block font-reading text-lg leading-snug text-foreground">
                {quoteOf(sentence)}
              </span>
              <span className="text-sm text-muted-foreground">{englishOf(sentence)}</span>
            </span>
          </li>
        ))}
      </ul>
      {helped.length > 0 && (
        <section className="mt-8">
          <h2 className="font-serif text-xl text-foreground">You asked for help with</h2>
          <ul className="mt-2 flex flex-col gap-1">
            {helped.map((p, i) => (
              <li key={i} className="text-sm text-muted-foreground">
                <span lang="es" translate="no" className="mr-2 font-reading text-lg text-foreground">
                  {p.es.replace(/[.,;!?¡¿]/g, "")}
                </span>
                {p.en.replace(/[.,;!?]$/, "")}
              </li>
            ))}
          </ul>
        </section>
      )}
      {!hasPro && (
        <p className="mt-8 text-[0.95rem] text-foreground">
          That was your free round. Pro has {WRITE_SENTENCES.length - FREE_WRITE_IT_SENTENCES} more sentences, and whole books to
          read.
        </p>
      )}
      <div className={cn("flex flex-wrap items-center gap-3", hasPro ? "mt-8" : "mt-4")}>
        {hasPro ? (
          <Button className="rounded-full px-7" onClick={onAgain}>
            Another round
          </Button>
        ) : (
          <SeePro />
        )}
        <Button variant="ghost" onClick={onDone}>
          Done
        </Button>
      </div>
    </div>
  )
}
