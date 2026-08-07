import { Navigate, useNavigate } from 'react-router-dom'
import { getWorkerById } from '../data/workers'
import WorkerConsole from './WorkerConsole'

const AUTH_KEY = 'meetpoint_worker_auth'

function WorkerRoute() {
  const navigate = useNavigate()
  const workerId = sessionStorage.getItem(AUTH_KEY)
  const worker = workerId ? getWorkerById(workerId) : undefined

  if (!worker || worker.status === 'Passive') {
    return <Navigate to="/login" replace />
  }

  return (
    <WorkerConsole
      worker={worker}
      onLogout={() => {
        sessionStorage.removeItem(AUTH_KEY)
        navigate('/')
      }}
    />
  )
}

export default WorkerRoute
