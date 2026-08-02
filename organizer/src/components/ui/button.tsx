import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn-corporate inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 disabled:transform-none",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground border border-transparent shadow-[var(--shadow-soft)] hover:bg-primary-container",
        secondary:
          "bg-secondary text-secondary-foreground border border-transparent hover:bg-surface-container-high",
        accent:
          "bg-accent text-accent-foreground border border-transparent shadow-[var(--shadow-soft)]",
        amber:
          "bg-tertiary-container text-white border border-transparent shadow-[var(--shadow-soft)]",
        destructive:
          "bg-destructive text-destructive-foreground border border-transparent",
        outline:
          "border border-outline/40 bg-card text-primary hover:bg-surface-container-low shadow-none dark:border-primary-bright/25 dark:text-primary-bright dark:hover:bg-primary-100/30",
        ghost:
          "text-muted-foreground hover:bg-surface-variant hover:text-primary shadow-none border border-transparent",
      },
      size: {
        sm: "h-9 rounded-lg px-3",
        md: "h-10 rounded-lg px-4",
        lg: "h-11 rounded-lg px-5",
        icon: "h-10 w-10 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { buttonVariants };
