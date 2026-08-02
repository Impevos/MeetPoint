import { z } from "zod";

/** Shared phone pattern: optional international format */
const phoneSchema = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^[+\d\s()-]{7,20}$/.test(value),
    "errPhone",
  );

const optionalHttpUrl = z
  .string()
  .trim()
  .refine(
    (value) => {
      if (!value) return true;
      try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
      } catch {
        return false;
      }
    },
    "errUrl",
  );

/**
 * Client + server shared Zod schema for profile/organization updates.
 * Empty strings are allowed for optional fields and normalized in the action.
 * Message keys map to i18n dictionary entries.
 */
export const profileUpdateSchema = z.object({
  full_name: z
    .string()
    .trim()
    .max(80, "errFullNameMax")
    .refine((value) => value === "" || value.length >= 2, "errFullNameMin"),
  email: z.string().trim().email("errEmail").max(254, "errEmail"),
  phone: phoneSchema,
  avatar_url: optionalHttpUrl,
  organization_name: z.string().trim().max(120, "errOrgNameMax"),
  organization_logo_url: optionalHttpUrl,
  organization_contact_email: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || z.string().email().safeParse(value).success,
      "errEmail",
    )
    .max(254, "errEmail"),
  organization_phone: phoneSchema,
});

export type ProfileUpdateValues = z.infer<typeof profileUpdateSchema>;

/** Storage upload constraints (avatar / logo) */
export const AVATAR_MAX_BYTES = 2 * 1024 * 1024; // 2MB
export const AVATAR_ACCEPTED_MIME = [
  "image/png",
  "image/jpeg",
  "image/webp",
] as const;

export type AvatarMimeType = (typeof AVATAR_ACCEPTED_MIME)[number];

export const avatarUploadMetaSchema = z.object({
  kind: z.enum(["avatar", "logo"]),
  fileName: z.string().min(1),
  contentType: z.enum(AVATAR_ACCEPTED_MIME),
  size: z.number().int().positive().max(AVATAR_MAX_BYTES, "errFileSize"),
});

export type AvatarUploadMeta = z.infer<typeof avatarUploadMetaSchema>;

export function validateImageFile(file: File): "errFileType" | "errFileSize" | null {
  if (!AVATAR_ACCEPTED_MIME.includes(file.type as AvatarMimeType)) {
    return "errFileType";
  }
  if (file.size > AVATAR_MAX_BYTES) {
    return "errFileSize";
  }
  return null;
}
