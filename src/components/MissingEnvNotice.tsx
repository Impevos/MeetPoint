import { useLanguage } from '../i18n/LanguageContext'
import { isSupabaseConfigured } from '../lib/supabase'

function MissingEnvNotice() {
  const { app: t } = useLanguage()

  if (!import.meta.env.DEV || isSupabaseConfigured) return null

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] bg-error-container text-on-error-container px-margin-mobile md:px-margin-desktop py-3 flex items-start gap-3 border-t border-error/30 shadow-modal">
      <span className="material-symbols-outlined text-[20px] shrink-0">warning</span>
      <p className="font-body-sm text-body-sm">{t.dev.envNotice}</p>
    </div>
  )
}

export default MissingEnvNotice
