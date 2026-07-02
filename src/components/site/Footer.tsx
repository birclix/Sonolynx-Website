import { Link } from "@tanstack/react-router";
import { Mail, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const COLS = [
  {
    title: "Product",
    links: [
      { label: "Workflow", href: "/#workflow" },
      { label: "Worksheets", href: "/#worksheets" },
      { label: "Reporting", href: "/#reporting" },
      { label: "Admin Dashboard", href: "/#admin" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Security", href: "/#security" },
      { label: "HL7 Ready", href: "/#features" },
      { label: "DICOM", href: "/#features" },
      { label: "AI Parser", href: "/#ai" },
    ],
  },
  {
    title: "Pricing",
    links: [
      { label: "Free Tier", href: "/pricing" },
      { label: "Clinic", href: "/pricing" },
      { label: "Hospital", href: "/pricing" },
      { label: "Compare Plans", href: "/pricing#compare" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#problem" },
      { label: "Contact", href: "/contact" },
      { label: "Support", href: "/contact" },
      { label: "Demo", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-slate-200 bg-slate-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-[400px] bg-[radial-gradient(circle_at_50%_100%,rgba(13,41,93,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 relative">
        <div className="grid gap-12 lg:grid-cols-6 lg:gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Link to="/">
              <Logo loading="lazy" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-500 font-medium">
              The modern clinical workflow platform for structured ultrasound reporting and
              radiology data management.
            </p>
            <div className="flex gap-4">
              <a
                href="mailto:connect@sonolynx.com"
                aria-label="Email support"
                className="h-10 w-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-teal-600 hover:border-teal-200 transition-all shadow-sm"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <div className="space-y-1 text-sm text-slate-500">
              <p>connect@sonolynx.com</p>
              <p>+1 (224) 844 5596</p>
              <p>8402 Captons Ln, #104, Darien, IL 60561</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4 sm:grid-cols-4">
            {COLS.map((col) => (
              <div key={col.title}>
                <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-900 mb-6">
                  {col.title}
                </h4>
                <ul className="space-y-4">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="group flex items-center text-[13px] font-medium text-slate-500 transition-colors hover:text-teal-600"
                      >
                        {l.label}
                        {l.href.includes("mailto") && (
                          <ArrowUpRight className="ml-1.5 h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -translate-y-0.5" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-slate-200">
          <div className="grid gap-6 md:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <p className="text-[13px] text-slate-500 leading-relaxed max-w-2xl">
                SonoLynx is a clinical workflow software platform. It does not provide medical
                advice, diagnosis, or treatment. All clinical decisions must be verified by a
                qualified medical professional.
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                © {new Date().getFullYear()} SonoLynx. All rights reserved.
              </p>
              <p className="text-[11px] text-slate-400">
                Engineered by{" "}
                <span className="font-semibold text-slate-500">Bricklix</span>
              </p>
            </div>
            <div className="flex gap-6 md:justify-end">
              <a
                href="/privacy"
                className="text-[11px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="text-[11px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
