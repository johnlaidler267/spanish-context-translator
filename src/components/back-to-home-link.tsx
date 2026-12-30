"use client"

import { useNavigate } from "react-router-dom"
import { BackArrow } from "@/components/back-link"
import { beginRouteTransition } from "@/lib/route-transition-shell"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
  children: React.ReactNode
}

const MOBILE_MQ = "(max-width: 767px)"

/** Link to `/` — unlocks overflow for transitions on mobile; VT only on desktop (avoids double-layer glitches). */
export function BackToHomeLink({ className, children }: Props) {
  const navigate = useNavigate()

  return (
    <a
      href="/"
      className={cn("back-link", className)}
      onClick={(e) => {
        e.preventDefault()
        beginRouteTransition(560)

        const go = () => {
          navigate("/")
        }
        const doc = document as Document & {
          startViewTransition?: (cb: () => void) => { finished: Promise<void> }
        }
        const isMobile = typeof window !== "undefined" && window.matchMedia(MOBILE_MQ).matches
        if (!isMobile && typeof doc.startViewTransition === "function") {
          doc.startViewTransition(go)
        } else {
          go()
        }
      }}
    >
      <BackArrow />
      <span>{children}</span>
    </a>
  )
}
