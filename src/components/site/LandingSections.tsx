import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Users,
  ClipboardCheck,
  FileText,
  Database,
  ShieldAlert,
  Layers,
  ShieldCheck,
  Cpu,
  Search,
  Lock,
  LayoutDashboard,
  Server,
  Bell,
  History,
  Monitor,
  CheckCircle2,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { MediaPlaceholder, DashboardPlaceholder, ReportPlaceholder } from "../ui/MediaPlaceholder";
import { Typewriter } from "../ui/Typewriter";
import { cn } from "@/lib/utils";
import { useModals } from "@/hooks/useModals";

/* ────────── PROBLEM SECTION ────────── */

const PROBLEMS = [
  {
    title: "Manual Registration",
    desc: "Typing patient details into multiple systems leads to errors and delays.",
    icon: Users,
  },
  {
    title: "Fragmented Sheets",
    desc: "Paper worksheets or basic forms lack validation and structured data capture.",
    icon: ClipboardCheck,
  },
  {
    title: "Reporting Bottlenecks",
    desc: "Transcribing findings into static templates is slow and inconsistent.",
    icon: FileText,
  },
  {
    title: "Data Silos",
    desc: "Imaging data stuck in proprietary systems without HL7 or DICOM interoperability.",
    icon: Database,
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="py-24 relative bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Challenge"
          title="Clinical teams are drowning in administrative overhead"
          subtitle="Modern radiology departments need more than just a viewer. They need a unified workflow from registration to results."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, y: -5 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.15,
                duration: 0.8,
                scale: { type: "spring", stiffness: 300, damping: 20 },
                y: { type: "spring", stiffness: 300, damping: 20 },
              }}
              className="group p-10 rounded-[2.5rem] problem-card cursor-default"
            >
              <div className="icon-box w-14 h-14 mb-8">
                <item.icon className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-[14px] leading-relaxed text-slate-500 font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────── WORKFLOW SECTION (REDESIGNED) ────────── */

const STEPS = [
  {
    title: "Register Patient",
    desc: "Capture demographics and clinical history in seconds.",
    icon: Users,
    iconColor: "text-[#0284c7]",
    bgGlow: "bg-[#0284c7]/15",
    badgeBg: "bg-[#0284c7] text-white border-white",
  },
  {
    title: "Open Worklist",
    desc: "Access the unified clinical queue to manage assignments.",
    icon: LayoutDashboard,
    iconColor: "text-[#6366f1]",
    bgGlow: "bg-[#6366f1]/15",
    badgeBg: "bg-[#6366f1] text-white border-white",
  },
  {
    title: "Complete Worksheet",
    desc: "Logic-based data capture with built-in validation.",
    icon: ClipboardCheck,
    iconColor: "text-[#10b981]",
    bgGlow: "bg-[#10b981]/15",
    badgeBg: "bg-[#10b981] text-white border-white",
  },
  {
    title: "Generate Report",
    desc: "Convert findings into branded, professional PDF reports.",
    icon: FileText,
    iconColor: "text-[#f59e0b]",
    bgGlow: "bg-[#f59e0b]/15",
    badgeBg: "bg-[#f59e0b] text-white border-white",
  },
  {
    title: "Review & Sign",
    desc: "Radiologists sign-off with secure electronic signatures.",
    icon: ShieldCheck,
    iconColor: "text-[#f43f5e]",
    bgGlow: "bg-[#f43f5e]/15",
    badgeBg: "bg-[#f43f5e] text-white border-white",
  },
  {
    title: "Transmit via HL7",
    desc: "Push data directly back to HIS/RIS and DICOM archives.",
    icon: Server,
    iconColor: "text-[#06b6d4]",
    bgGlow: "bg-[#06b6d4]/15",
    badgeBg: "bg-[#06b6d4] text-white border-white",
  },
];

