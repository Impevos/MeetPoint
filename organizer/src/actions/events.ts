"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { loadOrgContext } from "@/lib/org/context";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type EventActionResult =
  | { ok: true; message: string }
  | {
      ok: false;
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

const eventStatusSchema = z.enum([
  "draft",
  "published",
  "cancelled",
  "completed",
]);

const createEventSchema = z.object({
  title: z.string().trim().min(2, "msgFormInvalid"),
  status: eventStatusSchema.default("draft"),
  starts_at: z.string().optional().nullable(),
  ends_at: z.string().optional().nullable(),
});

function parseOptionalIso(value: string | null | undefined): string | null {
  if (!value || !value.trim()) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString();
}

export async function createEventAction(
  raw: z.infer<typeof createEventSchema>,
): Promise<EventActionResult> {
  const parsed = createEventSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      ok: false,
      message: "msgFormInvalid",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const input = parsed.data;

  if (!isSupabaseConfigured()) {
    return { ok: true, message: "eventSaved" };
  }

  const ctx = await loadOrgContext();
  if (!ctx) {
    return { ok: false, message: "msgSessionMissing" };
  }

  const { supabase, orgId } = ctx;
  const { error } = await supabase.from("events").insert({
    organization_id: orgId,
    title: input.title,
    status: input.status,
    starts_at: parseOptionalIso(input.starts_at),
    ends_at: parseOptionalIso(input.ends_at),
  });

  if (error) {
    return { ok: false, message: "eventCreateFailed" };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/events");

  return { ok: true, message: "eventSaved" };
}
