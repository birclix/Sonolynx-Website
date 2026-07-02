import { PLANS, type PlanSlug, type Plan } from "@/lib/pricing/plans";

export type FeatureKey =
  | "worksheet_abdomen"
  | "worksheet_thyroid"
  | "worksheet_ob"
  | "worksheet_vascular"
  | "report_pdf_export"
  | "custom_logo"
  | "ai_parser"
  | "dicom_viewer"
  | "hl7_transmission"
  | "admin_analytics"
  | "audit_logs"
  | "department_isolation"
  | "premium_templates"
  | "sign_off_workflow";

const FEATURE_MAP: Record<FeatureKey, keyof Plan["features"]> = {
  worksheet_abdomen: "worksheetAbdomen",
  worksheet_thyroid: "worksheetThyroid",
  worksheet_ob: "worksheetOb",
  worksheet_vascular: "worksheetVascular",
  report_pdf_export: "reportPdfExport",
  custom_logo: "customLogo",
  ai_parser: "aiParser",
  dicom_viewer: "dicomViewer",
  hl7_transmission: "hl7Transmission",
  admin_analytics: "adminAnalytics",
  audit_logs: "auditLogs",
  department_isolation: "departmentIsolation",
  premium_templates: "premiumTemplates",
  sign_off_workflow: "signOffWorkflow",
};

export const planFeatures = Object.fromEntries(PLANS.map((p) => [p.slug, p.features])) as Record<
  PlanSlug,
  Plan["features"]
>;

export function canUseFeature(plan: PlanSlug, feature: FeatureKey): boolean {
  return planFeatures[plan][FEATURE_MAP[feature]];
}

export function getPlanLimits(plan: PlanSlug) {
  return PLANS.find((p) => p.slug === plan)!.limits;
}

export interface UsageSnapshot {
  studiesUsed: number;
  usersUsed: number;
  aiParserCreditsUsed: number;
  hl7TransmissionsUsed: number;
  storageUsedGb: number;
}

export interface UsageCheck {
  ok: boolean;
  reason?: string;
}

export function checkUsageLimit(plan: PlanSlug, usage: Partial<UsageSnapshot>): UsageCheck {
  const limits = getPlanLimits(plan);

  if (
    typeof limits.maxStudiesPerMonth === "number" &&
    (usage.studiesUsed ?? 0) >= limits.maxStudiesPerMonth
  ) {
    return {
      ok: false,
      reason: `Monthly study limit reached (${limits.maxStudiesPerMonth}).`,
    };
  }
  if (typeof limits.maxUsers === "number" && (usage.usersUsed ?? 0) >= limits.maxUsers) {
    return { ok: false, reason: `User seat limit reached (${limits.maxUsers}).` };
  }
  return { ok: true };
}

/**
 * Friendly upgrade target for a locked feature.
 * Returns the cheapest plan that unlocks the requested feature.
 */
export function suggestUpgrade(feature: FeatureKey): PlanSlug | null {
  for (const plan of PLANS) {
    if (plan.features[FEATURE_MAP[feature]]) return plan.slug;
  }
  return null;
}
