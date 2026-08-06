"use client";

import { UserRound } from "lucide-react";
import { useLocale } from "@/components/i18n/locale-provider";
import { PageHeader } from "@/components/ui/page-header";

export function ProfilePageHeader() {
  const { t } = useLocale();

  return (
    <PageHeader
      icon={UserRound}
      eyebrow={t.profileEyebrow}
      title={t.profileTitle}
      description={t.profileDesc}
    />
  );
}
