/**
 * Sonolynx pricing plans.
 * Stripe-ready: each plan exposes placeholder `stripePriceId` fields so a
 * server-side checkout function can map plan + billing interval -> Stripe price.
 */

export type PlanSlug = "individual" | "clinic" | "hospital";
export type BillingInterval = "monthly" | "yearly";

export interface PlanLimits {
  maxUsers: number | "unlimited";
  maxStudiesPerMonth: number | "unlimited";
  maxAiParserCredits: number | "unlimited";
  maxHl7Transmissions: number | "unlimited";
  maxReportTemplates: number | "all";
  storageGb: number | "custom";
}

export interface PlanFeatures {
  worksheetAbdomen: boolean;
  worksheetThyroid: boolean;
  worksheetOb: boolean;
  worksheetVascular: boolean;
  reportPdfExport: boolean;
  customLogo: boolean;
  removeSonolynxBranding: boolean;
  aiParser: boolean;
  dicomViewer: boolean;
  hl7Transmission: boolean;
  adminAnalytics: boolean;
  auditLogs: boolean;
  departmentIsolation: boolean;
  premiumTemplates: boolean;
  signOffWorkflow: boolean;
}

export interface Plan {
  slug: PlanSlug;
  name: string;
  tagline: string;
  description: string;
  monthlyPrice: number | null; // null = custom
  yearlyPrice: number | null; // per-month equivalent when billed yearly
  currency: string;
  cta: string;
  ctaHref: string;
  highlight?: boolean;
  badge?: string;
  supportLevel: "community" | "email" | "priority";
  limits: PlanLimits;
  features: PlanFeatures;
  stripePriceIdMonthly?: string; // wire later
  stripePriceIdYearly?: string;
  stripeLinkMonthly?: string;
  stripeLinkYearly?: string;
  highlightFeatures: string[];
}

