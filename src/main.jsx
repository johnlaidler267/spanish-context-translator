import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { AuthProvider } from '@/contexts/auth-context'
import { SubscriptionProvider } from '@/contexts/subscription-context'
import { ViewportProvider } from '@/contexts/viewport-context'
import { AuthModal } from '@/components/auth/auth-modal'
import { ErrorBoundary } from '@/components/error-boundary'
import App from '@/App'
import { warmDiscoverFirstPaint } from '@/lib/discover/discover-catalog'
import { warmReadingProgressFirstPaint } from '@/lib/storage/reading-progress-sync'
import { warmContinueReadingLibraryFirstPaint } from '@/lib/storage/continue-reading-library'
import { warmLandingArtFirstPaint } from '@/lib/landing-art-warmup'
import { captureSignupSource } from '@/lib/signup-source'
import { recordUncaughtErrors } from '@/lib/client-errors'

recordUncaughtErrors()

// Read the ?ref= / ?utm_source= tag off the landing URL before anything (e.g. the auth
// callback cleanup) rewrites it. See src/lib/signup-source.ts.
captureSignupSource()

/*
  Discover catalog first-paint warm-up, started before React mounts anything.

  Both catalog-backed surfaces -- the landing page's Continue Reading row and the
  Discover page -- used to begin their fetch from a component mount effect, so the
  round trip ran strictly after the bundle parsed and React rendered. On a phone that
  serial chain is long enough to be visible: the landing page painted without its
  Continue Reading row for a beat, and Discover painted its skeleton, before the data
  arrived. Kicking the same shared fetch off here overlaps it with React's boot.

  Only on the two routes that actually render catalog content -- everywhere else this
  would be a network request for data the page never shows. Landing is the default
  route, so anything that isn't a known non-catalog path counts as landing.
*/
const CATALOG_ROUTES = ['/discover']
const NON_CATALOG_PREFIXES = ['/settings', '/upgrade', '/terms', '/privacy', '/library']
const path = window.location.pathname
const isLandingRoute = !CATALOG_ROUTES.includes(path) &&
  !NON_CATALOG_PREFIXES.some((prefix) => path === prefix || path.startsWith(prefix + '/'))
if (CATALOG_ROUTES.includes(path) || isLandingRoute) {
  warmDiscoverFirstPaint()
}
// Only landing renders the Continue Reading row these feed -- see warmReadingProgressFirstPaint
// and warmContinueReadingLibraryFirstPaint.
if (isLandingRoute) {
  warmReadingProgressFirstPaint()
  warmContinueReadingLibraryFirstPaint()
  warmLandingArtFirstPaint()
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <ViewportProvider>
        <BrowserRouter>
          <AuthProvider>
            <SubscriptionProvider>
            <div className="app-viewport">
              {/*
                Faded letter fragment — light / dark PNG swap; all viewports.
                This sits above the router (always mounted, on every route and
                loading state), so it can't be offset for the desktop sidebar
                rail the way route content can: the md:left-[72px] this used
                to carry only matched routes where that rail happens to be
                showing. On everything else (initial load, the auth "Logging
                in…" screen, /settings, /terms, /privacy, /upgrade) it just
                left an unexplained gap between this and the true left edge.
                Flush left is correct everywhere; on shell routes it now sits
                partly behind the sidebar instead of peeking out from beside
                it, which is a minor, acceptable trade for not being broken
                everywhere else.
              */}
              <div
                className="global-corner-letter pointer-events-none fixed top-0 left-0 z-0 block w-[min(60vw,20.5rem)] select-none"
                aria-hidden
              >
                <img
                  src="/mobile-corner-letter.webp"
                  alt=""
                  className="block h-auto w-full object-contain object-left-top opacity-[0.2] dark:hidden"
                />
                <img
                  src="/mobile-corner-letter-dark.webp"
                  alt=""
                  className="hidden h-auto w-full object-contain object-left-top dark:block opacity-[0.17]"
                />
              </div>

              <Routes>
                {/* App owns all app routes */}
                <Route path="*" element={<App />} />
              </Routes>

              {/* Global auth modal — triggered via useAuth().openAuthModal() */}
              <AuthModal />
            </div>
            </SubscriptionProvider>
          </AuthProvider>
        </BrowserRouter>
      </ViewportProvider>
      </ErrorBoundary>
    </StrictMode>,
  )
