import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import { en } from '../locales/en'
import { tr } from '../locales/tr'

export const LANGUAGES = [
  { code: 'tr', label: 'Türkçe', short: 'TR' },
  { code: 'en', label: 'English', short: 'EN' },
] as const

export type LanguageCode = (typeof LANGUAGES)[number]['code']

/** Seçilen dilin yazıldığı localStorage anahtarı. */
export const LANGUAGE_STORAGE_KEY = 'meetpoint_language'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      tr: { translation: tr },
      en: { translation: en },
    },
    fallbackLng: 'tr',
    supportedLngs: ['tr', 'en'],
    // Tarayıcı 'tr-TR' / 'en-US' veriyor; ülke ekini atıp dile indiriyoruz.
    load: 'languageOnly',
    nonExplicitSupportedLngs: true,
    detection: {
      // Kullanıcının açık seçimi her şeyin önünde. Yoksa tarayıcı diline
      // bakılır; o da tr/en değilse fallbackLng (tr) devreye girer.
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      caches: ['localStorage'],
    },
    interpolation: {
      // React zaten kaçırıyor (escape).
      escapeValue: false,
    },
  })

export default i18n
