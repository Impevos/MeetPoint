import { Navigate, useNavigate } from 'react-router-dom'
import AdminLayout from './AdminLayout'

const AUTH_KEY = 'meetpoint_admin_auth'

function AdminRoute() {
  const navigate = useNavigate()
  const authenticated = sessionStorage.getItem(AUTH_KEY) === 'true'

  if (!authenticated) {
    return <Navigate to="/login" replace />
  }

  return (
    <AdminLayout
      onLogout={() => {
        sessionStorage.removeItem(AUTH_KEY)
        navigate('/')
      }}
    />
  )
}

export default AdminRoute
