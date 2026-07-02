import { useState } from "react";
import { CreditCard, ExternalLink, Lock, Sparkles, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { getPlan } from "@/lib/pricing/plans";
import { DEMO_USAGE, DEMO_BILLING_HISTORY } from "@/lib/demo-data";
import { canUseFeature, suggestUpgrade, type FeatureKey } from "@/lib/subscription/feature-gates";

type SubscriptionStatus =
  | "free"
  | "trialing"
  | "active"
  | "past_due"
  | "canceled"
  | "incomplete"
  | "expired";

const STATUS_LABEL: Record<SubscriptionStatus, { label: string; tone: string }> = {
  free: { label: "Free", tone: "bg-muted text-muted-foreground border-border" },
  trialing: { label: "Trialing", tone: "bg-accent/15 text-accent border-accent/30" },
  active: { label: "Active", tone: "bg-success/15 text-success border-success/30" },
  past_due: { label: "Past due", tone: "bg-warning/15 text-warning border-warning/30" },
  canceled: { label: "Canceled", tone: "bg-destructive/15 text-destructive border-destructive/30" },
  incomplete: { label: "Incomplete", tone: "bg-warning/15 text-warning border-warning/30" },
  expired: { label: "Expired", tone: "bg-destructive/15 text-destructive border-destructive/30" },
};

export function CurrentPlanBadge({ status }: { status: SubscriptionStatus }) {
  const s = STATUS_LABEL[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${s.tone}`}
    >
      {s.label}
    </span>
  );
}

export function UsageMeter({
  label,
  used,
  limit,
  unit = "",
}: {
  label: string;
  used: number;
  limit: number | "unlimited";
  unit?: string;
}) {
  const isUnlimited = limit === "unlimited" || limit === 0;
  const pct = isUnlimited ? 0 : Math.min(100, (used / (limit as number)) * 100);
  const tone = pct >= 95 ? "bg-destructive" : pct >= 75 ? "bg-warning" : "bg-gradient-primary";
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">
          {used}
          {unit} {isUnlimited ? "" : `/ ${limit}${unit}`}
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full ${tone} transition-[width]`}
          style={{ width: `${isUnlimited ? 6 : pct}%` }}
        />
      </div>
    </div>
  );
}

export function SubscriptionStatusCard() {
  const plan = getPlan(DEMO_USAGE.currentPlan);
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Current plan</div>
          <div className="mt-1 flex items-center gap-2">
            <h2 className="text-2xl font-semibold">{plan.name}</h2>
            <CurrentPlanBadge status="active" />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Billing: {DEMO_USAGE.billingInterval} · Next renewal {DEMO_USAGE.nextRenewal}
          </p>
        </div>
        <a
          href="/api/billing/create-portal-session"
          className="inline-flex shrink-0 items-center gap-2 rounded-md border border-border bg-background/40 px-3 py-2 text-sm hover:bg-card"
        >
          <CreditCard className="h-4 w-4" /> Manage Billing
        </a>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <UsageMeter
          label="Studies this month"
          used={DEMO_USAGE.studiesUsed}
          limit={DEMO_USAGE.studiesLimit}
        />
        <UsageMeter label="Users" used={DEMO_USAGE.usersUsed} limit={DEMO_USAGE.usersLimit} />
        <UsageMeter
          label="AI parser credits"
          used={DEMO_USAGE.aiCreditsUsed}
          limit={DEMO_USAGE.aiCreditsLimit}
        />
        <UsageMeter
          label="Storage"
          used={DEMO_USAGE.storageUsedGb}
          limit={DEMO_USAGE.storageLimitGb}
          unit=" GB"
        />
      </div>
    </div>
  );
}

export function LockedFeatureNotice({ feature, label }: { feature: FeatureKey; label: string }) {
  const target = suggestUpgrade(feature);
  if (!target) return null;
  const targetPlan = getPlan(target);
  const allowed = canUseFeature(DEMO_USAGE.currentPlan, feature);
  if (allowed) return null;
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card/40 p-4">
      <div className="flex items-start gap-3">
        <div className="rounded-md bg-primary/15 p-2 text-primary">
          <Lock className="h-4 w-4" />
        </div>
        <div>
          <div className="text-sm font-medium">{label}</div>
          <div className="text-xs text-muted-foreground">
            Available on the {targetPlan.name} plan.
          </div>
        </div>
      </div>
      <Link
        to="/pricing"
        className="rounded-md bg-gradient-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
      >
        Upgrade to {targetPlan.name}
      </Link>
    </div>
  );
}

export function BillingHistoryTable() {
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="grid grid-cols-5 border-b border-border bg-background/30 px-5 py-3 text-xs uppercase tracking-wider text-muted-foreground">
        <div>Invoice</div>
        <div>Date</div>
        <div>Plan</div>
        <div>Status</div>
        <div className="text-right">Amount</div>
      </div>
      {DEMO_BILLING_HISTORY.map((row) => (
        <div
          key={row.id}
          className="grid grid-cols-5 items-center border-b border-border/60 px-5 py-3 text-sm last:border-0"
        >
          <div className="font-mono text-xs">{row.id}</div>
          <div className="text-muted-foreground">{row.date}</div>
          <div>{row.plan}</div>
          <div>
            <CurrentPlanBadge status="active" />
          </div>
          <div className="text-right font-medium">{row.amount}</div>
        </div>
      ))}
    </div>
  );
}

export function PaymentMethodCard() {
  return (
    <div className="glass flex items-center justify-between rounded-2xl p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-md bg-primary/15 p-2 text-primary">
          <CreditCard className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-medium">Visa ending 4242</div>
          <div className="text-xs text-muted-foreground">Expires 09 / 2028</div>
        </div>
      </div>
      <a
        href="/api/billing/create-portal-session"
        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
      >
        Update <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}

export function UpgradeModal({
  open,
  onClose,
  feature,
}: {
  open: boolean;
  onClose: () => void;
  feature?: string;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur">
      <div className="glass relative w-full max-w-md rounded-2xl p-6 shadow-card">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
        <Sparkles className="h-6 w-6 text-primary" />
        <h3 className="mt-3 text-lg font-semibold">Upgrade your plan</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {feature
            ? `${feature} is available on a higher plan.`
            : "Unlock more studies, users, and premium features."}
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-md border border-border bg-background/40 px-3 py-2 text-sm"
          >
            Maybe later
          </button>
          <Link
            to="/pricing"
            onClick={onClose}
            className="rounded-md bg-gradient-primary px-3 py-2 text-sm font-medium text-primary-foreground"
          >
            View plans
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CancelPlanDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur">
      <div className="glass relative w-full max-w-md rounded-2xl p-6">
        <h3 className="text-lg font-semibold">Cancel subscription?</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your plan will remain active until the end of the current billing period. You can
          resubscribe at any time.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-md border border-border bg-background/40 px-3 py-2 text-sm"
          >
            Keep plan
          </button>
          <button
            onClick={onClose}
            className="rounded-md bg-destructive px-3 py-2 text-sm font-medium text-destructive-foreground"
          >
            Confirm cancel
          </button>
        </div>
      </div>
    </div>
  );
}
