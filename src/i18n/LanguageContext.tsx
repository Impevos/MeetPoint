import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { organizerMessages, type Lang, type OrganizerMessages } from './messages'

export const LANG_STORAGE_KEY = 'meetpoint-lang'
const LEGACY_LANG_KEY = 'meetpoint-mee6-lang'

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  organizer: OrganizerMessages
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY)
    if (stored === 'en' || stored === 'tr') return stored
    const legacy = localStorage.getItem(LEGACY_LANG_KEY)
    if (legacy === 'en') return 'en'
  } catch {
    /* ignore storage errors */
  }
  return 'tr'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang)

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      /* ignore storage errors */
    }
  }, [lang])

  const setLang = (next: Lang) => setLangState(next)

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      organizer: organizerMessages[lang],
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}

export type { Lang } from './messages'
