import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export type CurrentWorker = {
  id: string
  name: string
  email: string
  status: 'Active' | 'Passive'
}

/**
 * Giriş yapmış kullanıcının `public.workers` kaydı — admin için `useIsAdmin`
 * ile aynı desen. `undefined` iken sonuç henüz gelmedi, `null` iken bu
 * hesabın bağlı bir worker kaydı yok.
 *
 * Kayıt admin başvuruyu onayladığı anda açılıyor, yani değişiklik kullanıcının
 * kendi sekmesinde tetiklenmiyor; onay sonrası menünün güncellenmesi için
 * sayfanın yeniden yüklenmesi gerekiyor. Kullanıcı bu arada bildirim alıyor.
 */
export function useCurrentWorker(userId: string | undefined) {
  const [worker, setWorker] = useState<CurrentWorker | null | undefined>(undefined)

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
  }, [userId])

  return worker
}
