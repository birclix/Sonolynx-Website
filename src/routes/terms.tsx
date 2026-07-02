import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | SonoLynx" },
      {
        name: "description",
        content:
          "Terms of Service for SonoLynx — the clinical ultrasound reporting platform. Read our usage policies, liability disclaimers, and compliance obligations.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20">
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-slate-500">
            Effective Date: January 1, 2025 &nbsp;·&nbsp; Last Updated: May 1, 2025
          </p>

          <div className="mt-10 space-y-10 text-slate-700">
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">1. Acceptance of Terms</h2>
              <p className="leading-relaxed">
                By accessing or using SonoLynx (the "Platform"), operated by Bricklix, you agree to
                be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, do
                not use the Platform. These Terms apply to all users, including sonographers,
                radiologists, clinical administrators, and institutional customers.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">2. Description of Service</h2>
              <p className="leading-relaxed">
                SonoLynx is a clinical workflow software platform designed for structured ultrasound
                reporting, patient registration, diagnostic worksheet management, DICOM image
                association, HL7 message transmission, and radiology report generation. SonoLynx
                does not provide medical advice, diagnosis, or treatment recommendations. All
                clinical decisions remain the sole responsibility of qualified medical professionals.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">3. Eligibility</h2>
              <p className="leading-relaxed">
                The Platform is intended for use by licensed healthcare facilities and qualified
                clinical personnel only. By registering, you represent that you are authorized to
                access protected health information (PHI) under applicable laws, including HIPAA
                (where applicable), and that your use complies with your organization's data
                governance policies.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">4. User Accounts &amp; Security</h2>
              <p className="leading-relaxed">
                You are responsible for maintaining the confidentiality of your account credentials.
                You must not share login details with unauthorized individuals. SonoLynx implements
                role-based access control (RBAC), automatic session timeouts, and full audit logging
                to support your compliance obligations. You must notify us immediately at{" "}
                <a href="mailto:connect@sonolynx.com" className="font-semibold text-teal-700 underline underline-offset-2">
                  connect@sonolynx.com
                </a>{" "}
                if you suspect any unauthorized access to your account.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">5. Acceptable Use</h2>
              <p className="leading-relaxed">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                <li>Use the Platform for any unlawful purpose or in violation of any applicable regulation.</li>
                <li>Attempt to reverse engineer, decompile, or disassemble any part of the Platform.</li>
                <li>Upload malicious code, viruses, or any content designed to disrupt Platform functionality.</li>
                <li>Use the Platform to store or transmit PHI outside of a properly executed Business Associate Agreement (BAA) with Bricklix.</li>
                <li>Resell, sublicense, or otherwise distribute access to the Platform without written consent.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">6. Data &amp; Privacy</h2>
              <p className="leading-relaxed">
                Your use of the Platform is also governed by our{" "}
                <a href="/privacy" className="font-semibold text-teal-700 underline underline-offset-2">
                  Privacy Policy
                </a>
                . SonoLynx processes clinical data only for the purposes of providing the Platform
                services. We do not sell patient data to third parties. All data is encrypted in
                transit (TLS 1.2+) and at rest (AES-256). Customers subject to HIPAA must execute a
                Business Associate Agreement with Bricklix prior to storing PHI on the Platform.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">7. Subscription &amp; Billing</h2>
              <p className="leading-relaxed">
                Access to certain features requires a paid subscription. Subscriptions are billed
                monthly or annually as selected at checkout. All fees are non-refundable except as
                expressly stated in writing. Bricklix reserves the right to modify pricing with 30
                days' written notice. Failure to pay may result in suspension or termination of
                access.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">8. Intellectual Property</h2>
              <p className="leading-relaxed">
                All software, interfaces, documentation, and content comprising the Platform are the
                exclusive property of Bricklix or its licensors. These Terms grant you a limited,
                non-exclusive, non-transferable license to use the Platform for its intended
                clinical workflow purpose. No ownership rights are transferred.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">9. Limitation of Liability</h2>
              <p className="leading-relaxed">
                To the fullest extent permitted by law, Bricklix shall not be liable for any
                indirect, incidental, special, consequential, or punitive damages arising from your
                use of the Platform, including but not limited to clinical errors resulting from
                incorrect data entry, system downtime, or third-party integration failures. The
                Platform is a workflow tool and does not replace clinical judgment.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">10. Termination</h2>
              <p className="leading-relaxed">
                Bricklix reserves the right to suspend or terminate your access to the Platform at
                any time for breach of these Terms, non-payment, or any conduct that poses a risk to
                other users or the Platform's integrity. You may terminate your account at any time
                by contacting support. Upon termination, your data will be retained for 30 days
                before permanent deletion, unless otherwise required by law.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">11. Changes to Terms</h2>
              <p className="leading-relaxed">
                Bricklix may update these Terms from time to time. We will notify registered users
                by email and update the "Last Updated" date at the top of this page. Continued use
                of the Platform after changes become effective constitutes acceptance of the revised
                Terms.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">12. Governing Law</h2>
              <p className="leading-relaxed">
                These Terms are governed by the laws of the State of Illinois, United States,
                without regard to its conflict of law provisions. Any disputes shall be resolved in
                the courts of DuPage County, Illinois.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">13. Contact</h2>
              <p className="leading-relaxed">
                For questions about these Terms, please contact us at{" "}
                <a
                  href="mailto:connect@sonolynx.com"
                  className="font-semibold text-teal-700 underline underline-offset-2"
                >
                  connect@sonolynx.com
                </a>{" "}
                or write to: Bricklix, 8402 Captons Ln, #104, Darien, IL 60561.
              </p>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
