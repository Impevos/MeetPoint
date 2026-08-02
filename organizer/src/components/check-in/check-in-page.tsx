"use client";

import { useState, useTransition, type FormEvent } from "react";
import { QrCode } from "lucide-react";
import { toast } from "sonner";
import { checkInByCodeAction } from "@/actions/check-in";
import { useLocale } from "@/components/i18n/locale-provider";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CorporateIcon } from "@/components/ui/corporate-icon";
import { PageHeader } from "@/components/ui/page-header";
import { translateMessage } from "@/lib/i18n/dictionaries";
import { moduleT } from "@/lib/i18n/module-dictionary";

type CheckInPageClientProps = {
  isDemo: boolean;
};

export function CheckInPageClient({ isDemo }: CheckInPageClientProps) {
  const { t: baseT } = useLocale();
  const t = moduleT(baseT);
  const [code, setCode] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) return;

    startTransition(async () => {
      const result = await checkInByCodeAction(trimmed);

      if (!result.ok) {
        toast.error(translateMessage(baseT, result.message));
        return;
      }

      toast.success(translateMessage(baseT, result.message));
      setCode("");
    });
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5 content-fade-in">
      <PageHeader
        icon={QrCode}
        eyebrow={t.navCheckIn}
        title={t.checkInTitle}
        description={t.checkInDesc}
      />

      {isDemo ? (
        <Alert variant="info">{t.checkInDemoHint}</Alert>
      ) : null}

      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-amber-500 to-primary" />
        <CardHeader>
          <div className="mb-1 flex items-center gap-2">
            <CorporateIcon icon={QrCode} tone="amber" size="sm" />
            <CardTitle>{t.checkInTitle}</CardTitle>
          </div>
          <CardDescription className="text-slate-600 dark:text-slate-300">
            {t.checkInDesc}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-2">
              <span className="text-label">{t.checkInCode}</span>
              <input
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="00000000-0000-4000-8000-000000000101"
                className="h-11 w-full rounded-lg border border-primary/15 bg-card px-3 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-primary-bright/20"
              />
            </label>
            <Button type="submit" variant="primary" disabled={pending}>
              {pending ? t.saving : t.checkInSubmit}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
