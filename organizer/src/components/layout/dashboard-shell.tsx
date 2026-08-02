"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTransition } from "react";
import {
  LayoutDashboard,
  LogOut,
  Settings,
  UserRound,
} from "lucide-react";
import { signOutAction } from "@/actions/auth";
import { PageReveal } from "@/components/layout/page-reveal";
import { useLocale } from "@/components/i18n/locale-provider";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";

type DashboardShellProps = {
  children: React.ReactNode;
  orgName?: string | null;
  isDemo?: boolean;
};

export function DashboardShell({
  children,
  orgName,
  isDemo = false,
}: DashboardShellProps) {
  const pathname = usePathname();
  const { t } = useLocale();
  const [signingOut, startSignOut] = useTransition();

  // Overview + profile nav; settings via header
  const navItems = [
    { href: "/dashboard", label: t.navOverview, icon: LayoutDashboard },
    { href: "/dashboard/profile", label: t.navProfile, icon: UserRound },
  ];

  const workspaceName = orgName?.trim() || t.noOrganizationShort;

  return (
    <div className="min-h-screen text-foreground lg:grid lg:grid-cols-[16.5rem_1fr]">
      <aside className="brand-panel hidden border-r border-white/10 lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/15 text-sm font-bold text-white shadow-inner-premium">
            M
          </span>
          <div>
            <p className="text-base font-semibold leading-none tracking-tight text-white">
              MeetPoint
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300/90">
              {t.shellTagline}
            </p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-0.5 p-3" aria-label={t.navAriaMain}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-premium flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold tracking-tight",
                  active
                    ? "border border-white/15 bg-white/15 text-white shadow-inner-premium"
                    : "text-white/70 hover:bg-white/8 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-4">
          <div className="rounded-lg border border-white/10 bg-white/8 px-3 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
              {t.workspace}
            </p>
            <p className="mt-1 truncate text-sm font-medium text-white">
              {workspaceName}
            </p>
            {isDemo ? (
              <p className="mt-1 text-[11px] font-semibold text-emerald-300/90">
                {t.demoMode}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            disabled={signingOut}
            onClick={() => startSignOut(() => signOutAction())}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-white/70 transition-premium hover:bg-white/8 hover:text-white disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            {t.signOut}
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-20 border-b border-outline/25 bg-card/90 backdrop-blur-md">
          <div className="h-0.5 bg-gradient-corporate" />
          <div className="flex h-14 items-center justify-between gap-4 px-margin-mobile sm:h-16 lg:px-margin-desktop">
            <div className="flex min-w-0 items-center gap-3">
              <Link
                href="/dashboard"
                className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-lg font-semibold tracking-tight text-transparent lg:hidden"
              >
                MeetPoint
              </Link>
              <nav
                className="flex items-center gap-1 lg:hidden"
                aria-label={t.navAriaMobile}
              >
                {navItems.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium transition-premium",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-primary/10 hover:text-primary",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-1.5">
              <ThemeToggle />
              <Link
                href="/dashboard/settings"
                aria-label={t.settings}
                title={t.settings}
                className={cn(
                  "inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-premium",
                  pathname.startsWith("/dashboard/settings")
                    ? "border-primary/30 bg-primary/10 text-primary dark:border-primary-bright/40 dark:bg-primary-100/30 dark:text-primary-bright"
                    : "border-primary/10 text-muted-foreground hover:border-primary/25 hover:bg-primary/5 hover:text-primary dark:border-primary-bright/15",
                )}
              >
                <Settings className="h-4 w-4" />
              </Link>
              <button
                type="button"
                disabled={signingOut}
                onClick={() => startSignOut(() => signOutAction())}
                aria-label={t.signOut}
                title={t.signOut}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-primary/10 text-muted-foreground transition-premium hover:border-primary/25 hover:bg-primary/5 hover:text-primary lg:hidden dark:border-primary-bright/15"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="ds-container flex-1 py-6 sm:py-8">
          <PageReveal>{children}</PageReveal>
        </main>
      </div>
    </div>
  );
}
