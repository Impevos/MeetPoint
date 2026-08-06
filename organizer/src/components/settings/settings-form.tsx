"use client";

import { useEffect, useState, useTransition, type FormEvent } from "react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import {
  Eye,
  Globe2,
  Lock,
  Settings as SettingsIcon,
  Shield,
} from "lucide-react";
import {
  changePasswordAction,
  exportAccountDataAction,
} from "@/actions/auth";
import { useLocale } from "@/components/i18n/locale-provider";
import { NotificationPreferencesForm } from "@/components/settings/notification-preferences-form";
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
import { PageHeader } from "@/components/ui/page-header";
import { translateMessage } from "@/lib/i18n/dictionaries";
import {
  readSettingsFromStorage,
  writeSettingsToStorage,
} from "@/lib/settings/storage";
import {
  DEFAULT_USER_SETTINGS,
  type UserSettingsPreferences,
} from "@/lib/types/settings";
import { cn } from "@/lib/utils";

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function SettingsForm() {
  const router = useRouter();
  const { t, locale, setLocale, locales } = useLocale();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [prefs, setPrefs] =
    useState<UserSettingsPreferences>(DEFAULT_USER_SETTINGS);
  const [password, setPassword] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [passwordPending, startPassword] = useTransition();
  const [exportPending, startExport] = useTransition();

  useEffect(() => {
    setMounted(true);
    setPrefs(readSettingsFromStorage());
  }, []);

  function updatePrefs(partial: Partial<UserSettingsPreferences>) {
    setPrefs((prev) => {
      const next = { ...prev, ...partial };
      writeSettingsToStorage(next);
      return next;
    });
  }

  function savePassword(event: FormEvent) {
    event.preventDefault();
    if (!password.next || password.next.length < 8) {
      toast.error(t.passwordMin);
      return;
    }
    if (password.next !== password.confirm) {
      toast.error(t.passwordMismatch);
      return;
    }

    startPassword(async () => {
      const result = await changePasswordAction({
        currentPassword: password.current,
        newPassword: password.next,
        confirmPassword: password.confirm,
      });
      if (!result.ok) {
        toast.error(translateMessage(t, result.message));
        return;
      }
      toast.success(translateMessage(t, result.message));
      setPassword({ current: "", next: "", confirm: "" });
    });
  }

  function handleExport() {
    startExport(async () => {
      const result = await exportAccountDataAction();
      if (!result.ok) {
        toast.error(translateMessage(t, result.message || "exportFailed"));
        return;
      }
      downloadJson(
        `meetpoint-export-${new Date().toISOString().slice(0, 10)}.json`,
        result.data,
      );
      toast.success(translateMessage(t, result.message));
    });
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 content-fade-in">
      <PageHeader
        icon={SettingsIcon}
        eyebrow={t.settings}
        title={t.settingsTitle}
        description={t.settingsDesc}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-corporate" />
        <CardHeader>
          <div className="mb-1 flex items-center gap-2">
            <CorporateIcon icon={Globe2} tone="indigo" size="sm" />
            <CardTitle>{t.language}</CardTitle>
          </div>
          <CardDescription className="text-slate-600 dark:text-slate-300">
            {t.languageDesc}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <label className="block space-y-2">
            <span className="text-label">{t.language}</span>
            <select
              value={locale}
              onChange={(event) => {
                setLocale(event.target.value);
                toast.success(t.saved);
                event.currentTarget.blur();
                router.refresh();
              }}
              className="h-11 w-full rounded-lg border border-outline/40 bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {locales.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-primary to-primary-bright" />
        <CardHeader>
          <div className="mb-1 flex items-center gap-2">
            <CorporateIcon icon={Eye} tone="sapphire" size="sm" />
            <CardTitle>{t.appearance}</CardTitle>
          </div>
          <CardDescription className="text-slate-600 dark:text-slate-300">
            {t.appearanceDesc}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-3">
            {(
              [
                ["light", t.themeLight],
                ["dark", t.themeDark],
                ["system", t.themeSystem],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setTheme(value)}
                className={cn(
                  "rounded-xl border px-3 py-3 text-sm font-semibold transition-premium",
                  mounted && theme === value
                    ? "border-primary bg-primary-50 text-primary dark:border-primary-bright dark:bg-primary-100/40 dark:text-primary-bright"
                    : "border-primary/10 hover:border-primary/30",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          {mounted && theme === "system" ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.themeSystemHint}
            </p>
          ) : null}
        </CardContent>
      </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <NotificationPreferencesForm />

      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-corporate" />
        <CardHeader>
          <div className="mb-1 flex items-center gap-2">
            <CorporateIcon icon={Lock} tone="indigo" size="sm" />
            <CardTitle>{t.security}</CardTitle>
          </div>
          <CardDescription className="text-slate-600 dark:text-slate-300">
            {t.securityDesc}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={savePassword} className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-2 sm:col-span-2">
              <span className="text-label">{t.currentPassword}</span>
              <input
                type="password"
                value={password.current}
                onChange={(e) =>
                  setPassword((p) => ({ ...p, current: e.target.value }))
                }
                className="h-10 w-full rounded-lg border border-outline/40 bg-card px-3 text-sm"
              />
            </label>
            <label className="block space-y-2">
              <span className="text-label">{t.newPassword}</span>
              <input
                type="password"
                value={password.next}
                onChange={(e) =>
                  setPassword((p) => ({ ...p, next: e.target.value }))
                }
                className="h-10 w-full rounded-lg border border-outline/40 bg-card px-3 text-sm"
              />
            </label>
            <label className="block space-y-2">
              <span className="text-label">{t.confirmPassword}</span>
              <input
                type="password"
                value={password.confirm}
                onChange={(e) =>
                  setPassword((p) => ({ ...p, confirm: e.target.value }))
                }
                className="h-10 w-full rounded-lg border border-outline/40 bg-card px-3 text-sm"
              />
            </label>
            <div className="sm:col-span-2">
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={passwordPending}
              >
                {passwordPending ? t.passwordUpdating : t.changePassword}
              </Button>
            </div>
          </form>

          <SettingsToggle
            id="two-factor"
            checked={prefs.twoFactor}
            onChange={(twoFactor) => {
              updatePrefs({ twoFactor });
              toast.message(t.twoFactorComingSoon);
            }}
            label={t.twoFactor}
            description={t.twoFactorComingSoon}
          />
        </CardContent>
      </Card>
      </div>

      {/* Danger Zone */}
      <section
        aria-labelledby="danger-zone-title"
        className="rounded-2xl border border-destructive/40 bg-destructive/5 p-5 sm:p-6 dark:bg-destructive/10"
      >
        <div className="mb-4 flex items-start gap-3">
          <CorporateIcon icon={Shield} tone="amber" size="sm" />
          <div>
            <h2
              id="danger-zone-title"
              className="text-base font-semibold tracking-tight text-destructive"
            >
              {t.privacy}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {t.privacyDesc}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {t.dangerZoneDesc}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-primary/15 bg-card p-4 dark:border-primary-bright/20">
            <div>
              <p className="text-sm font-semibold text-foreground">
                {t.exportData}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.exportDataHint}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
              disabled={exportPending}
              onClick={handleExport}
            >
              {exportPending ? t.exportPending : t.exportData}
            </Button>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-xl border border-destructive/35 bg-destructive/5 p-4">
            <div>
              <p className="text-sm font-semibold text-destructive">
                {t.deleteAccount}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.deleteAccountHint}
              </p>
            </div>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="w-full sm:w-auto"
              onClick={() => toast.error(t.deleteAccountNeedSupport)}
            >
              {t.deleteAccount}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
