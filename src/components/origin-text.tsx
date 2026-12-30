import type { WordOrigin } from "@/lib/word-origin"

/** A word's origin with its source. The link and license are what Wiktionary asks for in return. */
export function OriginText({ origin }: { origin: WordOrigin }) {
  const link = "underline underline-offset-2 hover:text-foreground"
  return (
    <>
      <p>
        {origin.text}
        {origin.english && <> The English word &ldquo;{origin.english}&rdquo; is a relative.</>}
      </p>
      <p className="mt-1.5 font-sans text-xs text-muted-foreground">
        Shortened from{" "}
        <a href={origin.url} target="_blank" rel="noreferrer" className={link}>
          Wiktionary
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer" className={link}>
          CC BY-SA 4.0
        </a>
      </p>
    </>
  )
}
