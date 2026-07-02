import { PlanSlug } from "../pricing/plans";

export type SubscriptionStatus =
  | "free"
  | "trialing"
  | "active"
  | "past_due"
  | "canceled"
  | "incomplete"
  | "expired";

export interface MockSubscription {
  id: string;
  organizationId: string;
  planSlug: PlanSlug;
  status: SubscriptionStatus;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  stripeSubscriptionId?: string;
}

export const MOCK_SUBSCRIPTION: MockSubscription = {
  id: "sub_12345",
  organizationId: "org_sonulabs_demo",
  planSlug: "clinic",
  status: "active",
  currentPeriodEnd: "2027-06-14T00:00:00Z",
  cancelAtPeriodEnd: false,
};

/**
 * Hook or function to get subscription in client/server.
 * In a real app, this would fetch from a database or session.
 */
export function getMockSubscription(): MockSubscription {
  return MOCK_SUBSCRIPTION;
}

/**
 * Mock usage data for the current organization.
 */
export const MOCK_USAGE = {
  studiesUsed: 218,
  usersUsed: 4,
  aiCreditsUsed: 120,
};
