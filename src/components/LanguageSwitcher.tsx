import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { LANGUAGES } from '../lib/i18n'

/**
 * Navbar'daki dil seçici.
 *
 * Seçim `i18next-browser-languagedetector` tarafından localStorage'a yazılıyor
 * (bkz. `lib/i18n.ts`), bu yüzden burada ayrıca kaydetmeye gerek yok.
 */
function LanguageSwitcher({
  variant,
  onSelect,
}: {
  variant: 'desktop' | 'mobile'
  onSelect?: () => void
}) {
  const { i18n, t } = useTranslation()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // `i18n.language` 'tr-TR' gelebiliyor; kısa koda indiriyoruz.
  const current = i18n.language?.split('-')[0] === 'en' ? 'en' : 'tr'

  useEffect(() => {
    if (!open) return

    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  function choose(code: string) {
    i18n.changeLanguage(code)
    setOpen(false)
    onSelect?.()
  }

  if (variant === 'mobile') {
    return (
      <div className="mt-3 border-t border-slate-100 pt-3">
        <p className="px-4 pb-2 text-[10px] font-bold uppercase tracking-wider text-violet-500">
          {t('language.label')}
        </p>

        <div className="grid grid-cols-2 gap-2 px-2">
          {LANGUAGES.map((language) => (
            <button
              key={language.code}
              type="button"
              onClick={() => choose(language.code)}
              className={`
                flex
                h-11
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                text-sm
                font-semibold
                transition-all
                ${
                  current === language.code
                    ? 'border-violet-200 bg-violet-50 text-violet-700'
                    : 'border-slate-200 text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                }
              `}
            >
              {language.label}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        aria-label={t('language.change')}
        aria-expanded={open}
        className="
          group
          flex
          h-10
          items-center
          gap-1.5
          rounded-full
          border
          border-slate-200/80
          bg-white/70
          px-3
          text-sm
          font-bold
          text-slate-500
          shadow-sm
          backdrop-blur-md
          transition-all
          duration-300
          hover:-translate-y-0.5
          hover:border-violet-200
          hover:bg-violet-50
          hover:text-violet-600
          hover:shadow-md
        "
      >
        <span className="material-symbols-outlined text-[19px]">language</span>
        {LANGUAGES.find((language) => language.code === current)?.short}
      </button>

      {open && (
        <div
          className="
            absolute
            right-0
            top-full
            z-[100]
            mt-2
            w-40
            overflow-hidden
            rounded-2xl
            border
            border-white/80
            bg-white/95
            p-1.5
            shadow-[0_20px_60px_rgba(60,45,120,0.18)]
            backdrop-blur-xl
          "
        >
          {LANGUAGES.map((language) => (
            <button
              key={language.code}
              type="button"
              onClick={() => choose(language.code)}
              className={`
                flex
                w-full
                items-center
                justify-between
                gap-2
                rounded-xl
                px-3
                py-2.5
                text-left
                text-sm
                font-semibold
                transition-all
                duration-200
                ${
                  current === language.code
                    ? 'bg-violet-50 text-violet-700'
                    : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                }
              `}
            >
              {language.label}

              {current === language.code && (
                <span className="material-symbols-outlined text-[17px]">check</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default LanguageSwitcher
