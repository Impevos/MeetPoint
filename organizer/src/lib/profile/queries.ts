import type { User } from "@supabase/supabase-js";
import { DEMO_PROFILE_PAGE_DATA } from "@/lib/profile/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type {
  Organization,
  OrganizationRole,
  Profile,
  ProfilePageData,
} from "@/lib/types/database";

type MembershipEmbed = {
  role: OrganizationRole;
  organizations: Organization | Organization[] | null;
};

function unwrapOrganization(
  value: Organization | Organization[] | null,
): Organization | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function profileFromUser(user: User): Profile {
  const meta = user.user_metadata ?? {};
  return {
    id: user.id,
    email: user.email ?? "",
    full_name: typeof meta.full_name === "string" ? meta.full_name : null,
    phone: typeof meta.phone === "string" ? meta.phone : null,
    avatar_url: typeof meta.avatar_url === "string" ? meta.avatar_url : null,
    created_at: user.created_at,
    updated_at: user.updated_at ?? user.created_at,
  };
}

/** Loads authenticated profile + organization (RLS-scoped). */
export async function getProfilePageData(): Promise<ProfilePageData> {
  if (!isSupabaseConfigured()) {
    return DEMO_PROFILE_PAGE_DATA;
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Oturum bulunamadı.");
  }

  const { data: profileRow, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, full_name, phone, avatar_url, created_at, updated_at")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError) {
    console.error("[profile] load failed:", profileError.message);
  }

  const profile: Profile = profileRow ?? profileFromUser(user);
  profile.email = user.email ?? profile.email;

  const { data: membership, error: membershipError } = await supabase
    .from("organization_members")
    .select(
      `
      role,
      organizations (
        id,
        name,
        logo_url,
        contact_email,
        phone,
        created_at,
        updated_at
      )
    `,
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (membershipError) {
    console.error("[profile] organization load failed:", membershipError.message);
  }

  const row = membership as MembershipEmbed | null;

  return {
    profile,
    organization: unwrapOrganization(row?.organizations ?? null),
    organizationRole: row?.role ?? null,
    isDemo: false,
  };
}
