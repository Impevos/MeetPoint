"use server";

import { revalidatePath } from "next/cache";
import { DEMO_PROFILE_PAGE_DATA } from "@/lib/profile/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type {
  Organization,
  OrganizationRole,
  Profile,
  ProfilePageData,
} from "@/lib/types/database";
import {
  AVATAR_ACCEPTED_MIME,
  AVATAR_MAX_BYTES,
  avatarUploadMetaSchema,
  profileUpdateSchema,
  type ProfileUpdateValues,
} from "@/lib/validations/profile";

export type ActionResult<T> =
  | { ok: true; message: string; data: T }
  | {
      ok: false;
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
      data?: T;
    };

function emptyToNull(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function extensionFromMime(mime: string): string {
  if (mime === "image/png") return "png";
  if (mime === "image/webp") return "webp";
  return "jpg";
}

/**
 * Securely updates the authenticated user's profile (and org branding if owner).
 * Always re-validates with Zod on the server — never trust the client alone.
 */
export async function updateProfileAction(
  raw: ProfileUpdateValues,
): Promise<ActionResult<ProfilePageData>> {
  const parsed = profileUpdateSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      ok: false,
      message: "msgFormInvalid",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const input = parsed.data;

  // Demo mode: no Supabase credentials yet
  if (!isSupabaseConfigured()) {
    const data: ProfilePageData = {
      ...DEMO_PROFILE_PAGE_DATA,
      profile: {
        ...DEMO_PROFILE_PAGE_DATA.profile,
        full_name: input.full_name,
        email: input.email,
        phone: emptyToNull(input.phone),
        avatar_url: emptyToNull(input.avatar_url),
        updated_at: new Date().toISOString(),
      },
      organization: DEMO_PROFILE_PAGE_DATA.organization
        ? {
            ...DEMO_PROFILE_PAGE_DATA.organization,
            name:
              input.organization_name ||
              DEMO_PROFILE_PAGE_DATA.organization.name,
            logo_url: emptyToNull(input.organization_logo_url),
            contact_email: emptyToNull(input.organization_contact_email),
            phone: emptyToNull(input.organization_phone),
            updated_at: new Date().toISOString(),
          }
        : null,
    };

    return {
      ok: true,
      message: "msgDemoSaved",
      data,
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { ok: false, message: "msgSessionMissing" };
  }

  const emailChanged =
    input.email.trim().toLowerCase() !== (user.email ?? "").toLowerCase();

  if (emailChanged) {
    const { error: emailError } = await supabase.auth.updateUser({
      email: input.email.trim(),
    });
    if (emailError) {
      return {
        ok: false,
        message: "msgEmailUpdateFailed",
        fieldErrors: { email: ["msgEmailUpdateFailed"] },
      };
    }
  }

  // RLS: upsert only succeeds when auth.uid() = profiles.id
  const { data: profileRow, error: profileError } = await supabase
    .from("profiles")
    .upsert({
      id: user.id,
      email: input.email.trim(),
      full_name: input.full_name,
      phone: emptyToNull(input.phone),
      avatar_url: emptyToNull(input.avatar_url),
      updated_at: new Date().toISOString(),
    })
    .select("id, email, full_name, phone, avatar_url, created_at, updated_at")
    .single();

  if (profileError || !profileRow) {
    return {
      ok: false,
      message: "msgProfileUpdateFailed",
    };
  }

  let organization: Organization | null = null;
  let organizationRole: OrganizationRole | null = null;

  const { data: membership } = await supabase
    .from("organization_members")
    .select("organization_id, role")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (membership) {
    organizationRole = membership.role;

    if (membership.role === "owner") {
      const updatePayload: {
        logo_url: string | null;
        contact_email: string | null;
        phone: string | null;
        updated_at: string;
        name?: string;
      } = {
        logo_url: emptyToNull(input.organization_logo_url),
        contact_email: emptyToNull(input.organization_contact_email),
        phone: emptyToNull(input.organization_phone),
        updated_at: new Date().toISOString(),
      };

      if (input.organization_name) {
        updatePayload.name = input.organization_name;
      }

      const { data: orgRow, error: orgError } = await supabase
        .from("organizations")
        .update(updatePayload)
        .eq("id", membership.organization_id)
        .select(
          "id, name, logo_url, contact_email, phone, created_at, updated_at",
        )
        .single();

      if (orgError) {
        return {
          ok: false,
          message: "msgOrgUpdateFailed",
          data: {
            profile: profileRow,
            organization: null,
            organizationRole,
            isDemo: false,
          },
        };
      }

      organization = orgRow;
    } else {
      const { data: orgRow } = await supabase
        .from("organizations")
        .select(
          "id, name, logo_url, contact_email, phone, created_at, updated_at",
        )
        .eq("id", membership.organization_id)
        .maybeSingle();
      organization = orgRow;
    }
  }

  revalidatePath("/dashboard/profile");

  return {
    ok: true,
    message: emailChanged
      ? "msgProfileUpdatedEmailConfirm"
      : "msgProfileUpdated",
    data: {
      profile: profileRow,
      organization,
      organizationRole,
      isDemo: false,
    },
  };
}

/**
 * Uploads avatar/logo to Supabase Storage with MIME + size validation.
 * Returns a public URL to persist on profiles/organizations.
 */
export async function uploadMediaAction(
  formData: FormData,
): Promise<ActionResult<{ publicUrl: string; kind: "avatar" | "logo" }>> {
  const file = formData.get("file");
  const kindRaw = formData.get("kind");

  if (!(file instanceof File)) {
    return { ok: false, message: "msgFileMissing" };
  }

  const metaParsed = avatarUploadMetaSchema.safeParse({
    kind: kindRaw,
    fileName: file.name,
    contentType: file.type,
    size: file.size,
  });

  if (!metaParsed.success) {
    return {
      ok: false,
      message:
        metaParsed.error.issues[0]?.message ?? "msgFileValidationFailed",
    };
  }

  const { kind, contentType } = metaParsed.data;

  if (!AVATAR_ACCEPTED_MIME.includes(contentType)) {
    return { ok: false, message: "errFileType" };
  }

  if (file.size > AVATAR_MAX_BYTES) {
    return { ok: false, message: "errFileSize" };
  }

  if (!isSupabaseConfigured()) {
    // Demo: object URL is not durable; return empty and let client keep preview
    return {
      ok: true,
      message: "msgDemoUpload",
      data: { publicUrl: "", kind },
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { ok: false, message: "msgSessionMissingShort" };
  }

  const bucket = kind === "avatar" ? "avatars" : "logos";
  const ext = extensionFromMime(contentType);
  const objectPath =
    kind === "avatar"
      ? `${user.id}/avatar.${ext}`
      : `${user.id}/logo.${ext}`;

  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(objectPath, buffer, {
      contentType,
      upsert: true,
      cacheControl: "3600",
    });

  if (uploadError) {
    return {
      ok: false,
      message: "msgUploadFailed",
    };
  }

  const { data: publicData } = supabase.storage
    .from(bucket)
    .getPublicUrl(objectPath);

  // Persist URL immediately on the related row (RLS-scoped)
  if (kind === "avatar") {
    const { error } = await supabase
      .from("profiles")
      .update({
        avatar_url: publicData.publicUrl,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      return { ok: false, message: "msgUploadFailed" };
    }
  } else {
    const { data: membership } = await supabase
      .from("organization_members")
      .select("organization_id, role")
      .eq("user_id", user.id)
      .eq("role", "owner")
      .limit(1)
      .maybeSingle();

    if (!membership) {
      return {
        ok: false,
        message: "msgLogoOwnerOnly",
      };
    }

    const { error } = await supabase
      .from("organizations")
      .update({
        logo_url: publicData.publicUrl,
        updated_at: new Date().toISOString(),
      })
      .eq("id", membership.organization_id);

    if (error) {
      return { ok: false, message: "msgUploadFailed" };
    }
  }

  revalidatePath("/dashboard/profile");

  return {
    ok: true,
    message: kind === "avatar" ? "msgAvatarUpdated" : "msgLogoUpdated",
    data: { publicUrl: publicData.publicUrl, kind },
  };
}
