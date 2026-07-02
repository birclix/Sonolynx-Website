import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  showText?: boolean;
  loading?: "eager" | "lazy";
}

export function Logo({
  className,
  iconClassName,
  textClassName,
  showText = true,
  loading = "eager",
}: LogoProps) {
  return (
    <div className={cn("flex items-center group", className)}>
      <div
        className={cn("relative flex items-center justify-center transition-shadow", iconClassName)}
      >
        <img
          src="/logo.png"
          alt="Sonolynx"
          className="h-9 w-auto object-contain sm:h-10"
          width="40"
          height="40"
          loading={loading}
          decoding="async"
        />
      </div>
      {showText && (
        <span
          className={cn(
            "ml-4 text-xl font-black tracking-[-0.03em] text-slate-900 sm:text-2xl",
            textClassName,
          )}
        >
          SonoLynx
        </span>
      )}
    </div>
  );
}
