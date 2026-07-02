import { motion } from "framer-motion";
import { ArrowRight, Monitor } from "lucide-react";
import { MultiSegmentTypewriter } from "../ui/Typewriter";
import { useModals } from "@/hooks/useModals";

export function Hero() {
  const { openDemo } = useModals();
  return (
    <section className="relative pt-24 pb-20 lg:pt-28 lg:pb-32 overflow-hidden bg-white">
      {/* Background visual refinement */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[800px] bg-[radial-gradient(circle_at_50%_-20%,rgba(13,41,93,0.06)_0%,transparent_70%)] pointer-events-none"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-[2.3em] text-[42px] leading-[1.1] font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-[72px]"
          >
            <MultiSegmentTypewriter
              delay={0.5}
              segments={[
                { text: "Structured Ultrasound " },
                { text: "Reporting ", className: "block md:inline" },
                { text: "From Patient Queue", className: "text-teal-600" },
                { text: " to Signed Report", className: "block md:inline" },
              ]}
            />
          </motion.h1>


          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row"
          >
            <button
              type="button"
              onClick={openDemo}
              aria-label="Request demo"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-primary px-10 py-5 text-[15px] font-black text-white shadow-[0_8px_24px_-4px_rgba(13,41,93,0.4)] hover:shadow-[0_12px_32px_-4px_rgba(13,41,93,0.5)] transition-all active:scale-[0.98]"
            >
              Request Demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#workflow"
              aria-label="Jump to workflow section"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-10 py-5 text-[15px] font-bold text-slate-900 hover:bg-slate-50 transition-all active:scale-[0.98] shadow-sm"
            >
              View Workflow
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="mt-20 relative mx-auto max-w-5xl"
          >
            <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-br from-teal-500/10 to-cyan-500/10 blur-2xl pointer-events-none" />
            <div className="relative rounded-[2rem] border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-200/60 overflow-hidden">
              {/* App Chrome Mock */}
              <div className="rounded-[1.5rem] overflow-hidden border border-slate-100 bg-slate-50/50">
                <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100">
                  <div className="flex items-center gap-6">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-slate-200" />
                      <div className="w-3 h-3 rounded-full bg-slate-200" />
                      <div className="w-3 h-3 rounded-full bg-slate-200" />
                    </div>
                    <div className="h-6 w-px bg-slate-100" />
                    <div className="flex items-center gap-3">
                      <Monitor className="h-4 w-4 text-teal-600" />
                      <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase">
                        Clinical Workspace
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-teal-500" />
                    <span className="text-[10px] font-bold text-teal-600 tracking-widest uppercase">
                      System Online
                    </span>
                  </div>
                </div>

                {/* Real Screenshot */}
                <div className="overflow-hidden bg-slate-50 p-4 sm:p-8">
                  <img
                    src="/screenshots/register.png"
                    alt="SonoLynx Patient Registration"
                    className="w-full h-auto object-cover object-top rounded-xl border border-slate-200 shadow-sm"
                    onError={(e) => {
                      const t = e.target as HTMLImageElement;
                      t.style.display = "none";
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-28 flex flex-wrap items-center justify-center gap-x-12 gap-y-8"
        >
          {/* HIPAA Compliant */}
          <div className="flex items-center gap-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default group">
            <div className="flex items-center justify-center w-8 h-8">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                <rect width="40" height="40" rx="8" fill="#0D6EFD" opacity="0.1"/>
                <path d="M20 6L8 12v8c0 7.18 5.15 13.9 12 15.5C27.85 33.9 33 27.18 33 20v-8L20 6z" fill="#0D6EFD" opacity="0.8"/>
                <path d="M15 20l3.5 3.5 6.5-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-sm font-black tracking-widest uppercase text-slate-400 group-hover:text-slate-900">
              HIPAA Compliant
            </span>
          </div>

          {/* HL7 / DICOM Ready */}
          <div className="flex items-center gap-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default group">
            <div className="flex items-center justify-center w-8 h-8">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                <rect width="40" height="40" rx="8" fill="#0F766E" opacity="0.1"/>
                <text x="4" y="26" fontFamily="monospace" fontWeight="900" fontSize="13" fill="#0F766E" opacity="0.9">HL7</text>
                <line x1="6" y1="29" x2="34" y2="29" stroke="#0F766E" strokeWidth="1.5" opacity="0.4"/>
                <text x="4" y="38" fontFamily="monospace" fontWeight="700" fontSize="9" fill="#0F766E" opacity="0.7">DICOM</text>
              </svg>
            </div>
            <span className="text-sm font-black tracking-widest uppercase text-slate-400 group-hover:text-slate-900">
              HL7 / DICOM Ready
            </span>
          </div>

          {/* AI-Assisted Workflow */}
          <div className="flex items-center gap-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default group">
            <div className="flex items-center justify-center w-8 h-8">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                <rect width="40" height="40" rx="8" fill="#7C3AED" opacity="0.1"/>
                <circle cx="20" cy="16" r="5" stroke="#7C3AED" strokeWidth="2" opacity="0.8"/>
                <path d="M12 32c0-4.42 3.58-8 8-8s8 3.58 8 8" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
                <path d="M28 10l2-2M28 22l2 2M10 10l-2-2M10 22l-2 2" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
              </svg>
            </div>
            <span className="text-sm font-black tracking-widest uppercase text-slate-400 group-hover:text-slate-900">
              AI-Assisted Workflow
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


