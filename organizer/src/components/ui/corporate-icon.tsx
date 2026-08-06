import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type IconTone = "indigo" | "emerald" | "sapphire" | "amber" | "neutral";

const toneClass: Record<IconTone, string> = {
  indigo: "stat-accent-indigo",
  emerald: "stat-accent-emerald",
  sapphire: "stat-accent-sapphire",
  amber: "stat-accent-amber",
  neutral: "bg-secondary text-secondary-foreground",
};

type CorporateIconProps = {
  icon: LucideIcon;
  tone?: IconTone;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClass = {
  sm: "h-8 w-8 rounded-md",
  md: "h-9 w-9 rounded-lg",
  lg: "h-11 w-11 rounded-xl",
};

const iconSize = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

/** Kurumsal ikon kabuğu — tüm panelde aynı dil */
export function CorporateIcon({
  icon: Icon,
  tone = "indigo",
  size = "md",
  className,
}: CorporateIconProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center transition-premium",
        sizeClass[size],
        toneClass[tone],
        className,
      )}
    >
      <Icon className={iconSize[size]} strokeWidth={1.75} aria-hidden />
    </span>
  );
}
