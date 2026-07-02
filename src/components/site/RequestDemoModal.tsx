import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Loader2,
  Mail,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getSchedulingLink } from "@/lib/calendly";
import { useModals } from "@/hooks/useModals";

const ROLES = [
  "Radiologist",
  "Sonographer",
  "Clinic Administrator",
  "IT Manager",
  "Department Head",
  "Other",
];

const TEAM_SIZES = ["1-5", "6-20", "21-50", "51-200", "200+"];

type FormData = {
  name: string;
  email: string;
  organization: string;
  role: string;
  teamSize: string;
};

type RequestDemoModalProps = {
  open: boolean;
  onClose: () => void;
};

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-slate-700">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-[11px] font-bold text-red-500">{error}</p>}
    </div>
  );
}

function Input({
  icon: Icon,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  icon: React.ElementType;
  error?: boolean;
}) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        {...props}
        className={cn(
          "w-full rounded-xl border py-3.5 pl-11 pr-4 text-sm font-medium text-slate-900 outline-none transition-all placeholder:text-slate-400",
          error
            ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100"
            : "border-slate-200 bg-slate-50/50 focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-50",
        )}
      />
    </div>
  );
}

function Select({
  error,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { error?: boolean }) {
  return (
    <select
      {...props}
      className={cn(
        "w-full cursor-pointer appearance-none rounded-xl border px-4 py-3.5 text-sm font-medium outline-none transition-all",
        error
          ? "border-red-300 bg-red-50 text-red-900 focus:border-red-400 focus:ring-2 focus:ring-red-100"
          : "border-slate-200 bg-slate-50/50 text-slate-900 focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-50",
      )}
    >
      {children}
    </select>
  );
}

function StepBar({ step }: { step: "form" | "calendly" }) {
  return (
    <div className="flex items-center gap-3 px-8 pb-2 pt-5">
      <div
        className={cn(
          "flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest",
          step === "form" ? "text-teal-600" : "text-slate-400",
        )}
      >
        <div
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black",
            step === "calendly" ? "bg-teal-100 text-teal-600" : "bg-teal-600 text-white",
          )}
        >
          {step === "calendly" ? <CheckCircle2 className="h-3 w-3" /> : "1"}
        </div>
        Your Info
      </div>
      <div className="h-px flex-1 bg-slate-200" />
      <div
        className={cn(
          "flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest",
          step === "calendly" ? "text-teal-600" : "text-slate-400",
        )}
      >
        <div
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black",
            step === "calendly" ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-400",
          )}
        >
          2
        </div>
        Book Time
      </div>
    </div>
  );
}

export function RequestDemoModal({ open, onClose }: RequestDemoModalProps) {
  const { session } = useModals();
  const [step, setStep] = useState<"form" | "calendly">("form");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [calendlyUrl, setCalendlyUrl] = useState("");
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    organization: "",
    role: "",
    teamSize: "",
  });

  useEffect(() => {
    if (session?.user?.email) {
      setForm((prev) => ({ ...prev, email: session.user.email ?? "" }));
    }
  }, [session]);

  const setField =
    (field: keyof FormData) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
      setErrors((prev) => ({ ...prev, [field]: "" }));
    };

  const validate = (): Partial<FormData> => {
    const nextErrors: Partial<FormData> = {};
    if (!form.name.trim()) nextErrors.name = "Full name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Valid work email is required";
    }
    if (!form.organization.trim()) nextErrors.organization = "Organization is required";
    if (!form.role) nextErrors.role = "Please select your role";
    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await getSchedulingLink({
        data: {
          name: form.name,
          email: form.email,
          org: form.organization,
          role: form.role,
        },
      });
      setCalendlyUrl(response.url);
      setStep("calendly");
    } catch (error) {
      console.error("Calendly booking error:", error);
      setErrors({
        email: "Calendly scheduling service is currently not connected (integration incomplete).",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep("form");
      setForm({ name: "", email: "", organization: "", role: "", teamSize: "" });
      setErrors({});
      setCalendlyUrl("");
    }, 250);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="demo-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-slate-950/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          <motion.div
            key="demo-modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[201] flex items-center justify-center overflow-y-auto p-4"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="request-demo-title"
          >
            <div
              className={cn(
                "relative my-auto w-full overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-900/20",
                step === "form" ? "max-w-lg" : "max-w-4xl",
              )}
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-8 py-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-primary">
                    <Calendar className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h2 id="request-demo-title" className="text-base font-bold text-slate-900">
                      {step === "form" ? "Request a Demo" : "Book Your Timeslot"}
                    </h2>
                    <p className="text-[11px] font-medium text-slate-500">
                      {step === "form" ? "Tell us about your team - 30-min session" : "Choose a time that works for you"}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition-all hover:border-slate-300 hover:text-slate-900"
                  aria-label="Close request demo modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <StepBar step={step} />

              <AnimatePresence mode="wait">
                {step === "form" ? (
                  <motion.div
                    key="demo-form"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                    className="p-8 pt-5"
                  >
                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      <Field label="Full Name *" error={errors.name}>
                        <Input
                          icon={User}
                          type="text"
                          value={form.name}
                          onChange={setField("name")}
                          placeholder="Dr. Sarah Ahmed"
                          autoComplete="name"
                          error={!!errors.name}
                        />
                      </Field>

                      <Field label="Work Email *" error={errors.email}>
                        <Input
                          icon={Mail}
                          type="email"
                          value={form.email}
                          onChange={setField("email")}
                          placeholder="sarah@hospital.com"
                          autoComplete="email"
                          error={!!errors.email}
                        />
                      </Field>

                      <Field label="Organization *" error={errors.organization}>
                        <Input
                          icon={Building2}
                          type="text"
                          value={form.organization}
                          onChange={setField("organization")}
                          placeholder="City General Hospital"
                          autoComplete="organization"
                          error={!!errors.organization}
                        />
                      </Field>

                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Your Role *" error={errors.role}>
                          <Select value={form.role} onChange={setField("role")} error={!!errors.role}>
                            <option value="">Select role...</option>
                            {ROLES.map((role) => (
                              <option key={role} value={role}>
                                {role}
                              </option>
                            ))}
                          </Select>
                        </Field>

                        <Field label="Team Size">
                          <Select value={form.teamSize} onChange={setField("teamSize")}>
                            <option value="">Select size...</option>
                            {TEAM_SIZES.map((size) => (
                              <option key={size} value={size}>
                                {size}
                              </option>
                            ))}
                          </Select>
                        </Field>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary py-4 text-[13px] font-black text-white shadow-[0_4px_16px_-4px_rgba(13,41,93,0.4)] transition-all hover:shadow-[0_8px_24px_-4px_rgba(13,41,93,0.5)] active:scale-[0.98] disabled:opacity-70"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Preparing your booking...
                          </>
                        ) : (
                          <>
                            Continue to Schedule
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>

                      <p className="text-center text-[11px] font-medium text-slate-400">
                        No commitment required - Free 30-minute session
                      </p>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="demo-calendly"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="px-8 pb-4 pt-3">
                      <div className="flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50 p-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                        <p className="text-[12px] font-bold leading-relaxed text-teal-800">
                          Great, <span className="text-teal-900">{form.name}</span>. Pick a slot below -
                          confirmation will be sent to{" "}
                          <span className="underline decoration-dotted">{form.email}</span>.
                        </p>
                      </div>
                    </div>

                    <iframe
                      src={calendlyUrl}
                      className="w-full border-none"
                      style={{ height: 600 }}
                      title="Book demo on Calendly"
                      loading="lazy"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
