"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { loadOrgContext } from "@/lib/org/context";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type CheckInActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string };

const checkInSchema = z.object({
  code: z.string().trim().uuid("checkInNotFound"),
});

export async function checkInByCodeAction(
  code: string,
): Promise<CheckInActionResult> {
  const parsed = checkInSchema.safeParse({ code });

  if (!parsed.success) {
    return { ok: false, message: "checkInNotFound" };
  }

  const ticketId = parsed.data.code;

  if (!isSupabaseConfigured()) {
    if (ticketId === "00000000-0000-4000-8000-000000000101") {
      return { ok: true, message: "checkInSuccess" };
    }
    if (ticketId === "00000000-0000-4000-8000-000000000102") {
      return { ok: false, message: "checkInAlready" };
    }
    return { ok: false, message: "checkInNotFound" };
  }

  const ctx = await loadOrgContext();
  if (!ctx) {
    return { ok: false, message: "msgSessionMissing" };
  }

  const { supabase, orgId } = ctx;

  const { data: ticket, error: ticketError } = await supabase
    .from("tickets")
    .select("id, event_id, status")
    .eq("id", ticketId)
    .eq("organization_id", orgId)
    .maybeSingle();

  if (ticketError || !ticket) {
    return { ok: false, message: "checkInNotFound" };
  }

  if (ticket.status !== "sold") {
    return { ok: false, message: "checkInFailed" };
  }

  const { data: existing } = await supabase
    .from("check_ins")
    .select("id")
    .eq("ticket_id", ticket.id)
    .eq("organization_id", orgId)
    .maybeSingle();

  if (existing) {
    return { ok: false, message: "checkInAlready" };
  }

  const { error: insertError } = await supabase.from("check_ins").insert({
    ticket_id: ticket.id,
    event_id: ticket.event_id,
    organization_id: orgId,
  });

  if (insertError) {
    return { ok: false, message: "checkInFailed" };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/check-in");
  revalidatePath("/dashboard/tickets");

  return { ok: true, message: "checkInSuccess" };
}
