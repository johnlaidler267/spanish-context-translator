import type { Literal } from "@/lib/common-phrases-literal"

/** What a phrase's words say one by one, then how to get from there to what it means. */
export function LiteralText({ literal, link }: Literal) {
  return (
    <>
      <p>
        <strong>&ldquo;{literal}&rdquo;</strong>
      </p>
      <p className="mt-1">{link}</p>
    </>
  )
}
