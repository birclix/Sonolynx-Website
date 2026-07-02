import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import {
  SubscriptionStatusCard,
  BillingHistoryTable,
  PaymentMethodCard,
  LockedFeatureNotice,
  UpgradeModal,
  CancelPlanDialog,
} from "@/components/dashboard/Subscription";

export const Route = createFileRoute("/account/subscription")({
  head: () => ({
    meta: [
      { title: "Your Subscription | Sonolynx" },
      {
        name: "description",
        content: "Manage your Sonolynx plan, usage, billing, and payment method.",
      },
    ],
  }),
  component: SubPage,
});

function SubPage() {
  const [upgrade, setUpgrade] = useState(false);
  const [cancel, setCancel] = useState(false);
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Subscription</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Plan, usage, and billing for your organization.
              </p>
            </div>
            <Link
              to="/billing"
              className="rounded-md border border-border bg-card/40 px-3 py-2 text-sm hover:bg-card"
            >
              Billing details
            </Link>
          </div>

          <SubscriptionStatusCard />

          <h2 className="mt-10 mb-3 text-lg font-semibold">Locked features</h2>
          <div className="space-y-3">
            <LockedFeatureNotice feature="dicom_viewer" label="Browser-native DICOM viewer" />
            <LockedFeatureNotice
              feature="hl7_transmission"
              label="HL7 transmission & retry queue"
            />
            <LockedFeatureNotice feature="audit_logs" label="Immutable audit logs" />
            <LockedFeatureNotice
              feature="department_isolation"
              label="Department-level data isolation"
            />
          </div>

          <h2 className="mt-10 mb-3 text-lg font-semibold">Payment method</h2>
          <PaymentMethodCard />

          <h2 className="mt-10 mb-3 text-lg font-semibold">Billing history</h2>
          <BillingHistoryTable />

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => setUpgrade(true)}
              className="rounded-md bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              Upgrade plan
            </button>
            <button
              onClick={() => setCancel(true)}
              className="rounded-md border border-border bg-card/40 px-4 py-2 text-sm text-destructive hover:bg-card"
            >
              Cancel plan
            </button>
          </div>
        </div>
        <UpgradeModal open={upgrade} onClose={() => setUpgrade(false)} />
        <CancelPlanDialog open={cancel} onClose={() => setCancel(false)} />
      </main>
      <Footer />
    </>
  );
}
