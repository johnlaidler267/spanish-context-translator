import { useState } from "react"
import { Link } from "react-router-dom"
import { Check } from "lucide-react"
import { LearnHeading, LearnPageShell } from "@/components/learn/learn-page-shell"
import { useLanguageLearningPreferences } from "@/hooks/use-language-learning-preferences"
import { LESSON_LANGUAGES, LESSON_LEVEL_NAME, LESSON_LEVELS, lessonsFor } from "@/lib/learn/lessons"
import { loadCompletedLessons } from "@/lib/learn/progress-storage"
import { cn } from "@/lib/utils"

/**
 * The mini lessons for the language being learned, grouped by level in suggested order;
 * finished ones are ticked.
 */
export default function LearnLessonsPage() {
  const [done] = useState(loadCompletedLessons)
  const { learning } = useLanguageLearningPreferences()
  const all = lessonsFor(learning)
  return (
    <LearnPageShell back={{ to: "/learn", label: "Learn" }} languages={LESSON_LANGUAGES}>
      <LearnHeading
        eyebrow={learning === "french" ? "Leçons" : "Lecciones"}
        title="One idea at a time"
        lede="Each lesson takes a few minutes: a short explanation, a couple of examples, then a few chances to try it."
      />
      <div className="lesson-kelp">
        {LESSON_LEVELS.map((level) => {
          const lessons = all.filter((l) => l.level === level)
          if (lessons.length === 0) return null
          return (
            <section key={level} aria-labelledby={`lessons-${level}`} className="mt-8 first:mt-0">
              <h2 id={`lessons-${level}`} className="mb-2 text-label-2xs font-semibold uppercase tracking-[0.15em] text-accent">
                {LESSON_LEVEL_NAME[level]}
              </h2>
              <ul className="border-t border-border">
                {lessons.map((l) => (
                  <li key={l.id} className="border-b border-border">
                    <img
                      src={done.includes(l.id) ? "/reef/leaf-done.webp" : "/reef/leaf.webp"}
                      alt=""
                      width={44}
                      height={38}
                      className={cn("lesson-kelp__leaf", all.indexOf(l) % 2 === 1 && "lesson-kelp__leaf--left")}
                    />
                    <Link to={`/learn/lessons/${l.id}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-0.5 py-4">
                      <span className="font-serif text-xl font-medium text-foreground transition-colors group-hover:text-primary">{l.title}</span>
                      {done.includes(l.id) ? (
                        <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm text-muted-foreground">
                          <Check className="h-4 w-4 text-emerald-700 dark:text-emerald-300" aria-hidden /> Done · {l.minutes} min
                        </span>
                      ) : (
                        <span className="whitespace-nowrap text-sm font-medium text-primary">Start · {l.minutes} min</span>
                      )}
                      <span className="font-reading text-base italic text-muted-foreground">{l.sample}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </LearnPageShell>
  )
}
