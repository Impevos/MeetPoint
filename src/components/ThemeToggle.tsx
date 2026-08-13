import { useEffect, useState } from 'react'

import { useLanguage } from '../i18n/LanguageContext'
import {
  loadThemeMode,
  resolveDark,
  saveThemeMode,
  THEME_CHANGE_EVENT,
} from '../theme/settings'

const BTN = `
  group
  flex
  h-10
  w-10
  items-center
  justify-center
  rounded-full
  border
  border-slate-200/80
  bg-white/70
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
`

export default function ThemeToggle() {
  const { app: t } = useLanguage()
  const [isDark, setIsDark] = useState(() => resolveDark(loadThemeMode()))

  useEffect(() => {
    const sync = () => setIsDark(resolveDark(loadThemeMode()))

    sync()
    window.addEventListener(THEME_CHANGE_EVENT, sync)
    window.addEventListener('storage', sync)

    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', sync)

    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, sync)
      window.removeEventListener('storage', sync)
      mq.removeEventListener('change', sync)
    }
  }, [])

  function toggle() {
    saveThemeMode(isDark ? 'light' : 'dark')
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={BTN}
      aria-label={isDark ? t.nav.themeLight : t.nav.themeDark}
      title={isDark ? t.nav.themeLight : t.nav.themeDark}
    >
      <span
        className="
          material-symbols-outlined
          text-[20px]
          transition-transform
          duration-300
          group-hover:scale-110
        "
      >
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  )
}
