import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  titleClassName,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}
    >
      {eyebrow && (
        <div className="eyebrow mb-6">
          <span aria-hidden="true" className="pulse-dot inline-block" />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}

export function StatusBadge({
  status,
  tone = "info",
}: {
  status: string;
  tone?: "info" | "success" | "warn" | "muted" | "danger";
}) {
  const tones: Record<string, string> = {
    info: "bg-sky-50 text-sky-700 border-sky-100",
    success: "bg-emerald-50 text-emerald-700 border-emerald-100",
    warn: "bg-amber-50 text-amber-700 border-amber-100",
    muted: "bg-slate-50 text-slate-500 border-slate-100",
    danger: "bg-red-50 text-red-700 border-red-100",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide",
        tones[tone],
      )}
    >
      {status}
    </span>
  );
}
