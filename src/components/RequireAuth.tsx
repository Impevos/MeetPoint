import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { hasStaffSession } from '../lib/session'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * Giriş yapmamış ziyaretçileri login ekranına yollayan route sarmalayıcısı.
 *
 * Kontrolün buton yerine route seviyesinde olmasının sebebi: butonu gizlemek
 * adresi elle yazarak girilmesini engellemiyordu — `/events/:id/tickets` ve
 * `/events/:id/payment` doğrudan açılabiliyordu.
 *
 * Bu bir kullanıcı deneyimi kapısı, güvenlik sınırı değil; kontrol tarayıcıda
 * çalışıyor. Sipariş verisi gerçekten saklanmaya başladığında asıl kısıtlama
 * veritabanı tarafında (RLS) olmalı.
 */
function RequireAuth() {
  const location = useLocation()
  const { session, loading } = useAuth()
  const { app: t } = useLanguage()

  // Oturum okunurken karar verilmemeli; aksi halde sayfa yenilendiğinde
  // giriş yapmış kullanıcı da bir anlığına login'e atılıyor.
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <p className="font-body-md text-body-md text-on-surface-variant">
          {t.common.loading}
        </p>
      </div>
    )
  }

  if (!session && !hasStaffSession()) {
    // Nereden geldiği taşınıyor ki giriş sonrası kullanıcı kaldığı yere dönsün.
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export default RequireAuth
