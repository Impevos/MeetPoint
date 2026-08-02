"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { useLocale } from "@/components/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { translateMessage } from "@/lib/i18n/dictionaries";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/env";

function LoginForm() {
  const { t } = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/dashboard/profile";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!isSupabaseConfigured()) {
      router.push("/dashboard/profile");
      return;
    }

    setPending(true);
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      router.push(nextPath);
      router.refresh();
    } catch {
      setError(t.loginUnexpected);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block space-y-2">
        <span className="text-sm font-medium">{t.loginEmail}</span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="user@example.com"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium">{t.loginPassword}</span>
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="••••••••"
        />
      </label>

      {error ? (
        <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {translateMessage(t, error)}
        </p>
      ) : null}

      <Button
        type="submit"
        variant="accent"
        className="w-full"
        disabled={pending}
      >
        {pending ? t.loginPending : t.loginSubmit}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {t.loginNoAccount}{" "}
        <Link
          href="/register"
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          {t.landingCtaRegister}
        </Link>
      </p>

      <p className="text-center text-sm text-muted-foreground">
        {t.loginDemoHint}{" "}
        <Link
          href="/dashboard"
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          {t.landingCtaDashboard}
        </Link>
      </p>
    </form>
  );
}

function LoginCard() {
  const { t } = useLocale();

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <p className="text-2xl font-semibold tracking-tight text-primary">
          MeetPoint
        </p>
        <CardTitle className="text-xl">{t.loginTitle}</CardTitle>
        <CardDescription>{t.loginDesc}</CardDescription>
      </CardHeader>
      <CardContent>
        <Suspense
          fallback={<div className="h-40 animate-pulse rounded-xl bg-muted" />}
        >
          <LoginForm />
        </Suspense>
      </CardContent>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <LoginCard />
    </div>
  );
}
