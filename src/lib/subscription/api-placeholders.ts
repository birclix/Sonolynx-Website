import { createServerFn } from "@tanstack/react-start";
import { DEMO_USAGE } from "../demo-data";
import { canUseFeature as checkFeature, type FeatureKey } from "./feature-gates";

/**
 * STRIPE BILLING API PLACEHOLDERS
 */

export const createCheckoutSession = createServerFn({ method: "POST" })
  .inputValidator((input: { planId: string }) => input)
  .handler(async ({ data }) => {
    console.warn("Stripe Checkout integration is missing. Plan ID requested:", data.planId);
    // TODO: Connect this to Stripe SDK
    // 1. Initialize Stripe
    // 2. Resolve price ID from data.planId
    // 3. Create checkout session using stripe.checkout.sessions.create
    throw new Error("Stripe Integration Missing: Please connect your Stripe Account and implement stripe.checkout.sessions.create");
  });

export const createPortalSession = createServerFn({ method: "POST" }).handler(async () => {
  console.warn("Stripe Billing Portal integration is missing.");
  // TODO: Connect this to Stripe SDK
  // In a real app: stripe.billingPortal.sessions.create(...)
  throw new Error("Stripe Portal Integration Missing: Please implement stripe.billingPortal.sessions.create");
});

/**
 * SUBSCRIPTION & USAGE API PLACEHOLDERS
 */

export const getCurrentSubscription = createServerFn({ method: "GET" }).handler(async () => {
  return {
    plan: DEMO_USAGE.currentPlan,
    status: DEMO_USAGE.status,
    interval: DEMO_USAGE.billingInterval,
    nextRenewal: DEMO_USAGE.nextRenewal,
  };
});

export const getUsageMetrics = createServerFn({ method: "GET" }).handler(async () => {
  return {
    studiesUsed: DEMO_USAGE.studiesUsed,
    studiesLimit: DEMO_USAGE.studiesLimit,
    usersUsed: DEMO_USAGE.usersUsed,
    usersLimit: DEMO_USAGE.usersLimit,
    aiCreditsUsed: DEMO_USAGE.aiCreditsUsed,
    aiCreditsLimit: DEMO_USAGE.aiCreditsLimit,
  };
});

export const checkFeatureAccess = createServerFn({ method: "GET" })
  .inputValidator((input: { feature: FeatureKey }) => input)
  .handler(async ({ data }) => {
    const allowed = checkFeature(DEMO_USAGE.currentPlan, data.feature);
    return { allowed };
  });

/**
 * DATABASE SCHEMA COMMENTS (for future implementation)
 *
 * - organizations: id, name, stripe_customer_id, created_at
 * - plans: id, slug, name, stripe_monthly_price_id, stripe_yearly_price_id
 * - subscriptions: id, organization_id, plan_id, status, current_period_end, cancel_at_period_end
 * - usage_limits: organization_id, feature_key, current_usage, max_limit
 * - billing_events: id, organization_id, type (invoice.paid, etc), amount, date
 */
