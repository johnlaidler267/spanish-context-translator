/**
 * True only while the current page load looks like it's completing an OAuth or magic-link
 * sign-in (i.e. the browser was just redirected back from the provider/email link), not a
 * plain refresh of a page that already has a session. Supabase's browser client defaults to
 * the PKCE flow, which returns with "?code=..." (or "?error=..." on a failed attempt); the
 * older implicit flow returns tokens in the "#access_token=..." hash. Either marks an
 * in-progress sign-in attempt, distinct from onAuthStateChange's INITIAL_SESSION (a restore
 * of an existing session, which carries no such URL).
 */
export function isAuthCallbackInUrl(): boolean {
  if (typeof window === "undefined") return false
  const { search, hash } = window.location
  return (
    /[?&]code=/.test(search) ||
    /[?&]error(_description)?=/.test(search) ||
    /(?:^#|[&#])access_token=/.test(hash)
  )
}
