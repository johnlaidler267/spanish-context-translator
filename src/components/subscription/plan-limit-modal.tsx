"use client"

import { useState } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useSubscription } from "@/contexts/subscription-context"
import { Button } from "@/components/ui/button"
import { useRecordShownError } from "@/lib/client-errors"
import {
  planLimitArt,
  planLimitCopy,
  type LimitAction,
  type LimitAudience,
  type PlanLimit,
} from "@/lib/subscription/plan-limit"

/**
 * Shown when a reader runs into a plan limit. A Radix dialog, so it also works on top of another
 * open one (the Discover preview). Its z-index clears the phrase popup (9999), which the landing demo
 * keeps opening on its own. Gil acts out
 * the limit on its edge.
 */
export function PlanLimitModal({
  limit,
  onAction,
}: {
  limit: PlanLimit
  /** "close" for the X, Escape and a click outside too. */
  onAction: (action: LimitAction) => void
}) {
  const { user, isGuest } = useAuth()
  const { status, isLapsed } = useSubscription()
  const audience: LimitAudience = isGuest
    ? "guest"
    : isLapsed
      ? "lapsed"
      : user && status && status !== "free"
        ? "pro"
        : "free"
  // Worked out once: the reset time shouldn't change while someone is reading it.
  const [copy] = useState(() => planLimitCopy(limit, audience))
  useRecordShownError({ kind: "limit", title: copy.title, message: copy.body })

  return (
    <DialogPrimitive.Root open onOpenChange={(open) => !open && onAction("close")}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[10000] bg-background/85 backdrop-blur-sm motion-safe:animate-overlay-fade-in" />
        <DialogPrimitive.Content role="alertdialog" className="fixed left-1/2 top-1/2 z-[10000] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-6 shadow-lg focus:outline-none motion-safe:animate-modal-pop-in">
          <span className={`plan-limit-gil plan-limit-gil--${planLimitArt(limit)}`} aria-hidden />
          <DialogPrimitive.Title className="pr-8 font-serif text-2xl font-medium leading-tight text-foreground">
            {copy.title}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="mt-3 text-base leading-relaxed text-muted-foreground">
            {copy.body}
          </DialogPrimitive.Description>

          <div className="mt-6 flex flex-col gap-2">
            <Button size="lg" className="w-full" onClick={() => onAction(copy.primary.action)}>
              {copy.primary.label}
            </Button>
            {copy.secondary && (
              <Button
                size="lg"
                variant="ghost"
                className="w-full text-foreground"
                onClick={() => onAction(copy.secondary!.action)}
              >
                {copy.secondary.label}
              </Button>
            )}
          </div>
          {copy.finePrint && <p className="mt-3 text-balance text-center text-sm text-muted-foreground">{copy.finePrint}</p>}

          <DialogPrimitive.Close
            className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
