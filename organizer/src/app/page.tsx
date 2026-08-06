"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/i18n/locale-provider";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const router = useRouter();
  const { t, locale, setLocale, locales } = useLocale();

  return (
    <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.12),transparent_55%),radial-gradient(circle_at_85%_20%,hsl(var(--surface-dim)/0.55),transparent_40%)]" />

      <header className="relative z-10 mx-auto mt-4 flex w-full max-w-container items-center justify-between gap-3 px-margin-mobile lg:px-margin-desktop">
        <span className="font-display text-xl font-semibold tracking-tight text-primary">
          MeetPoint
        </span>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <label className="flex items-center gap-2">
            <span className="sr-only">{t.landingLanguage}</span>
            <select
              value={locale}
              onChange={(event) => {
                setLocale(event.target.value);
                router.refresh();
              }}
              className="h-9 rounded-lg border border-outline/40 bg-card px-2 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {locales.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <ThemeToggle />
          <Link href="/login">
            <Button variant="outline" size="sm">
              {t.landingCtaLogin}
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="primary" size="sm">
              {t.landingCtaDashboard}
            </Button>
          </Link>
        </div>
      </header>

      <main className="page-enter relative z-10 mx-auto flex w-full max-w-container flex-1 flex-col justify-center px-margin-mobile pb-16 lg:px-margin-desktop">
        <p className="text-label-sm text-primary">{t.landingEyebrow}</p>
        <h1 className="font-display mt-3 max-w-3xl text-display text-foreground">
          MeetPoint
        </h1>
        <p className="mt-4 max-w-xl text-body-lg text-muted-foreground">
          {t.landingDesc}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/dashboard">
            <Button variant="primary" size="lg">
              {t.landingCtaDashboard}
            </Button>
          </Link>
          <Link href="/dashboard/profile">
            <Button variant="outline" size="lg">
              {t.landingCtaProfile}
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
