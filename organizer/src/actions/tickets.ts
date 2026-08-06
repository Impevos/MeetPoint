"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { loadOrgContext } from "@/lib/org/context";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type TicketActionResult =
  | { ok: true; message: string; code?: string }
  | {
      ok: false;
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

const createTicketSchema = z.object({
  eventId: z.string().uuid("msgFormInvalid"),
  buyerEmail: z.string().trim().email("msgFormInvalid"),
});

export async function createTicketAction(
  raw: z.infer<typeof createTicketSchema>,
): Promise<TicketActionResult> {
  const parsed = createTicketSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      ok: false,
      message: "msgFormInvalid",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { eventId, buyerEmail } = parsed.data;

  if (!isSupabaseConfigured()) {
    return {
      ok: true,
      message: "ticketSaved",
      code: "00000000-0000-4000-8000-000000000101",
    };
  }

  const ctx = await loadOrgContext();
  if (!ctx) {
    return { ok: false, message: "msgSessionMissing" };
  }

  const { supabase, orgId } = ctx;

  const { data: eventRow, error: eventError } = await supabase
    .from("events")
    .select("id")
    .eq("id", eventId)
    .eq("organization_id", orgId)
    .maybeSingle();

  if (eventError || !eventRow) {
    return { ok: false, message: "msgFormInvalid" };
  }

  const { data: ticketRow, error } = await supabase
    .from("tickets")
    .insert({
      event_id: eventId,
      organization_id: orgId,
      buyer_email: buyerEmail,
      status: "sold",
    })
    .select("id")
    .single();

  if (error || !ticketRow) {
    return { ok: false, message: "ticketCreateFailed" };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tickets");
  revalidatePath("/dashboard/events");

  return {
    ok: true,
    message: "ticketSaved",
    code: ticketRow.id,
  };
}
