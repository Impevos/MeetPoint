"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Bell } from "lucide-react";
import { useCallback, useEffect, useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { updateNotificationPreferencesAction } from "@/actions/settings";
import { useLocale } from "@/components/i18n/locale-provider";
import { NotificationPreferencesSkeleton } from "@/components/settings/notification-preferences-skeleton";
import { SettingsToggle } from "@/components/settings/settings-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CorporateIcon } from "@/components/ui/corporate-icon";
import { translateMessage } from "@/lib/i18n/dictionaries";
import {
  readNotificationPreferences,
  writeNotificationPreferences,
} from "@/lib/settings/storage";
import {
  notificationPreferencesSchema,
  type NotificationPreferencesValues,
} from "@/lib/validations/settings";

/**
 * Bildirim tercihleri formu.
 * Zod + RHF, skeleton yükleme, toast hata/başarı, tip güvenli.
 */
export function NotificationPreferencesForm() {
  const { t } = useLocale();
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<NotificationPreferencesValues>({
    resolver: zodResolver(notificationPreferencesSchema),
    defaultValues: {
      emailNotifs: true,
      pushNotifs: true,
      marketingNotifs: false,
    },
    mode: "onChange",
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isValid, isSubmitting },
  } = form;

  useEffect(() => {
    try {
      const values = readNotificationPreferences();
      reset(values);
      setReady(true);
    } catch {
      setLoadError(true);
      setReady(true);
    }
  }, [reset]);

  const onSubmit = useCallback(
    (values: NotificationPreferencesValues) => {
      startTransition(async () => {
        const result = await updateNotificationPreferencesAction(values);

        if (!result.ok) {
          toast.error(translateMessage(t, result.message));
          return;
        }

        try {
          writeNotificationPreferences(result.data);
          reset(result.data);
          toast.success(translateMessage(t, result.message));
        } catch {
          toast.error(t.notificationsLoadError);
        }
      });
    },
    [reset, t],
  );

  return (
    <Card className="overflow-hidden">
      <div className="h-1 bg-gradient-cta" />
      <CardHeader>
        <div className="mb-1 flex items-center gap-2">
          <CorporateIcon icon={Bell} tone="emerald" size="sm" />
          <CardTitle>{t.notifications}</CardTitle>
        </div>
        <CardDescription>{t.notificationsDesc}</CardDescription>
      </CardHeader>
      <CardContent>
        {!ready ? <NotificationPreferencesSkeleton /> : null}

        {ready && loadError ? (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {t.notificationsLoadError}
          </div>
        ) : null}

        {ready && !loadError ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
            <Controller
              name="emailNotifs"
              control={control}
              render={({ field }) => (
                <SettingsToggle
                  id="email-notifs"
                  checked={field.value}
                  onChange={field.onChange}
                  label={t.emailNotifs}
                  disabled={isPending || isSubmitting}
                />
              )}
            />
            <Controller
              name="pushNotifs"
              control={control}
              render={({ field }) => (
                <SettingsToggle
                  id="push-notifs"
                  checked={field.value}
                  onChange={field.onChange}
                  label={t.pushNotifs}
                  disabled={isPending || isSubmitting}
                />
              )}
            />
            <Controller
              name="marketingNotifs"
              control={control}
              render={({ field }) => (
                <SettingsToggle
                  id="marketing-notifs"
                  checked={field.value}
                  onChange={field.onChange}
                  label={t.marketingNotifs}
                  disabled={isPending || isSubmitting}
                />
              )}
            />

            <div className="flex flex-col gap-2 pt-3 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
              <p className="order-2 text-center text-xs text-slate-500 sm:order-1 sm:mr-auto sm:text-left dark:text-slate-400">
                {isDirty ? t.unsavedChanges : t.noChangesYet}
              </p>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                className="order-1 sm:order-2"
                disabled={!isDirty || !isValid || isPending || isSubmitting}
              >
                {isPending || isSubmitting
                  ? t.notificationsSaving
                  : t.notificationsUpdate}
              </Button>
            </div>
          </form>
        ) : null}
      </CardContent>
    </Card>
  );
}
