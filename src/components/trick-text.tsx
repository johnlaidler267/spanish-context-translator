import type { Trick } from "@/lib/common-words-tricks"

/** A made-up memory trick, with the part that sounds like the word in bold. */
export function TrickText({ trick }: { trick: Trick }) {
  return (
    <>
      <p>
        {trick.before}
        <strong>{trick.sounds}</strong>
        {trick.after}
      </p>
      <p className="mt-1.5 font-sans text-xs text-muted-foreground">Just a memory trick, not the word&apos;s history.</p>
    </>
  )
}
