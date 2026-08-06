"use client";

import { useLocale } from "@/components/i18n/locale-provider";

export function ProfileLoadError() {
  const { t } = useLocale();
  return (
    <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-5 py-6 text-sm text-destructive">
      {t.profileLoadError}
    </div>
  );
}
