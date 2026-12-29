/// <reference types="vite/client" />

/** Build-time fingerprint of the pagination source files -- see vite.config.js. */
declare const __PAGINATION_SOURCE_HASH__: string

interface ImportMetaEnv {
  /** `groq` (default) or `gemini` — which backend translates + learn flows use. */
  readonly VITE_TRANSLATION_LLM_PROVIDER?: string
  /** Gemini model id when `VITE_TRANSLATION_LLM_PROVIDER=gemini` (must match Edge allowlist). */
  readonly VITE_GEMINI_MODEL?: string
  readonly VITE_GEMINI_MODEL_LEARN?: string
  /** Set to "true" in `.env` / `.env.local` to run usage preflight + plan-limit modal while `npm run dev`. */
  readonly VITE_ENFORCE_USAGE_IN_DEV?: string
  /** Set to "true" to record errors off the live site too (used by the browser tests). */
  readonly VITE_RECORD_CLIENT_ERRORS?: string
  /** Set to "true" to exercise lapsed-subscription UI locally. */
  readonly VITE_SIMULATE_LAPSED?: string
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_ANON_KEY?: string
  readonly VITE_STRIPE_PRICE_PRO_MONTHLY?: string
  readonly VITE_STRIPE_PRICE_PRO_ANNUAL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
