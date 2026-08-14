import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected'

export type WorkerApplication = {
  id: string
  status: ApplicationStatus
  created_at: string
  review_note: string | null
}

/**
 * Kullanıcının en son worker başvurusu. `undefined` iken sonuç henüz gelmedi,
 * `null` iken hiç başvurmamış.
 *
 * Yalnızca en sonuncusu okunuyor: reddedilen başvurular tabloda kalıyor
 * (kullanıcı tekrar başvurabilsin diye) ama düğmenin ne göstereceğini
 * belirleyen her zaman en güncel olanı.
 */
export function useWorkerApplication(userId: string | undefined) {
  const [application, setApplication] = useState<WorkerApplication | null | undefined>(undefined)
  const [refreshCount, setRefreshCount] = useState(0)

  const refresh = useCallback(() => {
    setRefreshCount((count) => count + 1)
  }, [])

  useEffect(() => {
    if (!userId) {
      setApplication(null)
      return
    }

    let cancelled = false
    setApplication(undefined)

    supabase
      .from('worker_applications')
      .select('id, status, created_at, review_note')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) setApplication((data as WorkerApplication | null) ?? null)
      })

    return () => {
      cancelled = true
    }
  }, [userId, refreshCount])

  return { application, refresh }
}

/**
 * `app_settings.worker_applications_open` — admin başvuruları kapattığında
 * navbar'daki düğme tamamen gizleniyor. `undefined` iken ayar henüz okunmadı;
 * o sırada düğme çizilmiyor ki kapalıyken bir an görünüp kaybolmasın.
 */
export function useWorkerApplicationsOpen() {
  const [open, setOpen] = useState<boolean | undefined>(undefined)

  useEffect(() => {
    let cancelled = false

    supabase
      .from('app_settings')
      .select('value')
      .eq('key', 'worker_applications_open')
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) setOpen((data?.value as boolean | null) ?? false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return open
}
