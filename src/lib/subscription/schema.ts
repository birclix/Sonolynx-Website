/**
 * SonuLabs subscription / billing schema reference.
 *
 * These TypeScript interfaces mirror the Supabase tables that should be
 * provisioned when the clinical backend is enabled. They are intentionally
 * framework-agnostic so the same shape can be used by API placeholders
 * (server functions / Stripe webhook handlers) once a backend is wired.
 *
 * To enable, run a migration that creates the matching tables, then
 * implement the API placeholders in `./api-placeholders.ts`.
 */

export interface OrganizationRow {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  plan_id: string; // FK -> plans.id
  subscription_status: SubscriptionStatus;
  stripe_customer_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface PlanRow {
  id: string;
  name: string;
  slug: "free" | "clinic" | "hospital";
  description: string;
  monthly_price: number;
  yearly_price: number;
  currency: string;
  max_users: number | null; // null = unlimited
  max_studies_per_month: number | null;
  max_ai_parser_credits: number | null;
  max_hl7_transmissions: number | null;
  includes_dicom_viewer: boolean;
  includes_hl7: boolean;
  includes_ai_parser: boolean;
  includes_custom_logo: boolean;
  includes_admin_analytics: boolean;
  includes_audit_logs: boolean;
  includes_department_isolation: boolean;
  support_level: "community" | "email" | "priority";
  is_active: boolean;
}

export type SubscriptionStatus =
  | "free"
  | "trialing"
  | "active"
  | "past_due"
  | "canceled"
  | "incomplete"
  | "expired";

export interface SubscriptionRow {
  id: string;
  organization_id: string;
  plan_id: string;
  stripe_subscription_id: string | null;
  stripe_price_id: string | null;
  status: SubscriptionStatus;
  billing_interval: "monthly" | "yearly";
  current_period_start: string | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  created_at: string;
  updated_at: string;
}

export interface UsageLimitRow {
  id: string;
  organization_id: string;
  month: string; // YYYY-MM
  studies_created: number;
  ai_parser_credits_used: number;
  hl7_transmissions_used: number;
  storage_used_mb: number;
  created_at: string;
  updated_at: string;
}

export interface BillingEventRow {
  id: string;
  organization_id: string;
  event_type: string; // e.g. invoice.paid
  stripe_event_id: string;
  payload: unknown;
  created_at: string;
}
