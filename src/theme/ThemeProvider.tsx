import { useEffect, type ReactNode } from 'react'

import { applyGlobalTheme, THEME_CHANGE_EVENT } from './settings'

/** Applies organizer theme preference to the whole app (html[data-theme]). MEET-6 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const sync = () => {
      applyGlobalTheme()
    }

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

  return children
}
