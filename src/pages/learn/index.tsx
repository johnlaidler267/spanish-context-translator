import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { BetaTag } from "@/components/beta-tag"
import { LearnPageShell } from "@/components/learn/learn-page-shell"
import { LearnChoiceCard, VerbWheel, WarmUpCard, WriteItRow } from "@/components/learn/learn-hub-parts"
import { listTenses, TENSES, type TenseId } from "@/lib/learn/conjugation"
import { buildWarmUp, weakestTense } from "@/lib/learn/drill-round"
import { useWrittenSentences } from "@/lib/learn/written-sync"
import { useHasFeature } from "@/hooks/use-has-feature"
import { useLanguageLearningPreferences } from "@/hooks/use-language-learning-preferences"
import { LESSON_LANGUAGES, lessonsFor } from "@/lib/learn/lessons"
import { pickWriteRound, WRITE_EXAMPLE, WRITE_ROUND_SIZE, WRITE_SENTENCES } from "@/lib/learn/write-sentences"
import { FREE_WRITE_IT_SENTENCES } from "@/lib/subscription/tiers"
import { loadCompletedLessons, loadDrillSettings, loadTenseStats, recordTenseAnswer } from "@/lib/learn/progress-storage"

/** The list by name while it's short; a long one would stretch the card, so just how many. */
function tensesUpNext(ids: readonly TenseId[]): string {
  if (ids.length <= 3) return listTenses(ids)
  return ids.length === TENSES.length ? `all ${ids.length} tenses` : `${ids.length} tenses`
}

function LearnEyebrow({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <p className="discover-masthead__eyebrow">{children}</p>
      <BetaTag />
    </div>
  )
}

/**
 * Learn landing: a warm-up question, then the way into conjugation drills, writing or mini lessons.
 * Warm-up, conjugation and writing are Spanish-only, so French learners get just the lessons.
 */
export default function LearnPage() {
  const navigate = useNavigate()
  const [settings] = useState(loadDrillSettings)
  const [stats, setStats] = useState(loadTenseStats)
  const [warmUp, setWarmUp] = useState(() => buildWarmUp())
  // Bumped for "Another one" so the card remounts with its answer cleared.
  const [warmUpKey, setWarmUpKey] = useState(0)

  const weak = weakestTense(settings.tenses, stats)
  const [completed] = useState(loadCompletedLessons)
  const { has: hasWriteIt, isLoading: planLoading } = useHasFeature("writeIt")
  const { written } = useWrittenSentences()
  const freeLeft = FREE_WRITE_IT_SENTENCES - written.length
  const { learning } = useLanguageLearningPreferences()
  const hasConjugation = learning === "spanish"
  const lessons = lessonsFor(learning)
  const nextLesson = lessons.find((l) => !completed.includes(l.id))

  const lessonsCard = (
    <LearnChoiceCard
      to="/learn/lessons"
      variant="lessons"
      title="Mini lessons"
      description="One grammar idea, explained simply, then practiced."
      next={
        nextLesson ? (
          <>
            Up next: <span className="font-medium text-foreground">{nextLesson.title}</span> · {nextLesson.minutes} min
          </>
        ) : (
          <>All {lessons.length} done. Revisit any of them.</>
        )
      }
      action={`${lessons.length} lessons`}
    />
  )

  if (!hasConjugation) {
    return (
      <LearnPageShell ruled className="max-w-2xl" languages={LESSON_LANGUAGES}>
        <LearnEyebrow>Apprendre</LearnEyebrow>
        <h1 className="text-balance font-serif text-[2rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-[2.4rem]">
          The grammar behind what you read.
        </h1>
        <p className="mt-2.5 max-w-md text-[0.98rem] text-muted-foreground">
          A few focused minutes on one idea at a time.
        </p>
        <div className="mt-8">{lessonsCard}</div>
      </LearnPageShell>
    )
  }

  return (
    // Wider than the other Learn pages: on desktop the intro and warm-up sit side by side, and
    // the two smaller cards share a row, instead of one narrow column down the middle of the window.
    <LearnPageShell ruled className="max-w-5xl">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14">
        <div>
          <LearnEyebrow>Aprende</LearnEyebrow>
          <VerbWheel />
          <h1 className="text-balance font-serif text-[2rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-[2.4rem]">
            One verb, every way you&apos;ll meet it.
          </h1>
          <p className="mt-2.5 max-w-md text-[0.98rem] text-muted-foreground">
            A few focused minutes on the forms and grammar behind what you read.
          </p>
        </div>

        <div className="mt-8 lg:mt-0">
          <WarmUpCard
            key={warmUpKey}
            warmUp={warmUp}
            onAnswer={(right) => setStats((s) => recordTenseAnswer(s, warmUp.sentence.tense, right))}
            onAnother={() => {
              setWarmUp(buildWarmUp())
              setWarmUpKey((k) => k + 1)
            }}
            onKeepGoing={() => navigate("/learn/conjugation?start=1")}
          />
        </div>
      </div>

      <div className="mt-8 grid gap-3.5 lg:mt-12 lg:grid-cols-2 lg:gap-5">
        <LearnChoiceCard
          to="/learn/conjugation"
          variant="conjugation"
          title="Conjugation practice"
          description="Drill verb forms in short rounds of ten."
          next={
            <>
              Up next: <span className="font-medium text-foreground">{tensesUpNext(settings.tenses)}</span>
              {weak && settings.tenses.length > 1 && (
                <>
                  , with extra {weak.tense.name.toLowerCase()} ({Math.round(weak.accuracy * 100)}%)
                </>
              )}
            </>
          }
          action="10 questions"
        />
        {lessonsCard}
      </div>
      <div className="mt-3.5 lg:mt-5">
        <WriteItRow
          sentence={hasWriteIt || freeLeft > 0 ? pickWriteRound(written)[0] : WRITE_EXAMPLE}
          progress={
            planLoading ? null : !hasWriteIt ? (
              freeLeft >= FREE_WRITE_IT_SENTENCES ? (
                <>Your first {FREE_WRITE_IT_SENTENCES} sentences are free</>
              ) : freeLeft > 0 ? (
                <>
                  {freeLeft} free {freeLeft === 1 ? "sentence" : "sentences"} left
                </>
              ) : (
                <>You&apos;ve written your {FREE_WRITE_IT_SENTENCES} free sentences</>
              )
            ) : written.length === 0 ? (
              <>{WRITE_ROUND_SIZE} sentences a round</>
            ) : written.length >= WRITE_SENTENCES.length ? (
              <>All {WRITE_SENTENCES.length} written. Go around again.</>
            ) : (
              <>
                <span className="font-medium text-foreground">
                  {written.length} of {WRITE_SENTENCES.length}
                </span>{" "}
                written
              </>
            )
          }
          action={hasWriteIt || planLoading ? "Start writing" : freeLeft > 0 ? "Try it free" : "Get more"}
          pro={!hasWriteIt && !planLoading}
        />
      </div>
    </LearnPageShell>
  )
}
