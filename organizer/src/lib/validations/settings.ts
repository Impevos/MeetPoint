import { z } from "zod";

/**
 * Bildirim tercihleri — client + server ortak Zod şeması.
 * Mesaj anahtarları i18n dictionary ile eşleşir.
 */
export const notificationPreferencesSchema = z.object({
  emailNotifs: z.boolean(),
  pushNotifs: z.boolean(),
  marketingNotifs: z.boolean(),
});

export type NotificationPreferencesValues = z.infer<
  typeof notificationPreferencesSchema
>;

export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferencesValues =
  {
    emailNotifs: true,
    pushNotifs: true,
    marketingNotifs: false,
  };
