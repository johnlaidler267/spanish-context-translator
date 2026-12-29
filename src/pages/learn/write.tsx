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
import { useEnterForNextRound } from "@/hooks/use-enter-for-next-round"
import { loadWrittenSentences } from "@/lib/learn/progress-storage"
import { recordWrittenSentence, useWrittenSentences } from "@/lib/learn/written-sync"
import { useAuth } from "@/contexts/auth-context"
import { askIfItWorks, askTheDifference, MAX_ANSWER_CHARS, type WriteVerdict } from "@/lib/learn/write-ai-check"
import { checkWriting, firstLetters, swapFromMarks, wordsOf, type MarkedWord, type Swap, type WriteCheck } from "@/lib/learn/write-check"
import { englishOf, pickWriteRound, quoteOf, WRITE_SENTENCES, type WritePhrase, type WriteSentence } from "@/lib/learn/write-sentences"
import { FREE_WRITE_IT_SENTENCES } from "@/lib/subscription/tiers"
import { cn } from "@/lib/utils"

const ACCENT_KEYS = ["á", "é", "í", "ó", "ú", "ñ"]

/** How far help went on a phrase: 1 the nudge, 2 its first letters, 3 the phrase itself. */
type HelpLevel = 1 | 2 | 3
/** Without a nudge, help starts at the first letters. */
const firstHelp = (p: WritePhrase): HelpLevel => (p.nudge ? 1 : 2)
/** Names are the same in both languages, so there's nothing to help with. */
const hasHelp = (p: WritePhrase) => wordsOf(p.en).join(" ") !== wordsOf(p.es).join(" ")
/** An answer that was checked. A null verdict: the AI couldn't be reached, or wasn't needed. */
type Attempt = { text: string; check: WriteCheck; tries: number; verdict: WriteVerdict | "asking" | null }
type Done = { sentence: WriteSentence; right: boolean; helped: WritePhrase[] }

/** Write it is part of Pro, after a free round: then everyone else sees where to get more. */
export default function LearnWritePage() {
  const { has, isLoading } = useHasFeature("writeIt")
  // Wait for what was done on other devices, or the round would open with those sentences again.
  const { isReady } = useWrittenSentences()
  // Once a round is open it stays: a token refresh or a late plan check mustn't throw it away.
  const [opened, setOpened] = useState(false)
  const ready = isReady && !(isLoading && !has)
  const [waited] = useState(!ready)
  if (!opened && ready) setOpened(true)
  if (opened) return <WriteDoor hasPro={has} waited={waited} />
  return <WriteOpening />
}

/** The round's own layout with blanks for the words, so nothing moves when they arrive. */
function WriteOpening() {
  const navigate = useNavigate()
  return (
    <LearnPageShell>
      <DrillTopBar value={0} label="" onClose={() => navigate("/learn")} closeLabel="Back to Learn" />
      <div role="status" aria-label="Loading" className="pt-4 sm:pt-12">
        <span className="discover-loading-shimmer my-2 block h-7 w-4/5 rounded-full sm:h-8" />
        <span className="discover-loading-shimmer mt-4 block h-3.5 w-48 rounded-full sm:mt-6" />
        <div className="mt-5 h-[3.2rem] border-b-2 border-border sm:mt-7" />
      </div>
    </LearnPageShell>
  )
}

