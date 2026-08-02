"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { loadOrgContext } from "@/lib/org/context";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    message: "passwordMismatch",
    path: ["confirmPassword"],
  });

export type AuthActionResult =
  | { ok: true; message: string; data?: unknown }
  | { ok: false; message: string };

export async function signOutAction(): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  revalidatePath("/", "layout");
  redirect("/login");
}

export async function signUpAction(input: {
  email: string;
  password: string;
  fullName: string;
  organizationName: string;
}): Promise<AuthActionResult> {
  if (!isSupabaseConfigured()) {
    return { ok: true, message: "msgDemoSaved" };
  }

  const email = input.email.trim().toLowerCase();
  const password = input.password;
  const fullName = input.fullName.trim();
  const organizationName = input.organizationName.trim();

  if (!email || !password || password.length < 8 || fullName.length < 2) {
    return { ok: false, message: "msgFormInvalid" };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  const userId = data.user?.id;
  if (!userId) {
    return { ok: true, message: "registerCheckEmail" };
  }

  // Ensure profile row exists (trigger may already create it)
  await supabase.from("profiles").upsert({
    id: userId,
    email,
    full_name: fullName,
  });

  if (organizationName.length >= 2) {
    const { data: org, error: orgError } = await supabase
      .from("organizations")
      .insert({ name: organizationName, contact_email: email })
      .select("id")
      .single();

    if (!orgError && org?.id) {
      await supabase.from("organization_members").insert({
        organization_id: org.id,
        user_id: userId,
        role: "owner",
      });
    }
  }

  revalidatePath("/", "layout");
  return { ok: true, message: "registerSuccess" };
}

export async function changePasswordAction(input: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): Promise<AuthActionResult> {
  const parsed = passwordSchema.safeParse(input);
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message;
    if (msg === "passwordMismatch") return { ok: false, message: "passwordMismatch" };
    if (msg?.includes("8") || parsed.error.issues[0]?.path.includes("newPassword")) {
      return { ok: false, message: "passwordMin" };
    }
    return { ok: false, message: "msgFormInvalid" };
  }

  if (!isSupabaseConfigured()) {
    return { ok: true, message: "msgDemoSaved" };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return { ok: false, message: "msgSessionMissing" };
  }

  const { error: reauthError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: parsed.data.currentPassword,
  });

  if (reauthError) {
    return { ok: false, message: "passwordWrong" };
  }

  const { error } = await supabase.auth.updateUser({
    password: parsed.data.newPassword,
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  return { ok: true, message: "passwordChanged" };
}

export async function exportAccountDataAction(): Promise<AuthActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: true,
      message: "exportReady",
      data: {
        demo: true,
        exportedAt: new Date().toISOString(),
        profile: { email: "user@example.com", full_name: null },
        organization: { name: "MeetPoint" },
        events: [],
        tickets: [],
        check_ins: [],
      },
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, message: "msgSessionMissing" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  const ctx = await loadOrgContext();
  let organization = null;
  let events: unknown[] = [];
  let tickets: unknown[] = [];
  let checkIns: unknown[] = [];

  if (ctx) {
    const [orgRes, eventsRes, ticketsRes, checkInsRes] = await Promise.all([
      ctx.supabase
        .from("organizations")
        .select("*")
        .eq("id", ctx.orgId)
        .maybeSingle(),
      ctx.supabase.from("events").select("*").eq("organization_id", ctx.orgId),
      ctx.supabase.from("tickets").select("*").eq("organization_id", ctx.orgId),
      ctx.supabase
        .from("check_ins")
        .select("*")
        .eq("organization_id", ctx.orgId),
    ]);
    organization = orgRes.data;
    events = eventsRes.data ?? [];
    tickets = ticketsRes.data ?? [];
    checkIns = checkInsRes.data ?? [];
  }

  return {
    ok: true,
    message: "exportReady",
    data: {
      exportedAt: new Date().toISOString(),
      profile,
      organization,
      events,
      tickets,
      check_ins: checkIns,
    },
  };
}
