import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type AlertProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "warning" | "info" | "success";
  icon?: ReactNode;
};

export function Alert({
  className,
  variant = "warning",
  icon,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex gap-3 rounded-lg px-4 py-3 text-sm",
        variant === "warning" && "alert-soft-orange",
        variant === "info" &&
          "border border-info/20 bg-info-muted text-info-muted-foreground",
        variant === "success" &&
          "border border-success/20 bg-success-muted text-success-muted-foreground",
        className,
      )}
      {...props}
    >
      {icon ? <span className="mt-0.5 shrink-0">{icon}</span> : null}
      <div className="min-w-0 leading-relaxed">{children}</div>
    </div>
  );
}
