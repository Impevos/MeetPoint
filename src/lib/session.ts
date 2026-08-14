/**
 * Worker oturumları Supabase'de değil `sessionStorage`'da tutuluyor (statik
 * hesaplar — bkz. `src/data/workers.ts`). Admin artık gerçek bir Supabase
 * oturumu (bkz. `useIsAdmin`), bu yüzden burada değil.
 */
export const WORKER_AUTH_KEY = 'meetpoint_worker_auth'

export function hasWorkerSession() {
  return Boolean(sessionStorage.getItem(WORKER_AUTH_KEY))
}

/** Supabase hesabı olmayan ama giriş yapmış sayılan personel oturumları. */
export function hasStaffSession() {
  return hasWorkerSession()
}
