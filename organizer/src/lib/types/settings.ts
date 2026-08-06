import type { NotificationPreferencesValues } from "@/lib/validations/settings";

/** Kullanıcı ayarları — panel tercihlerinin tip sözleşmesi */
export type UserSettingsPreferences = {
  emailNotifs: boolean;
  pushNotifs: boolean;
  marketingNotifs: boolean;
  twoFactor: boolean;
  timezone: string;
  dateFormat: string;
};

export type NotificationPreferences = NotificationPreferencesValues;

export const SETTINGS_STORAGE_KEY = "meetpoint.settings";

export const DEFAULT_USER_SETTINGS: UserSettingsPreferences = {
  emailNotifs: true,
  pushNotifs: true,
  marketingNotifs: false,
  twoFactor: false,
  timezone: "Europe/Istanbul",
  dateFormat: "DD.MM.YYYY",
};
