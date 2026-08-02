"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { Copy, Plus, Ticket } from "lucide-react";
import { toast } from "sonner";
import { createTicketAction } from "@/actions/tickets";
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
import type { EventListItem, TicketListItem } from "@/lib/events/queries";
import { translateMessage } from "@/lib/i18n/dictionaries";
import { moduleT } from "@/lib/i18n/module-dictionary";

type TicketsPageClientProps = {
  tickets: TicketListItem[];
  events: EventListItem[];
  isDemo: boolean;
};

function truncateCode(code: string): string {
  if (code.length <= 12) return code;
  return `${code.slice(0, 8)}…${code.slice(-4)}`;
}

function formatDateTime(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export function TicketsPageClient({
  tickets,
  events,
  isDemo,
}: TicketsPageClientProps) {
  const { t: baseT, locale } = useLocale();
  const t = moduleT(baseT);
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState({ eventId: events[0]?.id ?? "", buyerEmail: "" });

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      toast.success(t.codeCopied);
    } catch {
      toast.error(t.checkInFailed);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await createTicketAction({
        eventId: form.eventId,
        buyerEmail: form.buyerEmail,
      });

      if (!result.ok) {
        toast.error(translateMessage(baseT, result.message));
        return;
      }

      toast.success(translateMessage(baseT, result.message));
      setForm({ eventId: events[0]?.id ?? "", buyerEmail: "" });
      setShowForm(false);
      router.refresh();
    });
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 content-fade-in">
      <PageHeader
        icon={Ticket}
        eyebrow={t.navTickets}
        title={t.ticketsTitle}
        description={t.ticketsDesc}
        action={
          <Button
            type="button"
            variant="primary"
            size="sm"
            className="gap-1.5"
            disabled={events.length === 0}
            onClick={() => setShowForm((v) => !v)}
          >
            <Plus className="h-4 w-4" />
            {t.ticketsCreate}
          </Button>
        }
      />

      {isDemo ? (
        <Alert variant="info">{t.ticketsDemoHint}</Alert>
      ) : null}

      {showForm && events.length > 0 ? (
        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-corporate" />
          <CardHeader>
            <CardTitle>{t.ticketsCreate}</CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-300">
              {t.ticketsDesc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-label">{t.ticketEvent}</span>
                <select
                  required
                  value={form.eventId}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, eventId: e.target.value }))
                  }
                  className="h-10 w-full rounded-lg border border-primary/15 bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-primary-bright/20"
                >
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-label">{t.ticketBuyerEmail}</span>
                <input
                  required
                  type="email"
                  value={form.buyerEmail}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, buyerEmail: e.target.value }))
                  }
                  className="h-10 w-full rounded-lg border border-primary/15 bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-primary-bright/20"
                />
              </label>

              <div className="flex gap-2 sm:col-span-2">
                <Button type="submit" variant="primary" size="sm" disabled={pending}>
                  {pending ? t.saving : t.ticketSave}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-emerald-500 to-primary" />
        <CardHeader>
          <div className="mb-1 flex items-center gap-2">
            <CorporateIcon icon={Ticket} tone="emerald" size="sm" />
            <CardTitle>{t.ticketsTitle}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {tickets.length === 0 ? (
            <div className="flex min-h-[12rem] flex-col items-center justify-center rounded-xl border border-dashed border-primary/25 bg-primary-50/70 px-6 py-10 text-center dark:border-primary-bright/25 dark:bg-primary-100/30">
              <CorporateIcon icon={Ticket} tone="emerald" size="lg" />
              <p className="mt-4 text-sm font-semibold text-primary dark:text-primary-bright">
                {t.ticketsEmpty}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-primary/10 dark:divide-primary-bright/15">
              {tickets.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="font-semibold text-foreground">
                      {item.buyer_email ?? "—"}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.ticketEvent}: {item.event_title}
                      {" · "}
                      {t.ticketSoldAt}: {formatDateTime(item.sold_at, locale)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {truncateCode(item.code)}
                    </Badge>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="gap-1.5"
                      onClick={() => copyCode(item.code)}
                      title={t.copyCode}
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {t.copyCode}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
