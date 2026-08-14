import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export type CurrentWorker = {
  id: string
  name: string
  email: string
  status: 'Active' | 'Passive'
}

/**
 * Açık olan `useCurrentWorker` örnekleri. "Become a worker" sonrası kaydı
 * yeniden çekmek için gerekiyor: navbar ile worker rotası hook'u ayrı ayrı
 * çağırıyor, biri değişince diğerinin haberi olmuyordu.
 */
const listeners = new Set<() => void>()

/** Worker kaydı değiştikten sonra çağrılır; tüm hook örnekleri veriyi tazeler. */
export function refreshCurrentWorker() {
  listeners.forEach((notify) => notify())
}

/**
 * Giriş yapmış kullanıcının `public.workers` kaydı — admin için `useIsAdmin`
 * ile aynı desen. `undefined` iken sonuç henüz gelmedi, `null` iken bu
 * hesabın bağlı bir worker kaydı yok.
 */
export function useCurrentWorker(userId: string | undefined) {
  const [worker, setWorker] = useState<CurrentWorker | null | undefined>(undefined)
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    const notify = () => setRefreshCount((count) => count + 1)
    listeners.add(notify)
    return () => {
      listeners.delete(notify)
    }
  }, [])

  useEffect(() => {
    if (!userId) {
      setWorker(null)
      return
    }

    let cancelled = false
    setWorker(undefined)

    supabase
      .from('workers')
      .select('id, name, email, status')
      .eq('user_id', userId)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) setWorker((data as CurrentWorker | null) ?? null)
      })

    return () => {
      cancelled = true
    }
  }, [userId, refreshCount])

  return worker
}
