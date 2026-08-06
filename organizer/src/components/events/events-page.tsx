"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { CalendarDays, Plus } from "lucide-react";
import { toast } from "sonner";
import { createEventAction } from "@/actions/events";
import { useLocale } from "@/components/i18n/locale-provider";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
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
import type { EventListItem } from "@/lib/events/queries";
import { cn } from "@/lib/utils";

type EventsPageClientProps = {
  events: EventListItem[];
  isDemo: boolean;
};

const STATUS_VARIANT: Record<
  EventListItem["status"],
  "default" | "success" | "warning" | "danger" | "secondary"
> = {
  draft: "secondary",
  published: "success",
  cancelled: "danger",
  completed: "default",
};

function statusLabel(
  t: ReturnType<typeof moduleT>,
  status: EventListItem["status"],
): string {
  switch (status) {
    case "draft":
      return t.eventStatusDraft;
    case "published":
      return t.eventStatusPublished;
    case "cancelled":
      return t.eventStatusCancelled;
    case "completed":
      return t.eventStatusCompleted;
  }
}

function formatDateTime(iso: string | null, locale: string): string {
  if (!iso) return "—";
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export function EventsPageClient({ events, isDemo }: EventsPageClientProps) {
  const { t: baseT, locale } = useLocale();
  const t = moduleT(baseT);
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState({
    title: "",
    status: "draft" as EventListItem["status"],
    starts_at: "",
    ends_at: "",
  });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await createEventAction({
        title: form.title,
        status: form.status,
        starts_at: form.starts_at || null,
        ends_at: form.ends_at || null,
      });

      if (!result.ok) {
        toast.error(translateMessage(baseT, result.message));
        return;
      }

      toast.success(translateMessage(baseT, result.message));
      setForm({ title: "", status: "draft", starts_at: "", ends_at: "" });
      setShowForm(false);
      router.refresh();
    });
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 content-fade-in">
      <PageHeader
        icon={CalendarDays}
        eyebrow={t.navEvents}
        title={t.eventsTitle}
        description={t.eventsDesc}
        action={
          <Button
            type="button"
            variant="primary"
            size="sm"
            className="gap-1.5"
            onClick={() => setShowForm((v) => !v)}
          >
            <Plus className="h-4 w-4" />
            {t.eventsCreate}
          </Button>
        }
      />

      {isDemo ? (
        <Alert variant="info">{t.eventsDemoHint}</Alert>
      ) : null}

      {showForm ? (
        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-corporate" />
          <CardHeader>
            <CardTitle>{t.eventsCreate}</CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-300">
              {t.eventsDesc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2 sm:col-span-2">
                <span className="text-label">{t.eventTitle}</span>
                <input
                  required
                  minLength={2}
                  value={form.title}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  className="h-10 w-full rounded-lg border border-primary/15 bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-primary-bright/20"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-label">{t.eventStatus}</span>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      status: e.target.value as EventListItem["status"],
                    }))
                  }
                  className="h-10 w-full rounded-lg border border-primary/15 bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-primary-bright/20"
                >
                  <option value="draft">{t.eventStatusDraft}</option>
                  <option value="published">{t.eventStatusPublished}</option>
                  <option value="cancelled">{t.eventStatusCancelled}</option>
                  <option value="completed">{t.eventStatusCompleted}</option>
                </select>
              </label>

              <div className="hidden sm:block" />

              <label className="block space-y-2">
                <span className="text-label">{t.eventStartsAt}</span>
                <input
                  type="datetime-local"
                  value={form.starts_at}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, starts_at: e.target.value }))
                  }
                  className="h-10 w-full rounded-lg border border-primary/15 bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-primary-bright/20"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-label">{t.eventEndsAt}</span>
                <input
                  type="datetime-local"
                  value={form.ends_at}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, ends_at: e.target.value }))
                  }
                  className="h-10 w-full rounded-lg border border-primary/15 bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-primary-bright/20"
                />
              </label>

              <div className="flex gap-2 sm:col-span-2">
                <Button type="submit" variant="primary" size="sm" disabled={pending}>
                  {pending ? t.saving : t.eventSave}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-primary to-primary-bright" />
        <CardHeader>
          <div className="mb-1 flex items-center gap-2">
            <CorporateIcon icon={CalendarDays} tone="indigo" size="sm" />
            <CardTitle>{t.eventsTitle}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {events.length === 0 ? (
            <div className="flex min-h-[12rem] flex-col items-center justify-center rounded-xl border border-dashed border-primary/25 bg-primary-50/70 px-6 py-10 text-center dark:border-primary-bright/25 dark:bg-primary-100/30">
              <CorporateIcon icon={CalendarDays} tone="indigo" size="lg" />
              <p className="mt-4 text-sm font-semibold text-primary dark:text-primary-bright">
                {t.eventsEmpty}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-primary/10 dark:divide-primary-bright/15">
              {events.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.eventStartsAt}: {formatDateTime(item.starts_at, locale)}
                      {" · "}
                      {t.eventEndsAt}: {formatDateTime(item.ends_at, locale)}
                    </p>
                  </div>
                  <Badge
                    variant={STATUS_VARIANT[item.status]}
                    className={cn("shrink-0 self-start sm:self-center")}
                  >
                    {statusLabel(t, item.status)}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
