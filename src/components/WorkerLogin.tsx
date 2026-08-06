import { useState, type FormEvent } from 'react'
import { getWorkerByEmail, type WorkerAccount } from '../data/workers'

function WorkerLogin({ onSuccess }: { onSuccess: (worker: WorkerAccount) => void }) {
  const [email, setEmail] = useState('')
  const [accessCode, setAccessCode] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    const worker = getWorkerByEmail(email)

    if (!worker || worker.accessCode !== accessCode) {
      setError('Invalid email or access code.')
      return
    }

    if (worker.status === 'Passive') {
      setError('This worker account is no longer active. Contact an admin.')
      return
    }

    setError('')
    onSuccess(worker)
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-surface-container-low px-margin-mobile">
      <div className="w-full max-w-sm bg-surface-lowest rounded-2xl shadow-modal border border-outline-variant p-stack-xl">
        <div className="flex flex-col items-center text-center mb-stack-lg">
          <div className="w-12 h-12 rounded-lg bg-primary text-on-primary flex items-center justify-center font-display font-bold text-headline-md mb-stack-md">
            M
          </div>
          <h1 className="font-display font-bold text-headline-md text-on-surface">Worker Check-In</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Sign in with your assigned worker account.</p>
        </div>

        <form className="flex flex-col gap-stack-md" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <label className="font-label-md text-label-md text-on-surface" htmlFor="worker-email">
              Email
            </label>
            <input
              id="worker-email"
              type="email"
              autoComplete="username"
              className="w-full h-12 px-4 rounded-xl bg-surface border border-outline-variant text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label-md text-label-md text-on-surface" htmlFor="worker-access-code">
              Access Code
            </label>
            <input
              id="worker-access-code"
              type="password"
              autoComplete="current-password"
              className="w-full h-12 px-4 rounded-xl bg-surface border border-outline-variant text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="••••••"
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
            />
          </div>

          {error && <p className="font-body-sm text-body-sm text-error">{error}</p>}

          <button
            type="submit"
            className="mt-stack-sm w-full h-12 bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  )
}

export default WorkerLogin
