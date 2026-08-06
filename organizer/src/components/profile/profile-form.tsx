"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useOptimistic,
  useState,
  useTransition,
} from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Building2, UserRound } from "lucide-react";
import { updateProfileAction } from "@/actions/profile";
import { useLocale } from "@/components/i18n/locale-provider";
import { AvatarUpload } from "@/components/profile/avatar-upload";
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
import { translateError, translateMessage } from "@/lib/i18n/dictionaries";
import { applyOptimisticProfile } from "@/lib/profile/optimistic";
import type { ProfilePageData } from "@/lib/types/database";
import { cn } from "@/lib/utils";
import {
  profileUpdateSchema,
  type ProfileUpdateValues,
} from "@/lib/validations/profile";

type ProfileFormProps = {
  initialData: ProfilePageData;
};

type TabId = "personal" | "organization";

function getInitials(name: string | null, email: string) {
  if (name?.trim()) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");
  }
  return (email || "??").slice(0, 2).toUpperCase();
}

function getOrgLogoFallback(name: string) {
  const trimmed = name.trim();
  if (/^meetpoint$/i.test(trimmed)) return "MP";
  return getInitials(trimmed, "") || "MP";
}

function toFormValues(data: ProfilePageData): ProfileUpdateValues {
  return {
    full_name: data.profile.full_name ?? "",
    email: data.profile.email ?? "",
    phone: data.profile.phone ?? "",
    avatar_url: data.profile.avatar_url ?? "",
    organization_name: data.organization?.name ?? "",
    organization_logo_url: data.organization?.logo_url ?? "",
    organization_contact_email: data.organization?.contact_email ?? "",
    organization_phone: data.organization?.phone ?? "",
  };
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-4a1 1 0 100 2 1 1 0 000-2zm1 4a1 1 0 10-2 0v4a1 1 0 102 0v-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function ProfileForm({ initialData }: ProfileFormProps) {
  const router = useRouter();
  const { t } = useLocale();
  const [tab, setTab] = useState<TabId>("personal");
  const [isPending, startSaveTransition] = useTransition();
  const [baseline, setBaseline] = useState(initialData);

  const [optimisticData, setOptimisticData] = useOptimistic(
    baseline,
    (_current, next: ProfilePageData) => next,
  );

  const canEditOrganization =
    Boolean(optimisticData.organization) &&
    optimisticData.organizationRole === "owner";

  const form = useForm<ProfileUpdateValues>({
    resolver: zodResolver(profileUpdateSchema),
    defaultValues: toFormValues(initialData),
    mode: "onChange",
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isDirty, isSubmitting },
  } = form;

  useEffect(() => {
    reset(toFormValues(baseline));
  }, [baseline, reset]);

  useEffect(() => {
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!isDirty) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  useEffect(() => {
    if (!isDirty) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:")) return;

      const confirmed = window.confirm(t.unsavedLeave);
      if (!confirmed) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [isDirty, t.unsavedLeave]);

  const initials = useMemo(
    () =>
      getInitials(
        optimisticData.profile.full_name,
        optimisticData.profile.email,
      ),
    [optimisticData.profile.full_name, optimisticData.profile.email],
  );

  const watchedAvatar = watch("avatar_url");
  const watchedLogo = watch("organization_logo_url");

  const onSubmit = useCallback(
    (values: ProfileUpdateValues) => {
      const optimisticNext = applyOptimisticProfile(baseline, values);

      startSaveTransition(async () => {
        setOptimisticData(optimisticNext);

        const result = await updateProfileAction(values);

        if (!result.ok) {
          reset(toFormValues(baseline));
          toast.error(translateMessage(t, result.message));

          if (result.fieldErrors) {
            Object.entries(result.fieldErrors).forEach(([key, messages]) => {
              const message = messages?.[0];
              if (message) {
                form.setError(key as keyof ProfileUpdateValues, {
                  message: translateMessage(t, message),
                });
              }
            });
          }
          return;
        }

        setBaseline(result.data);
        reset(toFormValues(result.data));
        toast.success(translateMessage(t, result.message));
        router.refresh();
      });
    },
    [baseline, form, reset, router, setOptimisticData, t],
  );

  // Enable when dirty; Zod still blocks invalid submit via handleSubmit
  const saveDisabled = !isDirty || isPending || isSubmitting;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mx-auto w-full max-w-5xl space-y-5 content-fade-in"
    >
      {optimisticData.isDemo ? (
        <Alert variant="warning" icon={<InfoIcon />}>
          <p className="font-medium">{t.demoMode}</p>
          <p className="mt-0.5 text-[13px] opacity-90">{t.demoModeDesc}</p>
        </Alert>
      ) : null}

      {/* Profile summary */}
      <Card className="overflow-hidden">
        <div className="h-1.5 bg-gradient-corporate" />
        <CardContent className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:pt-6">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary-100 to-primary-50 text-lg font-semibold text-primary dark:border-primary-bright/25 dark:from-primary-200 dark:to-primary-100 dark:text-primary-bright">
            {watchedAvatar || optimisticData.profile.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={watchedAvatar || optimisticData.profile.avatar_url || ""}
                alt={t.profileAlt}
                className="h-full w-full object-cover"
              />
            ) : (
              initials
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <h2 className="truncate text-xl font-semibold tracking-tight">
              {optimisticData.profile.full_name || t.unnamedUser}
            </h2>
            <p className="truncate text-sm text-muted-foreground">
              {optimisticData.profile.email}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Settings section nav */}
      <div
        role="tablist"
        aria-label={t.sectionsAria}
        className="grid gap-2 sm:grid-cols-2"
      >
        <TabButton
          active={tab === "personal"}
          onClick={() => setTab("personal")}
          icon={UserRound}
          title={t.tabPersonal}
          subtitle={t.tabPersonalSub}
        />
        <TabButton
          active={tab === "organization"}
          onClick={() => setTab("organization")}
          icon={Building2}
          title={t.tabOrganization}
          subtitle={t.tabOrganizationSub}
        />
      </div>

      {tab === "personal" ? (
        <Card>
          <CardHeader>
            <div className="mb-1 flex items-center gap-2">
              <CorporateIcon icon={UserRound} tone="indigo" size="sm" />
              <CardTitle>{t.personalTitle}</CardTitle>
            </div>
            <CardDescription>{t.personalDesc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <fieldset className="space-y-3" disabled={isPending}>
              <legend className="text-sm font-medium text-foreground">
                {t.profilePhoto}
              </legend>
              <AvatarUpload
                kind="avatar"
                currentUrl={watchedAvatar || optimisticData.profile.avatar_url}
                fallbackLabel={initials}
                disabled={isPending}
                onUploaded={(url) => {
                  setValue("avatar_url", url, {
                    shouldDirty: true,
                    shouldValidate: true,
                  });
                }}
                onError={(message) =>
                  toast.error(translateError(t, message) ?? message)
                }
                onSuccess={(message) => toast.success(message)}
              />
            </fieldset>

            <fieldset className="grid gap-4 sm:grid-cols-2" disabled={isPending}>
              <legend className="sr-only">{t.personalTitle}</legend>

              <label className="block space-y-2 sm:col-span-2">
                <span className="text-sm font-medium">
                  {t.fullName} <span className="text-accent">*</span>
                </span>
                <input
                  {...register("full_name")}
                  className={inputClass(Boolean(errors.full_name))}
                  placeholder={t.placeholderName}
                />
                <FieldError
                  message={translateError(t, errors.full_name?.message)}
                />
              </label>

              <label className="block space-y-2 sm:col-span-2">
                <span className="text-sm font-medium">
                  {t.email} <span className="text-accent">*</span>
                </span>
                <input
                  {...register("email")}
                  type="email"
                  autoComplete="email"
                  className={inputClass(Boolean(errors.email))}
                  placeholder={t.placeholderEmail}
                />
                <FieldError message={translateError(t, errors.email?.message)} />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium">{t.phone}</span>
                <input
                  {...register("phone")}
                  type="tel"
                  className={inputClass(Boolean(errors.phone))}
                  placeholder={t.placeholderPhone}
                />
                <FieldError message={translateError(t, errors.phone?.message)} />
              </label>

              <input type="hidden" {...register("avatar_url")} />
            </fieldset>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <div className="mb-1 flex items-center gap-2">
              <CorporateIcon icon={Building2} tone="sapphire" size="sm" />
              <CardTitle>{t.organizationTitle}</CardTitle>
            </div>
            <CardDescription>{t.organizationDesc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {optimisticData.organization ? (
              <fieldset
                className="space-y-6"
                disabled={isPending || !canEditOrganization}
              >
                {!canEditOrganization ? (
                  <p className="rounded-lg border border-slate-200 bg-muted px-4 py-3 text-sm text-muted-foreground dark:border-white/10">
                    {t.orgOwnerOnly}
                  </p>
                ) : null}

                <div className="space-y-3">
                  <p className="text-sm font-medium">{t.orgLogo}</p>
                  <AvatarUpload
                    kind="logo"
                    currentUrl={
                      watchedLogo || optimisticData.organization.logo_url
                    }
                    fallbackLabel={getOrgLogoFallback(
                      optimisticData.organization.name,
                    )}
                    disabled={isPending || !canEditOrganization}
                    onUploaded={(url) => {
                      setValue("organization_logo_url", url, {
                        shouldDirty: true,
                        shouldValidate: true,
                      });
                    }}
                    onError={(message) =>
                      toast.error(translateError(t, message) ?? message)
                    }
                    onSuccess={(message) => toast.success(message)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block space-y-2 sm:col-span-2">
                    <span className="text-sm font-medium">{t.orgNameLabel}</span>
                    <input
                      {...register("organization_name")}
                      className={inputClass(Boolean(errors.organization_name))}
                    />
                    <FieldError
                      message={translateError(
                        t,
                        errors.organization_name?.message,
                      )}
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium">{t.orgEmail}</span>
                    <input
                      {...register("organization_contact_email")}
                      type="email"
                      className={inputClass(
                        Boolean(errors.organization_contact_email),
                      )}
                      placeholder={t.placeholderOrgEmail}
                    />
                    <FieldError
                      message={translateError(
                        t,
                        errors.organization_contact_email?.message,
                      )}
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium">{t.orgPhone}</span>
                    <input
                      {...register("organization_phone")}
                      type="tel"
                      className={inputClass(Boolean(errors.organization_phone))}
                      placeholder={t.placeholderOrgPhone}
                    />
                    <FieldError
                      message={translateError(
                        t,
                        errors.organization_phone?.message,
                      )}
                    />
                  </label>

                  <input type="hidden" {...register("organization_logo_url")} />
                </div>
              </fieldset>
            ) : (
              <>
                <p className="rounded-lg border border-slate-200 bg-muted px-4 py-3 text-sm text-muted-foreground dark:border-white/10">
                  {t.noOrganization}
                </p>
                <input type="hidden" {...register("organization_name")} />
                <input type="hidden" {...register("organization_logo_url")} />
                <input
                  type="hidden"
                  {...register("organization_contact_email")}
                />
                <input type="hidden" {...register("organization_phone")} />
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Always-visible update actions — sağ alt hiyerarşi */}
      <div className="sticky bottom-4 z-10">
        <div className="flex flex-col items-stretch gap-3 rounded-xl border border-primary/20 bg-card p-4 shadow-[var(--shadow-lift)] sm:flex-row sm:items-center sm:justify-end sm:gap-4 sm:px-5">
          <p className="order-2 text-center text-xs text-slate-500 sm:order-1 sm:mr-auto sm:text-left dark:text-slate-400">
            {isDirty ? t.unsavedChanges : t.noChangesYet}
          </p>
          <div className="order-1 flex justify-end gap-2 sm:order-2">
            <Button
              type="button"
              variant="outline"
              size="md"
              disabled={!isDirty || isPending}
              onClick={() => {
                reset(toFormValues(baseline));
                toast.message(t.discarded);
              }}
            >
              {t.discard}
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={saveDisabled}
            >
              {isPending ? t.saving : t.updateProfile}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  title,
  subtitle,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof UserRound;
  title: string;
  subtitle: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "transition-premium flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left",
        active
          ? "border-primary/30 bg-primary-50 shadow-sm dark:border-primary-bright/30 dark:bg-primary-100/35"
          : "border-primary/10 bg-card hover:border-primary/25 hover:bg-primary-50/50 dark:border-primary-bright/15 dark:hover:bg-primary-100/20",
      )}
    >
      <CorporateIcon
        icon={icon}
        tone={active ? "indigo" : "neutral"}
        size="md"
      />
      <span className="min-w-0">
        <span
          className={cn(
            "block text-sm font-semibold tracking-tight",
            active
              ? "text-primary dark:text-primary-bright"
              : "text-foreground",
          )}
        >
          {title}
        </span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          {subtitle}
        </span>
      </span>
    </button>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "h-10 w-full rounded-lg border bg-card px-3 text-sm text-foreground outline-none transition-premium focus-visible:ring-2 focus-visible:ring-ring",
    hasError
      ? "border-destructive focus-visible:ring-destructive"
      : "border-outline/40 focus-visible:border-primary",
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <span className="text-xs text-destructive">{message}</span>;
}
