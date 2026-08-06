import { useState } from 'react'
import { getWorkerById } from '../data/workers'
import WorkerConsole from './WorkerConsole'
import WorkerLogin from './WorkerLogin'

const AUTH_KEY = 'meetpoint_worker_auth'

function WorkerRoute() {
  const [workerId, setWorkerId] = useState<string | null>(() => sessionStorage.getItem(AUTH_KEY))
  const worker = workerId ? getWorkerById(workerId) : undefined

  if (!worker || worker.status === 'Passive') {
    return (
      <WorkerLogin
        onSuccess={(loggedInWorker) => {
          sessionStorage.setItem(AUTH_KEY, loggedInWorker.id)
          setWorkerId(loggedInWorker.id)
        }}
      />
    )
  }

  return (
    <WorkerConsole
      worker={worker}
      onLogout={() => {
        sessionStorage.removeItem(AUTH_KEY)
        setWorkerId(null)
      }}
    />
  )
}

export default WorkerRoute
