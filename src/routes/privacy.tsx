import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | SonoLynx" },
      {
        name: "description",
        content:
          "Privacy Policy for SonoLynx. Learn how we handle clinical data, patient information, and security compliance in our ultrasound reporting platform.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20">
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-slate-500">
            Effective Date: January 1, 2025 &nbsp;·&nbsp; Last Updated: May 1, 2025
          </p>

          <div className="mt-10 space-y-10 text-slate-700">
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">1. Introduction</h2>
              <p className="leading-relaxed">
                SonoLynx ("we," "us," or "our"), operated by Bricklix, is committed to protecting the
                privacy and security of your data. This Privacy Policy explains how we collect, use,
                disclose, and safeguard information when you use our clinical ultrasound reporting
                platform. We prioritize the security of protected health information (PHI) and
                maintain strict adherence to healthcare data standards.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">2. Information We Collect</h2>
              <p className="leading-relaxed">
                We collect information necessary to provide and improve our services, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                <li><strong>Account Information:</strong> Name, professional email address, facility name, and login credentials.</li>
                <li><strong>Clinical Data:</strong> Patient demographics, ultrasound measurements, clinical findings, and diagnostic images uploaded by users.</li>
                <li><strong>Usage Data:</strong> Log data, IP addresses, browser types, and interaction telemetry to monitor system performance and security.</li>
                <li><strong>Support Data:</strong> Information provided during customer support requests or sales inquiries.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">3. How We Use Your Information</h2>
              <p className="leading-relaxed">
                We use the collected information for the following purposes:
              </p>
              <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                <li>To provide, operate, and maintain the SonoLynx platform.</li>
                <li>To facilitate the generation and transmission of clinical reports and HL7 messages.</li>
                <li>To ensure compliance with healthcare regulations (e.g., HIPAA audit logs).</li>
                <li>To provide technical support and respond to inquiries.</li>
                <li>To monitor system health and prevent unauthorized access or fraudulent activity.</li>
                <li>To improve the Platform's clinical logic and user experience.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">4. Data Security</h2>
              <p className="leading-relaxed">
                Security is at the core of SonoLynx. We implement enterprise-grade security measures:
              </p>
              <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                <li><strong>Encryption:</strong> All data is encrypted in transit using TLS 1.2+ and at rest using AES-256.</li>
                <li><strong>Access Control:</strong> Granular role-based access control (RBAC) ensures users only see data they are authorized to access.</li>
                <li><strong>Audit Logs:</strong> Comprehensive logging of all data access and modifications to support HIPAA compliance.</li>
                <li><strong>Infrastructure:</strong> Hosted on secure, HIPAA-compliant cloud infrastructure with regular vulnerability assessments.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">5. Disclosure of Information</h2>
              <p className="leading-relaxed">
                We do not sell, rent, or trade your personal or clinical data. We may disclose
                information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                <li><strong>Service Providers:</strong> To trusted third-party vendors who assist in operating our Platform (e.g., cloud hosting, email delivery) under strict confidentiality agreements.</li>
                <li><strong>Legal Obligations:</strong> If required by law, subpoena, or to protect the safety and rights of SonoLynx or its users.</li>
                <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, subject to continued privacy protections.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">6. Patient Data &amp; HIPAA</h2>
              <p className="leading-relaxed">
                SonoLynx acts as a "Business Associate" under HIPAA for our clinical customers. We
                process patient data solely on behalf of our customers and according to the terms of
                a signed Business Associate Agreement (BAA). We do not use patient data for marketing
                or any purpose other than providing the Platform services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">7. Your Rights</h2>
              <p className="leading-relaxed">
                Depending on your jurisdiction and organization, you may have the right to access,
                correct, or delete your account information. Requests related to patient data should
                be directed to the healthcare provider who entered the information into the Platform.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">8. Changes to This Policy</h2>
              <p className="leading-relaxed">
                We may update this Privacy Policy periodically. We will notify you of any material
                changes by email or through a notice on the Platform. Continued use after such
                updates constitutes your acknowledgment of the revised policy.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900">9. Contact Us</h2>
              <p className="leading-relaxed">
                If you have questions or concerns about this Privacy Policy or our data practices,
                please contact us at:
              </p>
              <p className="leading-relaxed font-semibold">
                SonoLynx Privacy Team<br />
                Email: <a href="mailto:connect@sonolynx.com" className="text-teal-700 underline underline-offset-2">connect@sonolynx.com</a><br />
                Address: 8402 Captons Ln, #104, Darien, IL 60561
              </p>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
