import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { refreshCurrentWorker } from '../hooks/useCurrentWorker'
import { supabase } from '../lib/supabase'

/**
 * Normal kullanıcıyı worker'a çeviren düğme. Bütün iş `become_worker()`
 * RPC'sinde (bkz. 0012_become_worker.sql); burada yalnızca çağrı, hata
 * gösterimi ve panele yönlendirme var.
 *
 * Başarıdan sonra `refreshCurrentWorker()` şart: navbar'ın worker kaydı
 * yoksa sayılır ve tazelenmezse kullanıcı worker olduktan sonra da eski
 * menüyü görmeye devam ederdi.
 */
function BecomeWorkerButton({
  variant,
  onDone,
}: {
  variant: 'desktop' | 'mobile'
  onDone?: () => void
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function becomeWorker() {
    setBusy(true)
    setError('')

    const { error: rpcError } = await supabase.rpc('become_worker')

    setBusy(false)

    if (rpcError) {
      setError(rpcError.message)
      return
    }

    refreshCurrentWorker()
    onDone?.()
    navigate('/worker')
  }

  const icon = busy ? 'progress_activity' : 'badge'
  const text = busy ? 'Setting up…' : 'Become a Worker'

  if (variant === 'mobile') {
    return (
      <div className="mt-1">
        <button
          type="button"
          onClick={becomeWorker}
          disabled={busy}
          className="
            flex
            w-full
            items-center
            gap-3
            rounded-xl
            px-4
            py-3
            text-left
            text-sm
            font-semibold
            text-slate-600
            transition-all
            hover:bg-violet-50
            hover:text-violet-700
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >
          <span
            className={`material-symbols-outlined text-[20px] ${busy ? 'animate-spin' : ''}`}
          >
            {icon}
          </span>

          {text}
        </button>

        {error && <p className="px-4 pb-1 text-xs text-red-600">{error}</p>}
      </div>
    )
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={becomeWorker}
        disabled={busy}
        className="
          group
          inline-flex
          h-10
          items-center
          gap-1.5
          rounded-full
          border
          border-violet-200
          bg-violet-50
          px-4
          text-sm
          font-bold
          text-violet-700
          transition-all
          duration-300
          hover:-translate-y-0.5
          hover:bg-violet-100
          hover:shadow-md
          hover:shadow-violet-500/15
          disabled:cursor-not-allowed
          disabled:opacity-60
          disabled:hover:translate-y-0
        "
      >
        <span
          className={`material-symbols-outlined text-[18px] ${busy ? 'animate-spin' : ''}`}
        >
          {icon}
        </span>

        <span>{text}</span>
      </button>

      {error && (
        <p
          className="
            absolute
            right-0
            top-full
            z-[100]
            mt-2
            w-64
            rounded-xl
            border
            border-red-200
            bg-white
            px-3
            py-2
            text-xs
            text-red-600
            shadow-lg
          "
        >
          {error}
        </p>
      )}
    </div>
  )
}

export default BecomeWorkerButton
