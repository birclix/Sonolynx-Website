import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Minus, Sparkles, ArrowRight, Zap } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PLANS, formatPrice, type BillingInterval, type Plan } from "@/lib/pricing/plans";
import { SectionHeader } from "./SectionHeader";
import { cn } from "@/lib/utils";

export function BillingToggle({
  value,
  onChange,
}: {
  value: BillingInterval;
  onChange: (v: BillingInterval) => void;
}) {
  return (
    <div className="flex justify-center">
      <div className="relative inline-flex items-center gap-1 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 shadow-sm">
        <div
          className={cn(
            "absolute inset-y-1.5 w-[calc(50%-6px)] rounded-xl bg-white transition-all duration-300 ease-out shadow-md",
            value === "monthly" ? "left-1.5" : "left-[calc(50%+1.5px)]",
          )}
        />
        {(["monthly", "yearly"] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={cn(
              "relative z-10 flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold transition-colors duration-300",
              value === opt ? "text-slate-900" : "text-slate-400 hover:text-slate-600",
            )}
          >
            {opt === "monthly" ? "Monthly" : "Yearly"}
            {opt === "yearly" && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-widest",
                  value === opt ? "bg-teal-50 text-teal-600" : "bg-slate-100 text-slate-400",
                )}
              >
                -25%
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function PricingCards({
  interval,
  className = "",
}: {
  interval: BillingInterval;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-3", className)}>
      {PLANS.map((plan, i) => (
        <PricingCard key={plan.slug} plan={plan} interval={interval} index={i} />
      ))}
    </div>
  );
}

function PricingCard({
  plan,
  interval,
  index,
}: {
  plan: Plan;
  interval: BillingInterval;
  index: number;
}) {
  const price = formatPrice(plan, interval);
  const isCustom = plan.monthlyPrice === null;
  const showYearly = interval === "yearly" && plan.yearlyPrice && plan.yearlyPrice > 0;

  const checkoutHref =
    interval === "monthly" ? plan.stripeLinkMonthly : plan.stripeLinkYearly;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "relative flex flex-col rounded-[2.5rem] p-1.5 transition-all duration-500 group",
        plan.highlight
          ? "bg-gradient-to-br from-teal-500/30 via-slate-200/50 to-slate-200/50 shadow-[0_20px_50px_-12px_rgba(13,41,93,0.15)] scale-[1.03] z-10"
          : "bg-slate-100/80 border border-slate-200/60 hover:border-slate-300 hover:scale-[1.01] shadow-sm hover:shadow-xl hover:shadow-slate-200/50",
      )}
    >
      {plan.highlight && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-xl flex items-center gap-1.5">
          <Zap className="h-3 w-3 fill-current text-teal-400" />
          Most Popular
        </div>
      )}

      <div className="flex flex-col flex-1 rounded-[2.25rem] bg-white p-10">
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">{plan.name}</h3>
          <p className="text-[15px] text-slate-500 font-medium leading-relaxed">{plan.tagline}</p>
        </div>

        <div className="mb-8">
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-black tracking-tighter text-slate-900">{price}</span>
            {!isCustom && plan.monthlyPrice !== 0 && (
              <span className="text-sm text-slate-400 font-bold">/month</span>
            )}
          </div>
          {showYearly && (
            <p className="mt-2 text-[10px] font-black uppercase tracking-widest text-teal-600">
              billed yearly
            </p>
          )}
        </div>

        <a
          href={checkoutHref || plan.ctaHref}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-black transition-all active:scale-[0.98] uppercase tracking-widest",
            plan.highlight
              ? "bg-gradient-primary text-white shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30"
              : "border border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100",
          )}
        >
          {plan.cta}
          {plan.highlight && <ArrowRight className="h-4 w-4" />}
        </a>

        <div className="mt-10 space-y-4">
          <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
            Included Features
          </div>
          {plan.highlightFeatures.map((f) => (
            <div key={f} className="flex items-start gap-3">
              <div className="h-5 w-5 rounded-full bg-teal-50 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="h-3 w-3 text-teal-600" />
              </div>
              <span className="text-[13px] text-slate-600 font-medium leading-relaxed">{f}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ────────── Plan comparison table ────────── */

type Row = {
  label: string;
  values: [string | boolean, string | boolean, string | boolean];
};

const ROWS: Row[] = [
  { label: "Users", values: ["1", "Up to 5", "Unlimited"] },
  { label: "Studies / month", values: ["25", "500", "5,000+"] },
  {
    label: "Worksheet modules",
    values: ["Abdomen only", "Abdomen, Thyroid, OB, Vascular", "All modules"],
  },
  { label: "Report templates", values: ["1 standard", "3 professional", "All templates"] },
  { label: "Custom logo", values: [false, true, true] },
  { label: "Remove Sonolynx branding", values: [false, true, true] },
  { label: "AI Smart Parser", values: [false, true, true] },
  { label: "DICOM Viewer", values: [false, false, true] },
  { label: "HL7 Transmission", values: [false, "Add-on", true] },
  { label: "Admin Analytics", values: [false, "Basic", "Advanced"] },
  { label: "Audit Logs", values: [false, false, true] },
  { label: "Department Isolation", values: [false, false, true] },
  { label: "Sign-off Workflow", values: [false, true, true] },
  { label: "Support", values: ["Community", "Email", "Priority"] },
];

export function PlanComparisonTable() {
  return (
    <div
      id="compare"
      className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-xl shadow-slate-100"
    >
      <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] border-b border-slate-100 bg-slate-50/50 px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
        <div>Feature</div>
        <div className="text-center">Free</div>
        <div className="text-center text-teal-600">Clinic</div>
        <div className="text-center">Enterprise</div>
      </div>
      <div className="divide-y divide-slate-100">
        {ROWS.map((row, i) => (
          <div
            key={row.label}
            className={cn(
              "grid grid-cols-[1.5fr_1fr_1fr_1fr] items-center px-8 py-5 text-sm transition-colors hover:bg-slate-50",
              i % 2 === 0 ? "bg-white" : "bg-slate-50/20",
            )}
          >
            <div className="text-slate-600 font-bold">{row.label}</div>
            {row.values.map((v, idx) => (
              <Cell key={idx} value={v} highlighted={idx === 1} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Cell({ value, highlighted }: { value: string | boolean; highlighted?: boolean }) {
  return (
    <div
      className={cn(
        "text-center transition-colors",
        highlighted ? "text-teal-600 font-bold" : "text-slate-500",
      )}
    >
      {typeof value === "boolean" ? (
        value ? (
          <Check className="mx-auto h-4 w-4 text-emerald-500" />
        ) : (
          <Minus className="mx-auto h-4 w-4 opacity-20" />
        )
      ) : (
        <span className="text-[13px] font-medium">{value}</span>
      )}
    </div>
  );
}

export function PricingSection() {
  const [interval, setInterval] = useState<BillingInterval>("monthly");
  return (
    <section id="pricing" className="py-24 relative bg-white">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          eyebrow="Pricing"
          title="Plans built for imaging teams"
          subtitle="Start free. Upgrade when you need branded reports, AI assistance, HL7 transmission, or department-level isolation."
        />

        <div className="mt-12">
          <BillingToggle value={interval} onChange={setInterval} />
        </div>

        <PricingCards interval={interval} className="mt-16" />

        <p className="mt-10 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed max-w-2xl mx-auto">
          Enterprise pricing depends on deployment size, integrations, and support requirements.
          Prices are placeholders and can be changed before launch.
        </p>

        <div className="mt-32">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
              Compare every feature
            </h3>
            <div className="h-1 w-12 bg-teal-500/20 mx-auto rounded-full" />
          </div>
          <PlanComparisonTable />
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            to="/account/subscription"
            className="group inline-flex items-center gap-2 text-sm font-bold text-teal-600 hover:text-teal-700 transition-colors"
          >
            Explore the clinical workspace
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
