import type {
  Organization,
  OrganizationRole,
  Profile,
  ProfilePageData,
} from "@/lib/types/database";

export const DEMO_PROFILE: Profile = {
  id: "00000000-0000-4000-8000-000000000001",
  email: "user@example.com",
  full_name: null,
  phone: "",
  avatar_url: null,
  created_at: "2026-01-15T10:00:00.000Z",
  updated_at: "2026-08-01T10:00:00.000Z",
};

export const DEMO_ORGANIZATION: Organization = {
  id: "00000000-0000-4000-8000-000000000010",
  name: "MeetPoint",
  logo_url: null,
  contact_email: "org@example.com",
  phone: "",
  created_at: "2026-01-15T10:00:00.000Z",
  updated_at: "2026-08-01T10:00:00.000Z",
};

export const DEMO_PROFILE_PAGE_DATA: ProfilePageData = {
  profile: DEMO_PROFILE,
  organization: DEMO_ORGANIZATION,
  organizationRole: "owner" satisfies OrganizationRole,
  isDemo: true,
};