export const PLANS: Plan[] = [
  {
    slug: "individual",
    name: "Individual",
    tagline: "Start exploring structured ultrasound reporting.",
    description: "For independent sonographers, students, and small testing environments.",
    monthlyPrice: 99,
    yearlyPrice: 75,
    currency: "USD",
    cta: "Start Individual",
    ctaHref: "https://app.sonolynx.com/login",
    supportLevel: "community",
    limits: {
      maxUsers: 1,
      maxStudiesPerMonth: 25,
      maxAiParserCredits: 0,
      maxHl7Transmissions: 0,
      maxReportTemplates: 1,
      storageGb: 1,
    },
    features: {
      worksheetAbdomen: true,
      worksheetThyroid: false,
      worksheetOb: false,
      worksheetVascular: false,
      reportPdfExport: true,
      customLogo: false,
      removeSonolynxBranding: false,
      aiParser: false,
      dicomViewer: false,
      hl7Transmission: false,
      adminAnalytics: false,
      auditLogs: false,
      departmentIsolation: false,
      premiumTemplates: false,
      signOffWorkflow: false,
    },
    stripeLinkMonthly: "https://buy.stripe.com/5kQ7sMeps26P2dg3cBdAk01",
    stripeLinkYearly: "https://buy.stripe.com/eVq4gAeps26P9FIdRfdAk05",
    highlightFeatures: [
      "1 user",
      "25 studies / month",
      "Abdomen worksheet",
      "1 standard report template",
      "Manual PDF export",
      "Sonolynx branding on reports",
    ],
  },
  {
    slug: "clinic",
    name: "Clinic",
    tagline: "For growing clinics that need branded reports and faster documentation.",
    description: "For small ultrasound clinics and diagnostic centers.",
    monthlyPrice: 399,
    yearlyPrice: 299,
    currency: "USD",
    cta: "Choose Clinic",
    ctaHref: "https://app.sonolynx.com/login",
    highlight: true,
    badge: "Most Popular",
    supportLevel: "email",
    stripePriceIdMonthly: "price_clinic_monthly_placeholder",
    stripePriceIdYearly: "price_clinic_yearly_placeholder",
    limits: {
      maxUsers: 5,
      maxStudiesPerMonth: 500,
      maxAiParserCredits: 1000,
      maxHl7Transmissions: 0,
      maxReportTemplates: 3,
      storageGb: 25,
    },
    features: {
      worksheetAbdomen: true,
      worksheetThyroid: true,
      worksheetOb: true,
      worksheetVascular: true,
      reportPdfExport: true,
      customLogo: true,
      removeSonolynxBranding: true,
      aiParser: true,
      dicomViewer: false,
      hl7Transmission: false,
      adminAnalytics: true,
      auditLogs: false,
      departmentIsolation: false,
      premiumTemplates: false,
      signOffWorkflow: true,
    },
    stripeLinkMonthly: "https://buy.stripe.com/5kQ9AU0yCdPxaJM6oNdAk02",
    stripeLinkYearly: "https://buy.stripe.com/bJe6oIeps8vd5ps3cBdAk06",
    highlightFeatures: [
      "Up to 5 users",
      "500 studies / month",
      "Abdomen, Thyroid, OB & Vascular worksheets",
      "3 professional report templates",
      "Clinic logo branding",
      "AI-assisted dictation parser",
      "Basic admin dashboard",
      "Email support",
      "Optional HL7 add-on",
    ],
  },
  {
    slug: "hospital",
    name: "Enterprise",
    tagline:
      "For large hospitals and diagnostic chains that need secure workflows, integrations, and advanced reporting.",
    description:
      "For massive healthcare systems, radiology departments, and multi-user imaging teams.",
    monthlyPrice: 799,
    yearlyPrice: 599,
    currency: "USD",
    cta: "Contact Sales",
    ctaHref: "mailto:sales@sonolynx.com?subject=Enterprise%20Plan%20Inquiry",
    supportLevel: "priority",
    stripePriceIdMonthly: "price_hospital_monthly_placeholder",
    stripePriceIdYearly: "price_hospital_yearly_placeholder",
    limits: {
      maxUsers: "unlimited",
      maxStudiesPerMonth: 5000,
      maxAiParserCredits: "unlimited",
      maxHl7Transmissions: "unlimited",
      maxReportTemplates: "all",
      storageGb: "custom",
    },
    features: {
      worksheetAbdomen: true,
      worksheetThyroid: true,
      worksheetOb: true,
      worksheetVascular: true,
      reportPdfExport: true,
      customLogo: true,
      removeSonolynxBranding: true,
      aiParser: true,
      dicomViewer: true,
      hl7Transmission: true,
      adminAnalytics: true,
      auditLogs: true,
      departmentIsolation: true,
      premiumTemplates: true,
      signOffWorkflow: true,
    },
    stripeLinkMonthly: "https://buy.stripe.com/fZu3cw1CGdPxcRUdRfdAk04",
    stripeLinkYearly: "https://buy.stripe.com/3cIeVe3KO12L2dgfZndAk07",
    highlightFeatures: [
      "Unlimited users",
      "5,000+ studies / month",
      "All worksheet modules & templates",
      "Full hospital branding",
      "Multi-department isolation",
      "Browser-native DICOM viewer",
      "HL7 transmission + retry queue",
      "Admin analytics & audit logs",
      "Doctor / radiologist sign-off workflow",
      "Priority support & integration help",
    ],
  },
];

export const YEARLY_DISCOUNT_LABEL = "Save 25%";

export function getPlan(slug: PlanSlug): Plan {
  const plan = PLANS.find((p) => p.slug === slug);
  if (!plan) throw new Error(`Unknown plan: ${slug}`);
  return plan;
}

export function formatPrice(plan: Plan, interval: BillingInterval): string {
  const price = interval === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
  if (price === null) return "Custom";
  if (price === 0) return "$0";
  return `$${price}`;
}

export const REPORT_TEMPLATES = [
  { name: "Standard Clinical", tier: "individual" },
  { name: "Modern Clean", tier: "clinic" },
  { name: "Compact Diagnostic", tier: "clinic" },
  { name: "Hospital Formal", tier: "clinic" },
  { name: "Radiology Executive", tier: "hospital" },
  { name: "Two-Page Detailed", tier: "hospital" },
  { name: "Minimal Letterhead", tier: "hospital" },
  { name: "Premium Specialist", tier: "hospital" },
] as const;
