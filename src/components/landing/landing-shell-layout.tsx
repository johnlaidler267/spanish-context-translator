"use client"

import { useCallback, useRef, useState } from "react"
import { Outlet, useLocation, useOutletContext } from "react-router-dom"
import { LandingSidebar, type LandingSidebarLayout } from "@/components/landing/landing-sidebar"
import { MainHeader } from "@/components/main-header"
import type { ReadingTheme } from "@/components/reading/theme-toggle"

export type LandingShellOutletContext = {
  registerNewChat: (handler: (() => void) | null) => void
  sidebarInsetPx: number
  /** Spot in the top bar, left of the theme button, where a page can put a button of its own. */
  headerSlot: HTMLElement | null
  /** The phone menu is open over the page. */
  menuOpen: boolean
}

export function useLandingShellNewChat(): LandingShellOutletContext {
  const ctx = useOutletContext<LandingShellOutletContext | undefined>()
  if (ctx == null) {
    throw new Error("useLandingShellNewChat must be used under LandingShellLayout")
  }
  return ctx
}

type LandingShellLayoutProps = {
  theme: ReadingTheme
  onThemeChange: (theme: ReadingTheme) => void
  displayName: string
  sidebarDisabled: boolean
  readingActive?: boolean
  onExitReading?: () => void
}

export function LandingShellLayout({
  theme,
  onThemeChange,
  displayName,
  sidebarDisabled,
  readingActive = false,
  onExitReading,
}: LandingShellLayoutProps) {
  const location = useLocation()
  // Discover's colorful card grid scrolls fully opaque content underneath a
  // fixed/overlay header, so its own type-badge pills end up visually
  // colliding with the header's buttons. `stacked` reserves real space
  // in-flow instead (same fix already used on /upgrade for the same reason).
  // The personal EPUB library page reuses the same card grid (see
  // src/pages/library/index.tsx), so it needs the same treatment.
  const isDiscover = location.pathname === "/discover"
  const isLibrary = location.pathname === "/library"
  const isWords = location.pathname === "/words" || location.pathname === "/words/practice"
  const isLearn = location.pathname === "/learn" || location.pathname.startsWith("/learn/")
  const isCardGridPage = isDiscover || isLibrary || isWords || isLearn
  const headerVariant = isCardGridPage ? "stacked" : "fixed"
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [sidebarInsetPx, setSidebarInsetPx] = useState(0)
  const [headerSlot, setHeaderSlot] = useState<HTMLElement | null>(null)
  const onSidebarLayoutChange = useCallback((layout: LandingSidebarLayout) => {
    setSidebarInsetPx(layout.desktopRailPx)
  }, [])
  const newChatHandlerRef = useRef<(() => void) | null>(null)
  const registerNewChat = useCallback((handler: (() => void) | null) => {
    newChatHandlerRef.current = handler
  }, [])

  const onNewChat = useCallback(() => {
    newChatHandlerRef.current?.()
  }, [])

  const outletContext: LandingShellOutletContext = { registerNewChat, sidebarInsetPx, headerSlot, menuOpen: mobileSidebarOpen }

  return (
    <div className="landing-route-shell landing-route-enter relative z-10 flex h-[100dvh] min-h-0 min-w-0 w-full flex-1 flex-row overflow-hidden max-md:min-h-0 max-md:flex-1">
      <LandingSidebar
        mobileOpen={mobileSidebarOpen}
        onMobileOpenChange={setMobileSidebarOpen}
        onLayoutChange={onSidebarLayoutChange}
        onNewChat={onNewChat}
        disabled={sidebarDisabled}
        displayName={displayName}
        readingActive={readingActive}
        onExitReading={onExitReading}
      />
      <div
        className={
          "flex min-h-0 min-w-0 flex-1 flex-col max-md:min-h-0 max-md:flex-1" +
          (isCardGridPage ? " discover-shell-bg" : "")
        }
      >
        {!readingActive ? (
          <MainHeader
            theme={theme}
            onThemeChange={onThemeChange}
            showPlanBanner={false}
            showMobilePlanBanner
            showBrandWordmark={false}
            onMenuClick={() => setMobileSidebarOpen(true)}
            contentInsetLeftPx={sidebarInsetPx}
            variant={headerVariant}
            slotRef={setHeaderSlot}
            // Discover paints its own background on this wrapper
            // (`discover-shell-bg` above) all the way up behind the header.
            // Desktop: only the inner `.discover-scroll-surface` scrolls, so
            // the header stays a plain in-flow block and can stay fully
            // transparent -- the shared paint shows through with no seam.
            // Mobile: Discover unlocks document-level scroll (see
            // mobile-scroll-discover in index.css), which would carry an
            // in-flow header away with the rest of the page, so it's pinned
            // (`stickyStacked`, sticky below `md` only) and needs a real
            // backdrop of its own -- a translucent blur, not a solid fill,
            // since it now overlaps scrolled card content.
            backdropClassName={
              isCardGridPage
                ? "bg-background/75 backdrop-blur-lg backdrop-saturate-150 border-b border-border/35 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)] md:border-b-0 md:bg-transparent md:shadow-none md:backdrop-blur-none md:backdrop-saturate-100"
                : undefined
            }
            stickyStacked={isCardGridPage}
          />
        ) : null}
        <Outlet context={outletContext} />
      </div>
    </div>
  )
}
