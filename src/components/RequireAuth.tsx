import { useTranslation } from 'react-i18next'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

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
  const { t } = useTranslation()
  const location = useLocation()
  const { session, loading } = useAuth()

  // Oturum okunurken karar verilmemeli; aksi halde sayfa yenilendiğinde
  // giriş yapmış kullanıcı da bir anlığına login'e atılıyor.
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <p className="font-body-md text-body-md text-on-surface-variant">
          {t('admin.loading')}
        </p>
      </div>
    )
  }

  if (!session) {
    // Nereden geldiği taşınıyor ki giriş sonrası kullanıcı kaldığı yere dönsün.
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export default RequireAuth
