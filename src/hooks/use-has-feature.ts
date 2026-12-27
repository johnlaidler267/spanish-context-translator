import { useSubscription } from "@/contexts/subscription-context"
import { hasFeature, type TierFeatureFlags } from "@/lib/subscription/tiers"

/**
 * Whether the reader's plan includes a feature. Guests, free and lapsed accounts get the free
 * plan's answer; a late payment keeps Pro during its grace period, like the reading limits do.
 * `isLoading` is true only while the plan is unknown, so a paying reader isn't shown a lock first.
 */
export function useHasFeature(flag: keyof TierFeatureFlags): { has: boolean; isLoading: boolean } {
  const { status, isLoading } = useSubscription()
  const paid = status === "active" || status === "trialing" || status === "past_due"
  return { has: hasFeature(paid ? "pro" : "free", flag), isLoading }
}
