import { useState } from 'react'
import AdminLogin from './AdminLogin'
import AdminPanel from './AdminPanel'

const AUTH_KEY = 'meetpoint_admin_auth'

function AdminRoute() {
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem(AUTH_KEY) === 'true')

  if (!authenticated) {
    return (
      <AdminLogin
        onSuccess={() => {
          sessionStorage.setItem(AUTH_KEY, 'true')
          setAuthenticated(true)
        }}
      />
    )
  }

  return (
    <AdminPanel
      onLogout={() => {
        sessionStorage.removeItem(AUTH_KEY)
        setAuthenticated(false)
      }}
    />
  )
}

export default AdminRoute