export function WorkflowSection() {
  return (
    <section id="workflow" className="py-24 relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          eyebrow="The Workflow"
          title="Enterprise-grade reporting, accelerated"
          subtitle="A seamless six-step timeline designed to eliminate clicks and maximize accuracy."
          className="mb-16"
        />

        <div className="relative">
          {/* Horizontal Connector Line (Desktop) */}
          <div className="absolute top-10 left-[8%] right-[8%] hidden h-[2px] bg-slate-200 lg:block z-0 overflow-hidden rounded-full">
            {/* Animated Light Beam */}
            <motion.div
              className="absolute top-0 bottom-0 w-36 bg-gradient-to-r from-transparent via-teal-500 to-transparent shadow-[0_0_12px_#14b8a6]"
              initial={{ left: "-20%" }}
              animate={{ left: "110%" }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
                repeatDelay: 1.5,
              }}
            />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                {/* Icon Container */}
                <div className="mb-5 relative">
                  <div className={cn("absolute inset-0 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity", step.bgGlow)} />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white border border-slate-200 shadow-sm relative transition-all p-4 group-hover:border-slate-300"
                  >
                    <step.icon strokeWidth={1.25} className={cn("h-8 w-8 transition-transform group-hover:scale-110", step.iconColor)} />
                  </motion.div>
                  {/* Step Number Badge */}
                  <div className={cn("absolute -top-2.5 -right-2.5 h-6 w-6 rounded-full flex items-center justify-center text-xs font-black border-2 shadow-sm z-20", step.badgeBg)}>
                    {i + 1}
                  </div>
                </div>

                {/* Vertical Connector Line (Mobile) */}
                {i < STEPS.length - 1 && (
                  <div className="absolute top-20 bottom-0 left-1/2 w-px border-l border-dashed border-slate-200 sm:hidden -z-0" />
                )}

                <h4 className="text-sm font-bold text-slate-900 mb-2 leading-tight px-2">
                  {step.title}
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

/* ────────── PRODUCT SHOWCASE (TABS) ────────── */

const TABS = [
  {
    id: "worklist",
    label: "Patient Queue",
    title: "Intelligent Worklist Management",
    desc: "Real-time status tracking for every patient in your facility. Monitor time-in-system, critical findings, and reporting progress at a glance.",
    icon: LayoutDashboard,
    features: [
      "Real-time patient status updates",
      "Critical findings alerts",
      "Seamless HL7 integration",
    ],
  },
  {
    id: "worksheets",
    label: "Worksheets",
    title: "Structured Clinical Worksheets",
    desc: "Abdomen, Thyroid, OB, and Vascular modules with built-in logic. Eliminate missed data points with forced validation and standardized inputs.",
    icon: ClipboardCheck,
    features: [
      "Customizable templates",
      "Smart validation rules",
      "Auto-calculations & biometry",
    ],
  },
  {
    id: "reporting",
    label: "Reporting",
    title: "One-Click Report Generation",
    desc: "Beautifully formatted professional reports. Fully customized with your facility's branding and signature lines.",
    icon: FileText,
    features: [
      "Facility-branded templates",
      "Digital signatures",
      "Direct PACS/RIS export",
    ],
  },
  {
    id: "admin",
    label: "Admin Controls",
    title: "Role-Based Security & Audit Logs",
    desc: "Complete HIPAA-compliant audit trails, department isolation, and granular user permissions to manage large clinical teams.",
    icon: ShieldCheck,
    features: [
      "Granular user permissions",
      "HIPAA-compliant audit logs",
      "Multi-department isolation",
    ],
  },
];

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === activeTab)!;

  // Auto-play slideshow with reset-on-click
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (prefersReducedMotion || isMobile) {
      return;
    }

    const timer = setTimeout(() => {
      setActiveTab((prev) => {
        const currentIndex = TABS.findIndex((t) => t.id === prev);
        const nextIndex = (currentIndex + 1) % TABS.length;
        return TABS[nextIndex].id;
      });
    }, 20000); // 20 seconds per tab

    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <section id="product" className="py-24 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Platform"
          title="The modern clinical hub"
          subtitle="Replace legacy disjointed tools with a unified experience designed by clinical workflow experts."
        />

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold transition-all active:scale-[0.98]",
                activeTab === tab.id
                  ? "bg-slate-900 text-white shadow-lg"
                  : "bg-white text-slate-500 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm",
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="grid gap-12 lg:grid-cols-2 lg:items-start"
            >
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-slate-900 tracking-tight leading-tight">
                    {current.title}
                  </h3>
                  <p className="text-lg text-slate-600 leading-relaxed">{current.desc}</p>
                </div>

                <ul className="space-y-4">
                  {current.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="h-5 w-5 rounded-full bg-teal-50 flex items-center justify-center">
                        <CheckCircle2 className="h-3 w-3 text-teal-600" />
                      </div>
                      <span className="text-sm font-bold text-slate-700">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button className="inline-flex items-center gap-2 rounded-xl bg-slate-900/5 px-6 py-3 text-sm font-black text-slate-900 hover:bg-slate-900/10 transition-all uppercase tracking-widest">
                  Explore {current.label}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 bg-teal-500/5 blur-3xl rounded-[3rem] pointer-events-none" />
                {activeTab === "worklist" && (
                  <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200 bg-slate-50 p-4 sm:p-6">
                    <img
                      src="/screenshots/worklis.PNG"
                      alt="Patient Worklist"
                      className="w-full h-auto rounded-xl border border-slate-200 shadow-sm"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                    <div className="hidden p-8 text-center text-slate-400 text-sm [&:only-child]:flex flex-col items-center gap-2">
                      <LayoutDashboard className="h-8 w-8 opacity-30" />
                      Patient Queue Interface
                    </div>
                  </div>
                )}
                {activeTab === "worksheets" && (
                  <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200 bg-slate-50 p-4 sm:p-6">
                    <img
                      src="/screenshots/worksheet.png"
                      alt="Clinical Worksheet"
                      className="w-full h-auto rounded-xl border border-slate-200 shadow-sm"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
                {activeTab === "reporting" && (
                  <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200 bg-slate-50 p-4 sm:p-6">
                    <img
                      src="/screenshots/report.png"
                      alt="Report Preview"
                      className="w-full h-auto rounded-xl border border-slate-200 shadow-sm"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
                {activeTab === "admin" && (
                  <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200 bg-slate-50 p-4 sm:p-6">
                    <img
                      src="/screenshots/admin-board.png"
                      alt="Admin Dashboard"
                      className="w-full h-auto rounded-xl border border-slate-200 shadow-sm"
                      onError={(e) => { (e.target as HTMLImageElement).style.display='none'; }}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ────────── FEATURES GRID ────────── */

const FEATURES = [
  {
    title: "HL7 Transmission",
    desc: "Seamlessly push signed reports directly into your facility's HIS/RIS via standard HL7 messages.",
    icon: Server,
    color: "text-[#06b6d4]",
    bg: "bg-[#06b6d4]/10 border-[#06b6d4]/20",
    hoverBg: "group-hover:bg-[#06b6d4]/20 group-hover:border-[#06b6d4]/30",
  },
  {
    title: "AI Smart Parser",
    desc: "Our AI helps extract clinical findings from unstructured notes and auto-populates worksheets.",
    icon: Cpu,
    color: "text-[#8b5cf6]",
    bg: "bg-[#8b5cf6]/10 border-[#8b5cf6]/20",
    hoverBg: "group-hover:bg-[#8b5cf6]/20 group-hover:border-[#8b5cf6]/30",
  },
  {
    title: "DICOM Interop",
    desc: "View and attach DICOM images directly to clinical worksheets for comprehensive documentation.",
    icon: Monitor,
    color: "text-[#0284c7]",
    bg: "bg-[#0284c7]/10 border-[#0284c7]/20",
    hoverBg: "group-hover:bg-[#0284c7]/20 group-hover:border-[#0284c7]/30",
  },
  {
    title: "Department Isolation",
    desc: "Multi-tenant architecture allows large healthcare systems to isolate clinical data between departments.",
    icon: Layers,
    color: "text-[#f43f5e]",
    bg: "bg-[#f43f5e]/10 border-[#f43f5e]/20",
    hoverBg: "group-hover:bg-[#f43f5e]/20 group-hover:border-[#f43f5e]/30",
  },
  {
    title: "Advanced Analytics",
    desc: "Monitor turnaround times, report volumes, and clinical trends with built-in BI dashboards.",
    icon: LayoutDashboard,
    color: "text-[#f59e0b]",
    bg: "bg-[#f59e0b]/10 border-[#f59e0b]/20",
    hoverBg: "group-hover:bg-[#f59e0b]/20 group-hover:border-[#f59e0b]/30",
  },
  {
    title: "Audit Trails",
    desc: "Complete HIPAA-compliant logs of every action taken within the clinical environment.",
    icon: History,
    color: "text-[#10b981]",
    bg: "bg-[#10b981]/10 border-[#10b981]/20",
    hoverBg: "group-hover:bg-[#10b981]/20 group-hover:border-[#10b981]/30",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Power Features"
          title="Beyond the basics"
          subtitle="Professional tools for professional clinical teams."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group p-10 rounded-[2.5rem] premium-card"
            >
              <div className={cn("flex items-center justify-center w-14 h-14 rounded-2xl mb-8 border transition-all duration-300 group-hover:scale-110", item.bg, item.hoverBg)}>
                <item.icon className={cn("h-6 w-6 transition-transform duration-300", item.color)} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-[14px] leading-relaxed text-slate-500 font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────── AI PARSER SECTION (FIXED EXPORT) ────────── */

export function AIParserSection() {
  return (
    <section id="ai" className="py-24 bg-slate-50/50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start pt-4">
          <div className="space-y-8">
            <SectionHeader
              align="left"
              eyebrow="AI Intelligence"
              title="Automate clinical data extraction"
              subtitle="Our integrated AI parser analyzes unstructured sonographer notes and auto-populates structured worksheet fields with high accuracy."
            />

            <div className="space-y-4">
              {[
                "Reduces transcription time by up to 40%",
                "Minimizes manual entry errors",
                "Supports complex clinical terminology",
                "Context-aware clinical logic",
              ].map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-teal-100 flex items-center justify-center">
                    <Cpu className="h-3.5 w-3.5 text-teal-600" />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 bg-teal-500/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="grid gap-4">
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">
                  Input: Unstructured Note
                </div>
                <p className="text-sm text-slate-600 font-medium leading-relaxed italic">
                  \"The liver is mildly enlarged with increased echogenicity consistent with fatty
                  infiltration. No focal lesions. CBD measures 5mm.\"
                </p>
              </div>
              <div className="flex justify-center">
                <div className="h-10 w-px border-l border-dashed border-slate-300" />
              </div>
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-teal-400 mb-4">
                  Output: Structured Data
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-[11px] font-bold">
                    <span className="text-slate-400">Liver Size</span>
                    <span className="text-white uppercase tracking-widest">Mildly Enlarged</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold">
                    <span className="text-slate-400">Echogenicity</span>
                    <span className="text-teal-400 uppercase tracking-widest">
                      Increased (Fatty)
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold">
                    <span className="text-slate-400">CBD</span>
                    <span className="text-white uppercase tracking-widest">5mm</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────── DICOM / IMAGE SECTION (FIXED EXPORT) ────────── */

export function DICOMSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start pt-4">
          <div className="order-2 lg:order-1">
            <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200 bg-slate-50 p-4 sm:p-6">
              <img
                src="/screenshots/report.png"
                alt="DICOM Integrated Viewer"
                className="w-full h-auto rounded-xl border border-slate-200 shadow-sm"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <SectionHeader
              align="left"
              eyebrow="Imaging"
              title={<Typewriter text="Browser-native DICOM viewing" delay={0.5} />}
              subtitle="Review patient studies without leaving the worksheet. Attach key images to reports automatically."
            />

            <div className="grid gap-4">
              {[
                {
                  title: "Zero-Footprint Viewer",
                  desc: "No plugins required, works in any modern browser.",
                },
                {
                  title: "Side-by-Side Review",
                  desc: "Compare current findings with previous studies.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 hover:border-teal-200 transition-colors"
                >
                  <h4 className="text-base font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-[13px] text-slate-500 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────── SECURITY / COMPLIANCE ────────── */

export function SecuritySection() {
  return (
    <section id="security" className="py-24 bg-slate-50/50 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start pt-4">
          <div className="order-2 lg:order-1">
            <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200 bg-slate-50 p-4 sm:p-6">
              <img
                src="/screenshots/admin.png"
                alt="Clinical Audit Log"
                className="w-full h-auto rounded-xl border border-slate-200 shadow-sm"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <SectionHeader
              align="left"
              eyebrow="Security First"
              title={<Typewriter text="HIPAA compliant clinical data handling" delay={0.5} />}
              subtitle="We take security seriously. All data is encrypted in transit and at rest using enterprise-grade standards."
            />

            <div className="grid gap-6 sm:grid-cols-2">
              {[
                { title: "SOC2 Ready", icon: ShieldCheck },
                { title: "SSL Encryption", icon: Lock },
                { title: "Auto Logouts", icon: Bell },
                { title: "Audit Trails", icon: History },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group flex items-center gap-4 p-5 rounded-2xl premium-card"
                >
                  <div className="icon-box w-10 h-10 shrink-0">
                    <item.icon className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="text-[13px] font-bold text-slate-900 uppercase tracking-widest">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────── FAQ SECTION ────────── */

const FAQS = [
  {
    q: "Does SonoLynx replace our PACS or RIS?",
    a: "No. SonoLynx is designed to complement your existing PACS/RIS infrastructure. It provides the structured clinical reporting layer that many legacy systems lack, and then delivers the results back via HL7.",
  },
  {
    q: "Is the AI parser making diagnostic decisions?",
    a: "No. The AI assistance is strictly for workflow automation—parsing unstructured notes into structured fields. All clinical findings must be reviewed and signed by a qualified medical professional.",
  },
  {
    q: "How secure is the platform?",
    a: "SonoLynx is built on enterprise-grade infrastructure with full encryption at rest and in transit. We maintain full HIPAA compliance with comprehensive audit logs and role-based access control.",
  },
  {
    q: "Can we use our own report templates?",
    a: "Yes. Our Clinic and Enterprise plans support fully customized branding and report layouts to match your facility's existing look and feel.",
  },
  {
    q: "What modalities are supported?",
    a: "SonoLynx currently supports Abdomen, Thyroid, OB/Gynae, and Vascular ultrasound protocols. Additional modalities are added regularly based on customer feedback and clinical priority.",
  },
  {
    q: "How does HL7 transmission work?",
    a: "Once a radiologist signs a report, SonoLynx automatically generates and sends an HL7 ORU^R01 message to your configured HIS/RIS endpoint. No manual export steps are required.",
  },
  {
    q: "Is there a free trial available?",
    a: "Yes. Our Free tier includes full access to the core workflow with up to 5 staff accounts. No credit card is required to get started. Upgrade to Clinic or Hospital plans as your team grows.",
  },
  {
    q: "Can multiple sonographers and radiologists use the platform simultaneously?",
    a: "Absolutely. SonoLynx is designed for concurrent clinical teams. Sonographers complete worksheets in real time while radiologists review and sign from any device, with live status updates across all sessions.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);
  const visibleFaqs = showAll ? FAQS : FAQS.slice(0, 4);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Questions" title="Common inquiries" />

        <div className="mt-16 space-y-4">
          {visibleFaqs.map((item, i) => (
            <div
              key={i}
              className="rounded-[1.5rem] border border-slate-200 overflow-hidden shadow-sm hover:border-slate-300 transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between p-6 text-left"
                aria-expanded={open === i}
                aria-controls={`faq-panel-${i}`}
                id={`faq-trigger-${i}`}
              >
                <span className="text-base font-bold text-slate-900">{item.q}</span>
                <span
                  className={cn(
                    "text-slate-400 transition-transform duration-300",
                    open === i && "rotate-180",
                  )}
                >
                  <ArrowRight className="h-5 w-5 rotate-90" />
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="p-6 pt-0 text-sm leading-relaxed text-slate-600 font-medium">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {!showAll && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-8 py-3.5 text-sm font-bold text-slate-700 shadow-sm hover:border-teal-200 hover:text-teal-700 transition-all active:scale-[0.98]"
            >
              Show more questions
              <ArrowRight className="h-4 w-4 rotate-90" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ────────── FINAL CTA ────────── */

export function CTASection() {
  const { openDemo, openSignIn } = useModals();
  return (
    <section className="py-24 relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="relative rounded-[3rem] bg-slate-950 px-8 py-20 text-center overflow-hidden shadow-2xl">
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-500/20 blur-[120px] -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
          <div className="absolute inset-0 bg-grid opacity-10" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Ready to modernize your imaging throughput?
            </h2>
            <p className="mt-8 text-lg text-slate-400 leading-relaxed">
              Join leading radiology departments using SonoLynx to reduce administrative bottlenecks
              and focus on what matters most: patient care.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
              <button
                onClick={openSignIn}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-primary px-10 py-5 text-[15px] font-black text-white shadow-xl hover:shadow-2xl hover:shadow-teal-500/20 transition-all active:scale-[0.98] uppercase tracking-widest cursor-pointer"
              >
                Get Started Now
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-10 py-5 text-[15px] font-bold text-white hover:bg-white/10 transition-all"
              >
                Contact Sales
              </a>
            </div>

            <p className="mt-10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
              HIPAA compliant • HL7 Ready • Enterprise Security
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
