import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useIsAdmin } from '../hooks/useIsAdmin'
import { supabase } from '../lib/supabase'
import AdminLayout from './AdminLayout'

function AdminRoute() {
  const navigate = useNavigate()
  const { session, loading } = useAuth()
  const isAdmin = useIsAdmin(session?.user.id)

  if (loading || (session && isAdmin === null)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <p className="font-body-md text-body-md text-on-surface-variant">Loading…</p>
      </div>
    )
  }

  if (!session || !isAdmin) {
    return <Navigate to="/login" replace />
  }

  return (
    <AdminLayout
      onLogout={async () => {
        await supabase.auth.signOut()
        navigate('/')
      }}
    />
  )
}

export default AdminRoute
