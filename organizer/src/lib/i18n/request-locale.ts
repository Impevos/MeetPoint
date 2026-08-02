import { cookies } from "next/headers";
import { LOCALE_COOKIE } from "@/lib/i18n/locale-cookie";
import {
  resolveUiLocale,
  type SupportedUiLocale,
} from "@/lib/i18n/languages";

export { LOCALE_COOKIE } from "@/lib/i18n/locale-cookie";

export async function getRequestLocale(): Promise<SupportedUiLocale> {
  const jar = await cookies();
  const value = jar.get(LOCALE_COOKIE)?.value;
  return resolveUiLocale(value ? decodeURIComponent(value) : undefined);
}
