import type { Organization, Profile, ProfilePageData } from "@/lib/types/database";
import type { ProfileUpdateValues } from "@/lib/validations/profile";

function emptyToNull(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** Pure helper used by optimistic UI (client-safe, not a Server Action). */
export function applyOptimisticProfile(
  current: ProfilePageData,
  values: ProfileUpdateValues,
): ProfilePageData {
  const nextProfile: Profile = {
    ...current.profile,
    full_name: values.full_name,
    email: values.email,
    phone: emptyToNull(values.phone),
    avatar_url: emptyToNull(values.avatar_url),
    updated_at: new Date().toISOString(),
  };

  const nextOrganization: Organization | null = current.organization
    ? {
        ...current.organization,
        name: values.organization_name || current.organization.name,
        logo_url: emptyToNull(values.organization_logo_url),
        contact_email: emptyToNull(values.organization_contact_email),
        phone: emptyToNull(values.organization_phone),
        updated_at: new Date().toISOString(),
      }
    : null;

  return {
    ...current,
    profile: nextProfile,
    organization: nextOrganization,
  };
}
