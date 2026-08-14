import { useTranslation } from 'react-i18next'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useIsAdmin } from '../hooks/useIsAdmin'
import { supabase } from '../lib/supabase'
import AdminLayout from './AdminLayout'

function AdminRoute() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const { session, loading } = useAuth()
  const isAdmin = useIsAdmin(session?.user.id)

  if (loading || (session && isAdmin === null)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <p className="font-body-md text-body-md text-on-surface-variant">{t('admin.loading')}</p>
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-2 bg-surface px-6 text-center">
        <p className="font-headline-sm text-headline-sm text-on-surface">{t('admin.notAdminTitle')}</p>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
          {t('admin.notAdminBody', { email: session.user.email })}
          {t('admin.notAdminTail')}
        </p>
      </div>
    )
  }

  return (
    <AdminLayout
      onLogout={async () => {
        // Navigate away from the /admin route first — otherwise this
        // component's own guard sees the session drop to null while still
        // mounted and redirects to /login carrying `state.from: '/admin'`,
        // which then hijacks the *next* person's login on this browser.
        navigate('/', { replace: true })
        await supabase.auth.signOut()
      }}
    />
  )
}

export default AdminRoute
