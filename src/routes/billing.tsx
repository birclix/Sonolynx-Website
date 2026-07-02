import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import {
  BillingHistoryTable,
  PaymentMethodCard,
  SubscriptionStatusCard,
} from "@/components/dashboard/Subscription";

export const Route = createFileRoute("/billing")({
  head: () => ({
    meta: [
      { title: "Billing | Sonolynx" },
      { name: "description", content: "Manage Sonolynx billing, invoices, and payment methods." },
    ],
  }),
  component: () => (
    <>
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h1 className="text-3xl font-semibold tracking-tight">Billing</h1>
          <SubscriptionStatusCard />
          <PaymentMethodCard />
          <BillingHistoryTable />
        </div>
      </main>
      <Footer />
    </>
  ),
});
