"use client";

import { cn } from "@/lib/utils";

type SettingsToggleProps = {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  id?: string;
};

/** Erişilebilir switch — ayarlar formlarında ortak kullanım */
export function SettingsToggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  id,
}: SettingsToggleProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-primary/10 bg-card px-4 py-3 dark:border-primary-bright/15",
        disabled && "cursor-not-allowed opacity-60",
      )}
    >
      <span>
        <span className="block text-sm font-semibold text-foreground">
          {label}
        </span>
        {description ? (
          <span className="mt-0.5 block text-xs text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-premium",
          checked ? "bg-accent" : "bg-muted",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-premium",
            checked && "translate-x-5",
          )}
        />
      </button>
    </label>
  );
}
