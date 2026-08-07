import { isSupabaseConfigured } from '../lib/supabase'

/**
 * Ortam değişkenleri eksikken uygulama sessizce boş ekrana düşüyordu.
 * Bu bant, sorunun ne olduğunu ve nasıl çözüleceğini doğrudan ekranda gösterir.
 */
function MissingEnvNotice() {
  if (isSupabaseConfigured) return null

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] bg-error-container text-on-error-container px-margin-mobile md:px-margin-desktop py-3 flex items-start gap-3 border-t border-error/30 shadow-modal">
      <span className="material-symbols-outlined text-[20px] shrink-0">warning</span>
      <p className="font-body-sm text-body-sm">
        Supabase ortam değişkenleri tanımlı değil. Proje kökünde <code>.env.local</code> dosyası oluşturup{' '}
        <code>VITE_SUPABASE_URL</code> ve <code>VITE_SUPABASE_ANON_KEY</code> değerlerini girin —{' '}
        <code>.env.example</code> dosyasını kopyalayabilirsiniz. Bu değerler olmadan giriş, kayıt ve destek formu
        çalışmaz.
      </p>
    </div>
  )
}

export default MissingEnvNotice
