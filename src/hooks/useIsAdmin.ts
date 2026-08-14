import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

/**
 * Admin bilgisi `user_metadata`'da değil `user_roles` tablosunda tutuluyor —
 * kullanıcı kendi metadata'sını değiştirebildiği için orada olsaydı herkes
 * kendini admin yapabilirdi (bkz. supabase/migrations/0002). Bu yüzden rol
 * her oturum için ayrı bir sorguyla kontrol ediliyor.
 *
 * Dönüş değeri `null` iken sonuç henüz gelmedi — "admin değil" ile karıştırma.
 */
export function useIsAdmin(userId: string | undefined) {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)

  useEffect(() => {
    if (!userId) {
      setIsAdmin(false)
      return
    }

    let cancelled = false
    setIsAdmin(null)

    supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .eq('role', 'admin')
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) setIsAdmin(Boolean(data))
      })

    return () => {
      cancelled = true
    }
  }, [userId])

  return isAdmin
}
