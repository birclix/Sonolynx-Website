import React from "react";
import { Image, Play, Monitor, FileText, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlaceholderProps {
  label?: string;
  description?: string;
  icon?: React.ElementType;
  className?: string;
  aspectRatio?: "video" | "square" | "auto" | "dashboard";
  glow?: boolean;
}

export const MediaPlaceholder = ({
  label = "SonoLynx Dashboard",
  description = "Replace with product screenshot",
  icon: Icon = Monitor,
  className,
  aspectRatio = "video",
  glow = true,
}: PlaceholderProps) => {
  const aspectClasses = {
    video: "aspect-video",
    square: "aspect-square",
    auto: "h-full w-full",
    dashboard: "aspect-[16/9]",
  };

  return (
    <div
      className={cn(
        "relative group overflow-hidden rounded-[2rem]",
        "border border-slate-200",
        "bg-white shadow-sm",
        aspectClasses[aspectRatio],
        glow && "shadow-xl shadow-slate-200/50",
        className,
      )}
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-lines opacity-40 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-slate-50 to-transparent pointer-events-none"
      />

      {/* Top bar with light "app chrome" */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 flex items-center gap-2 px-6 py-4 border-b border-slate-100 bg-white/90 backdrop-blur-sm z-10"
      >
        <div className="flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
        </div>
        <div className="flex-1 mx-6 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center px-3">
          <span className="text-[10px] font-medium text-slate-400">sonolynx.com/dashboard</span>
        </div>
        <div className="w-16 h-7 rounded-lg bg-slate-50 border border-slate-100" />
      </div>

      {/* Center content */}
      <div className="relative h-full w-full flex flex-col items-center justify-center p-8 text-center pt-20">
        {/* Icon */}
        <div className="mb-6 relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full blur-2xl bg-teal-500/10 scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          <div className="relative icon-pill w-20 h-20 rounded-2xl bg-white border-slate-200 shadow-sm group-hover:scale-105 transition-transform duration-500">
            <Icon className="h-9 w-9 text-teal-600" />
          </div>
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">{label}</h3>
        <p className="text-sm text-slate-500 max-w-[260px] leading-relaxed">{description}</p>

        {/* Shimmer effect */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none shimmer-line opacity-20"
        />
      </div>

      {/* Placeholder badge */}
      <div
        aria-hidden="true"
        className="absolute top-16 right-6 flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-full px-3 py-1 shadow-sm"
      >
        <div className="pulse-dot w-1.5 h-1.5" />
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
          System Preview
        </span>
      </div>
    </div>
  );
};

export const ImagePlaceholder = (props: PlaceholderProps) => (
  <MediaPlaceholder {...props} icon={props.icon || Image} />
);

export const VideoPlaceholder = (props: PlaceholderProps) => (
  <MediaPlaceholder
    {...props}
    icon={props.icon || Play}
    description={props.description || "Watch the product walkthrough"}
  />
);

export const DashboardPlaceholder = (props: PlaceholderProps) => (
  <MediaPlaceholder
    {...props}
    aspectRatio="dashboard"
    icon={props.icon || Activity}
    className={cn(props.className)}
  />
);

export const ReportPlaceholder = (props: PlaceholderProps) => (
  <MediaPlaceholder
    {...props}
    aspectRatio="auto"
    icon={props.icon || FileText}
    className={cn("h-[420px]", props.className)}
  />
);
