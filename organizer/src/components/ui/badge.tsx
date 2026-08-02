import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
  {
    variants: {
      variant: {
        default:
          "bg-primary-100 text-primary-700 dark:bg-primary-200 dark:text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        success: "bg-success-muted text-success-muted-foreground",
        warning: "bg-tertiary-container/15 text-tertiary",
        danger: "bg-destructive/10 text-destructive",
        info: "bg-surface-variant text-primary",
        outline: "border border-outline/40 text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
