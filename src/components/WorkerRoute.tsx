import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCurrentWorker } from '../hooks/useCurrentWorker'
import { supabase } from '../lib/supabase'
import WorkerConsole from './WorkerConsole'

function WorkerRoute() {
  const navigate = useNavigate()
  const location = useLocation()
  const { session, loading } = useAuth()
  const worker = useCurrentWorker(session?.user.id)

  if (loading || (session && worker === undefined)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <p className="font-body-md text-body-md text-on-surface-variant">Loading…</p>
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (!worker || worker.status === 'Passive') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-2 bg-surface px-6 text-center">
        <p className="font-headline-sm text-headline-sm text-on-surface">This account isn't an active worker</p>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
          You're signed in as {session.user.email}, but it isn't linked to an active worker record. An admin needs to
          add you from the Workers panel and link this account — see supabase/README.md §3.
        </p>
      </div>
    )
  }

  return (
    <WorkerConsole
      worker={worker}
      onLogout={async () => {
        // Same ordering fix as AdminRoute — navigate away from /worker
        // before the session actually drops, so this route's own guard
        // never gets a chance to redirect-with-state to /login.
        navigate('/', { replace: true })
        await supabase.auth.signOut()
      }}
    />
  )
}

export default WorkerRoute
