/** MEET-6 — global theme (organizer settings → whole app via main.tsx) */

export const SETTINGS_KEY = 'meetpoint-mee6-settings'
export const THEME_CHANGE_EVENT = 'meetpoint-theme-change'

export type ThemeMode = 'light' | 'dark' | 'system'

export function loadThemeMode(): ThemeMode {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return 'light'
    const parsed = JSON.parse(raw) as { theme?: ThemeMode }
    if (parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system') {
      return parsed.theme
    }
  } catch {
    /* ignore */
  }
  return 'light'
}

export function resolveDark(theme: ThemeMode): boolean {
  if (theme === 'dark') return true
  if (theme === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function applyGlobalTheme(): boolean {
  const dark = resolveDark(loadThemeMode())
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  return dark
}

export function notifyThemeChange(): void {
  applyGlobalTheme()
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
}

/** Navbar toggle + organizer settings share the same storage. */
export function saveThemeMode(theme: ThemeMode): void {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {}
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...parsed, theme }))
  } catch {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ theme }))
  }
  notifyThemeChange()
}
