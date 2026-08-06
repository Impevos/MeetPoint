import {
  DEFAULT_USER_SETTINGS,
  SETTINGS_STORAGE_KEY,
  type UserSettingsPreferences,
} from "@/lib/types/settings";
import {
  DEFAULT_NOTIFICATION_PREFERENCES,
  notificationPreferencesSchema,
  type NotificationPreferencesValues,
} from "@/lib/validations/settings";

export function readSettingsFromStorage(): UserSettingsPreferences {
  if (typeof window === "undefined") return DEFAULT_USER_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_USER_SETTINGS;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return DEFAULT_USER_SETTINGS;
    return { ...DEFAULT_USER_SETTINGS, ...(parsed as Partial<UserSettingsPreferences>) };
  } catch {
    return DEFAULT_USER_SETTINGS;
  }
}

export function writeSettingsToStorage(
  next: UserSettingsPreferences,
): void {
  window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
}

export function readNotificationPreferences(): NotificationPreferencesValues {
  const settings = readSettingsFromStorage();
  const parsed = notificationPreferencesSchema.safeParse({
    emailNotifs: settings.emailNotifs,
    pushNotifs: settings.pushNotifs,
    marketingNotifs: settings.marketingNotifs,
  });
  return parsed.success ? parsed.data : DEFAULT_NOTIFICATION_PREFERENCES;
}

export function writeNotificationPreferences(
  values: NotificationPreferencesValues,
): UserSettingsPreferences {
  const current = readSettingsFromStorage();
  const next: UserSettingsPreferences = {
    ...current,
    emailNotifs: values.emailNotifs,
    pushNotifs: values.pushNotifs,
    marketingNotifs: values.marketingNotifs,
  };
  writeSettingsToStorage(next);
  return next;
}
