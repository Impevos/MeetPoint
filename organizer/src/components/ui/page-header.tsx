import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { CorporateIcon } from "@/components/ui/corporate-icon";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: LucideIcon;
  className?: string;
};

/** Kurumsal sayfa başlığı — tipografi + hiyerarşi standardı */
export function PageHeader({
  eyebrow,
  title,
  description,
  action,
  icon,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        {icon ? (
          <CorporateIcon icon={icon} tone="indigo" size="lg" className="mt-0.5" />
        ) : null}
        <div className="space-y-2">
          <p className="text-eyebrow text-primary dark:text-primary-bright">
            {eyebrow}
          </p>
          <h1 className="text-display text-foreground">{title}</h1>
          {description ? (
            <p className="text-body-muted max-w-2xl">{description}</p>
          ) : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
