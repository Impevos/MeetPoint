"use server";

import {
  notificationPreferencesSchema,
  type NotificationPreferencesValues,
} from "@/lib/validations/settings";

export type SettingsActionResult<T> =
  | { ok: true; message: string; data: T }
  | {
      ok: false;
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

/**
 * Bildirim tercihlerini doğrular.
 * Kalıcı depolama client localStorage / ileride Supabase preferences tablosu.
 */
export async function updateNotificationPreferencesAction(
  raw: NotificationPreferencesValues,
): Promise<SettingsActionResult<NotificationPreferencesValues>> {
  const parsed = notificationPreferencesSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      ok: false,
      message: "msgFormInvalid",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<
        string,
        string[] | undefined
      >,
    };
  }

  // Supabase preferences tablosu eklendiğinde burada upsert yapılır.
  return {
    ok: true,
    message: "msgNotificationsSaved",
    data: parsed.data,
  };
}
