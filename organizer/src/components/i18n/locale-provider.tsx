"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import {
  getLanguageDir,
  getSupportedLanguageOptions,
  resolveUiLocale,
  type SupportedUiLocale,
  type WorldLanguageOption,
} from "@/lib/i18n/languages";
import { LOCALE_COOKIE } from "@/lib/i18n/locale-cookie";

const STORAGE_KEY = "meetpoint.locale";

function persistLocale(code: SupportedUiLocale) {
  window.localStorage.setItem(STORAGE_KEY, code);
  document.cookie = `${LOCALE_COOKIE}=${encodeURIComponent(code)};path=/;max-age=31536000;samesite=lax`;
}

type LocaleContextValue = {
  locale: SupportedUiLocale;
  setLocale: (code: string) => void;
  t: Dictionary;
  locales: WorldLanguageOption[];
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedUiLocale>("tr");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const resolved = resolveUiLocale(stored);
    setLocaleState(resolved);
    persistLocale(resolved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = getLanguageDir(locale);
  }, [locale]);

  const setLocale = useCallback((code: string) => {
    const resolved = resolveUiLocale(code);
    setLocaleState(resolved);
    persistLocale(resolved);
  }, []);

  const locales = useMemo(
    () => getSupportedLanguageOptions(locale),
    [locale],
  );

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: getDictionary(locale),
      locales,
    }),
    [locale, setLocale, locales],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}
