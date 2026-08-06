import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type OrgContext = {
  supabase: SupabaseClient<Database>;
  orgId: string;
  userId: string;
  orgName: string | null;
};

/** First organization membership for the signed-in user. */
export async function loadOrgContext(): Promise<OrgContext | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: membership } = await supabase
    .from("organization_members")
    .select("organization_id, organizations(name)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (!membership?.organization_id) return null;

  const orgs = membership.organizations as
    | { name: string }
    | { name: string }[]
    | null;
  const orgName = Array.isArray(orgs)
    ? (orgs[0]?.name ?? null)
    : (orgs?.name ?? null);

  return {
    supabase,
    orgId: membership.organization_id,
    userId: user.id,
    orgName,
  };
}

export async function getWorkspaceLabel(): Promise<{
  orgName: string | null;
  isDemo: boolean;
}> {
  if (!isSupabaseConfigured()) {
    return { orgName: "MeetPoint", isDemo: true };
  }

  const ctx = await loadOrgContext();
  return {
    orgName: ctx?.orgName ?? null,
    isDemo: false,
  };
}