function WriteDoor({ hasPro, waited }: { hasPro: boolean; waited: boolean }) {
  // Counted once, on opening: the free round must not lock itself while it's being written.
  const [freeLeft] = useState(() => FREE_WRITE_IT_SENTENCES - loadWrittenSentences().length)
  if (hasPro || freeLeft > 0) return <WriteRound size={hasPro ? undefined : freeLeft} hasPro={hasPro} waited={waited} />
  return (
    <LearnPageShell back={{ to: "/learn", label: "Learn" }}>
      <WriteLocked />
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
          <span className="font-semibold">One thing to fix.</span> Tortilla is feminine, so check that last word. And linda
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
function WriteRound({ size, hasPro, waited }: { size?: number; hasPro: boolean; waited: boolean }) {
  const navigate = useNavigate()
  const { user } = useAuth()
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
    // After the blanks, the words just fill in: fading the whole page in a second time would flash.
    <LearnPageShell className={cn(waited && "animate-none")}>
      <WriteCard
        key={sentence.id}
        sentence={sentence}
        position={index}
        total={round.length}
        onQuit={() => navigate("/learn")}
        onNext={(right, helped) => {
          recordWrittenSentence(user, sentence.id)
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
  // An answer that isn't right yet. The reader keeps editing it, with the book's version held back.
  const [attempt, setAttempt] = useState<Attempt | null>(null)
  // The end of the sentence: right, or they asked to see it. "shown": without having written one.
  const [result, setResult] = useState<WriteCheck | "shown" | null>(null)
  const [claimed, setClaimed] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  /** Goes up when an answer is settled, so a late AI reply can't reopen or change it. */
  const askedRef = useRef(0)

  useEffect(() => {
    if (result) nextRef.current?.focus({ preventScroll: true })
    else inputRef.current?.focus({ preventScroll: true })
  }, [result])

  const asking = attempt?.verdict === "asking"
  const verdict = attempt && attempt.verdict !== "asking" ? attempt.verdict : null
  const matched = result != null && result !== "shown" && (result.kind === "same" || result.kind === "variant")
  const right = matched || verdict?.works === true || claimed

  // Checking the same words again would only get the same answer, unless the AI never gave one.
  const unchanged = attempt?.verdict != null && typed.trim() === attempt.text.trim()

  const check = () => {
    if (result || asking || !typed.trim() || unchanged) return
    const r = checkWriting(sentence, typed)
    const tries = (attempt?.tries ?? 0) + 1
    setOpen(null)
    if (r.kind === "same" || r.kind === "variant") {
      setAttempt((a) => a && { ...a, tries, verdict: null })
      setResult(r)
      return
    }
    setAttempt({ text: typed, check: r, tries, verdict: "asking" })
    const asked = ++askedRef.current
    void askIfItWorks(sentence, typed).then((v) => {
      if (asked !== askedRef.current) return
      setAttempt({ text: typed, check: r, tries, verdict: v })
      if (v?.works) setResult(r)
      else inputRef.current?.focus({ preventScroll: true })
    })
  }

  /** Ends the sentence and shows the book's, next to the last answer that was checked. */
  const reveal = () => {
    askedRef.current++
    if (asking) setAttempt((a) => a && { ...a, verdict: null })
    setResult(attempt?.check ?? "shown")
  }

  const openHelp = (i: number) => {
    setOpen(open === i ? null : i)
    setHelp((h) => ({ ...h, [i]: h[i] ?? firstHelp(sentence.phrases[i]) }))
    inputRef.current?.focus({ preventScroll: true })
  }

  /** A word they asked to see goes in the round's "asked for help with" list, as its phrase. */
  const countAsHelp = (es: string) => {
    const shown = wordsOf(es)
    const i = sentence.phrases.findIndex((p) => hasHelp(p) && wordsOf(p.es).some((w) => shown.includes(w)))
    if (i >= 0) setHelp((h) => ({ ...h, [i]: h[i] ?? firstHelp(sentence.phrases[i]) }))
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
  const toFix = attempt && !asking ? marksIn(typed, wordsToFix(attempt.check, verdict)) : null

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
              {hasHelp(p) && !result ? (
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
            fixed={(attempt?.tries ?? 1) > 1}
          />
        ) : (
          <>
            {attempt && <FixCard key={attempt.tries} attempt={attempt} onShow={countAsHelp} />}
            {open == null ? (
              !asking && <p className="mt-3 text-sm text-muted-foreground">Stuck? Tap a phrase for help.</p>
            ) : (
              <PhraseHelp
                phrase={sentence.phrases[open]}
                level={help[open] ?? firstHelp(sentence.phrases[open])}
                onMore={() => {
                  setHelp((h) => ({ ...h, [open]: Math.min((h[open] ?? 1) + 1, 3) as HelpLevel }))
                  inputRef.current?.focus({ preventScroll: true })
                }}
              />
            )}
            {/* The copy underneath sizes the box to its text, so a long answer wraps instead of scrolling
                away. Its own text is see-through; only the marks under words to fix show. */}
            <div className="mt-5 grid font-reading text-2xl leading-snug sm:mt-7">
              <span
                aria-hidden
                data-testid="write-marks"
                className="col-start-1 row-start-1 whitespace-pre-wrap break-words border-b-2 border-transparent px-0.5 py-2 text-transparent"
              >
                {typed.split(/(\s+)/).map((w, i) =>
                  toFix?.has(i) ? (
                    <mark key={i} className="write-mark--live">
                      {w}
                    </mark>
                  ) : (
                    w
                  ),
                )}{" "}
              </span>
              <textarea
                ref={inputRef}
                aria-label="Your translation"
                value={typed}
                readOnly={asking}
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
              {result !== "shown" && !right && <IWasRight onClick={() => setClaimed(true)} />}
            </>
          ) : (
            <>
              <Button type="submit" className="rounded-full px-7" disabled={!typed.trim() || asking || unchanged}>
                {attempt && !asking ? "Check again" : "Check"}
              </Button>
              {attempt && !asking && (
                <IWasRight
                  onClick={() => {
                    setClaimed(true)
                    reveal()
                  }}
                />
              )}
              <button
                type="button"
                onClick={reveal}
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

function IWasRight({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="text-sm text-primary underline underline-offset-4">
      I was right
    </button>
  )
}

/** What to point at: the words the AI named, or everything unlike the book when it can't be reached. */
function wordsToFix(check: WriteCheck, verdict: WriteVerdict | null): string[] {
  // None named means a word is missing, so there's nothing of theirs to point at.
  if (verdict) return verdict.fixes.map((f) => f.words)
  return check.yours.filter((w) => w.mark).map((w) => w.text)
}

/**
 * Which pieces of `typed.split(/(\s+)/)` to mark. "la bota" marks those two words side by side and
 * not every "la", and the mark goes as soon as either is changed.
 */
function marksIn(typed: string, toFix: string[]): Set<number> {
  const words = typed.split(/(\s+)/).flatMap((text, at) => {
    const word = wordsOf(text).join("")
    return word ? [{ word, at }] : []
  })
  const marks = new Set<number>()
  for (const fix of toFix.map(wordsOf).filter((f) => f.length > 0)) {
    words.forEach((_, i) => {
      if (fix.every((w, k) => words[i + k]?.word === w)) fix.forEach((_, k) => marks.add(words[i + k].at))
    })
  }
  return marks
}

const COUNT = ["No", "One", "Two", "Three", "Four"]

/** What to fix, without the answer: the reader's sentence is still in the box below to be edited. */
function FixCard({ attempt: { check, verdict }, onShow }: { attempt: Attempt; onShow: (es: string) => void }) {
  const [shown, setShown] = useState<number[]>([])
  if (verdict === "asking") {
    return (
      <p role="status" className="mt-4 flex items-center gap-2.5 text-sm text-muted-foreground">
        <ThinkingMark /> Checking yours
      </p>
    )
  }
  const n = verdict?.fixes.length ?? 0
  const hints = verdict
    ? verdict.fixes.map((f) => f.hint || (f.words ? `Look again at “${f.words}.”` : "A word is missing."))
    : check.missed.flatMap((p) => (p.nudge ? [`${p.en.replace(/[.,;!?]$/, "")}: ${p.nudge}`] : []))
  // The phrases are all there, so it's words of theirs that the book doesn't have.
  if (!verdict && hints.length === 0) hints.push("The book doesn’t have the underlined words. That can still be right.")
  return (
    <div role="status" className="mt-4 rounded-xl bg-card px-5 py-4">
      <p className="font-semibold text-foreground">
        {verdict ? `${COUNT[n] ?? "A few"} ${n === 1 ? "thing" : "things"} to fix` : "Not how the book says it"}
      </p>
      {!verdict && (
        <p className="mt-1 text-sm text-muted-foreground">We couldn&apos;t check this one fully. Try again, or decide yourself.</p>
      )}
      <ul className="mt-1 flex flex-col gap-1 text-[0.95rem] text-foreground">
        {hints.map((h, i) => {
          const fix = verdict?.fixes[i]?.fix
          return (
            <li key={i}>
              <InkText text={h} startAt={2} />{" "}
              {fix &&
                (shown.includes(i) ? (
                  <span className="whitespace-nowrap">
                    It&apos;s{" "}
                    <span lang="es" translate="no" className="font-reading text-xl font-semibold leading-none text-primary">
                      {fix}
                    </span>
                  </span>
                ) : (
                  // Not knowing a word is different from getting one wrong: no hint can teach it.
                  <button
                    type="button"
                    onPointerDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setShown((s) => [...s, i])
                      onShow(fix)
                    }}
                    className="whitespace-nowrap py-1 text-sm text-primary underline underline-offset-4"
                  >
                    Show me
                  </button>
                ))}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function PhraseHelp({ phrase, level, onMore }: { phrase: WritePhrase; level: HelpLevel; onMore: () => void }) {
  return (
    <div role="status" className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1 rounded-xl bg-card px-4 py-3 sm:px-5">
      <div className="min-w-0 flex-1 basis-56 text-[0.95rem] text-foreground">
        {phrase.nudge ?? <span className="text-sm text-muted-foreground">{phrase.en.replace(/[.,;!?]$/, "")}</span>}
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

function headline(result: WriteCheck | "shown", verdict: WriteVerdict | null, claimed: boolean, fixed: boolean): string {
  if (result === "shown") return "Here's how the book says it"
  if (claimed) return "Marked as right"
  const works = result.kind === "same" || result.kind === "variant" || verdict?.works
  if (works && fixed) return "You fixed it"
  if (result.kind === "same") return "Just like the book"
  return works ? "That works too" : "Here's how the book says it"
}

function WriteResult({
  sentence,
  result,
  verdict,
  right,
  claimed,
  fixed,
}: {
  sentence: WriteSentence
  result: WriteCheck | "shown"
  verdict: WriteVerdict | null
  right: boolean
  claimed: boolean
  /** It took more than one try. */
  fixed: boolean
}) {
  // Once the wording is known to be fine, stop pointing at it.
  const marks = !right
  // The AI's one fix replaces the phrase notes; two sets of advice would compete.
  const notes = result !== "shown" && !right && !verdict ? result.missed.filter((p) => p.nudge) : []
  const accepted = result !== "shown" && verdict?.works ? swapFromMarks(result, verdict.slips) : null
  const misspelled = result === "shown" ? [] : [...result.misspelled, ...(right && !claimed ? (verdict?.slips ?? []).map((s) => s.fix) : [])]
  const swaps = result === "shown" ? [] : accepted ? [...result.swaps, accepted] : result.swaps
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
          <InkText text={headline(result, verdict, claimed, fixed)} />
        </p>
        {result !== "shown" && result.accents && <p className="mt-1 text-sm text-muted-foreground">Just mind the accents.</p>}
        {misspelled.length > 0 && (
          <p className="mt-1 text-sm text-muted-foreground">
            Check the spelling:{" "}
            <span lang="es" translate="no" className="font-reading text-lg text-foreground">
              {misspelled.join(", ")}
            </span>
          </p>
        )}
        {verdict?.note && !claimed && !(right && misspelled.length > 0) && <p className="mt-1 text-[0.95rem] text-foreground"><InkText text={verdict.note} startAt={2} /></p>}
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
      {notes.length > 0 && (
        <ul className="mt-4 flex flex-col gap-1.5 border-t border-border pt-3 text-sm text-foreground">
          {notes.map((p) => (
            <li key={p.es}>
              <span className="text-muted-foreground">{p.en.replace(/[.,;!?]$/, "")}:</span> {p.nudge}
            </li>
          ))}
        </ul>
      )}
      {swaps.length > 0 && <Differences sentence={sentence} swaps={swaps} />}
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
 * question at the foot of the card, never a mark on the line, because nothing here is a mistake.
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
    // A darker foot across the card, so a side question doesn't read as part of the result.
    <div data-testid="write-differences" className="-mx-5 -mb-4 mt-4 rounded-b-xl bg-foreground/[0.07] px-5 py-2">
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
        <p role="status" data-testid="write-difference" className="pb-2 text-[0.95rem] text-foreground">
          {answer === "asking" ? (
            <ThinkingMark label="Looking it up" className="mt-1.5" />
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
  useEnterForNextRound(onAgain, hasPro)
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
          <>
            <Button className="rounded-full px-7" onClick={onAgain}>
              Another round
            </Button>
            <span className="text-xs text-muted-foreground max-sm:hidden">Enter ↵</span>
          </>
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
