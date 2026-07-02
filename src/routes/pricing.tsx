import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { BillingToggle, PricingCards, PlanComparisonTable } from "@/components/site/Pricing";
import { FAQSection, CTASection } from "@/components/site/LandingSections";
import type { BillingInterval } from "@/lib/pricing/plans";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing | Sonolynx — Plans for Clinics & Hospitals" },
      {
        name: "description",
        content:
          "Simple Sonolynx pricing for individuals, clinics, and hospitals. Free, Clinic, and Hospital plans with monthly or yearly billing.",
      },
      { property: "og:title", content: "Sonolynx Pricing — Free, Clinic, Hospital" },
      {
        property: "og:description",
        content:
          "Compare Sonolynx plans. Start free, scale to clinic or hospital with HL7, DICOM, AI parser, and audit logs.",
      },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  const [interval, setInterval] = useState<BillingInterval>("monthly");
  return (
    <>
      <Navbar />
      <main className="pt-32">
        <section className="relative overflow-hidden pb-12">
          <div className="absolute inset-0 -z-10 bg-grid opacity-30" />
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <span className="eyebrow mb-6">Pricing</span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
              Plans built for <span className="text-teal-600">imaging teams</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 font-medium leading-relaxed">
              Start free. Upgrade when you need branded reports, AI assistance, HL7 transmission, or
              department-level isolation.
            </p>
            <div className="mt-8 flex justify-center">
              <BillingToggle value={interval} onChange={setInterval} />
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <PricingCards interval={interval} />
            <p className="mt-6 text-center text-xs text-muted-foreground">
              Hospital pricing depends on deployment size, integrations, and support requirements.
              Prices are placeholders and can be changed before launch.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 tracking-tight">
              Compare every feature
            </h2>
            <PlanComparisonTable />
          </div>
        </section>

        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
