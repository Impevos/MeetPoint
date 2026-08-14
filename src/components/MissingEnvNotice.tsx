import { useTranslation } from 'react-i18next'

import { isSupabaseConfigured } from '../lib/supabase'

/**
 * Ortam değişkenleri eksikken uygulama sessizce boş ekrana düşüyordu.
 * Bu bant, geliştiricinin sorunu ve çözümünü doğrudan ekranda görmesi için.
 *
 * Yalnızca geliştirme ortamında gösterilir — üretimde ziyaretçilere kurulum
 * talimatı göstermek doğru olmaz, orada sorun konsol hatasından takip edilir.
 */
function MissingEnvNotice() {
  const { t } = useTranslation()

  if (!import.meta.env.DEV || isSupabaseConfigured) return null

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] bg-error-container text-on-error-container px-margin-mobile md:px-margin-desktop py-3 flex items-start gap-3 border-t border-error/30 shadow-modal">
      <span className="material-symbols-outlined text-[20px] shrink-0">warning</span>
      <p className="font-body-sm text-body-sm">
        {t('misc.envMissingLead')} <code>.env.local</code> {t('misc.envMissingMid')}{' '}
        <code>VITE_SUPABASE_URL</code> {t('misc.envMissingMid2')} <code>VITE_SUPABASE_ANON_KEY</code>{' '}
        {t('misc.envMissingMid3')} <code>.env.example</code> {t('misc.envMissingTail')}
      </p>
    </div>
  )
}

export default MissingEnvNotice
