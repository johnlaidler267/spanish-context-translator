"use client"

import { useEffect } from "react"
import { createPortal } from "react-dom"
import { X } from "lucide-react"
import { AuthSignInOptions } from "@/components/auth/auth-sign-in-options"
import { useAuth } from "@/contexts/auth-context"

export function AuthModal() {
  const { authModalOpen, closeAuthModal } = useAuth()

  useEffect(() => {
    if (!authModalOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [authModalOpen])

  if (!authModalOpen) return null

  // In the body, so it sits above the phrase popup the landing demo keeps opening (z-index 9999).
  return createPortal(
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" aria-hidden onClick={closeAuthModal} />

      <div
        className="relative w-full max-w-sm rounded-xl border border-border bg-card p-7 shadow-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <button
          type="button"
          onClick={closeAuthModal}
          className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-6">
          <h2 id="auth-modal-title" className="font-serif text-2xl font-medium text-foreground">
            Sign in to LexaLens
          </h2>
          {/* Spells out that this doubles as sign-up — the header deliberately has no
              separate button for it, since the same link does both. */}
          <p className="mt-1.5 text-sm text-muted-foreground">
            New here? The same link creates your account. No password either way, and your
            reading history follows you to every device.
          </p>
        </div>

        <AuthSignInOptions />
      </div>
    </div>,
    document.body,
  )
}
