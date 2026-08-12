/**
 * Admin ve çalışan oturumları Supabase'de değil `sessionStorage`'da tutuluyor
 * (statik hesaplar). Anahtarlar birden fazla ekranda okunduğu için burada
 * toplandı — yeni bir yerde ihtiyaç olursa string'i tekrar yazmak yerine
 * buradan alın.
 */
export const ADMIN_AUTH_KEY = 'meetpoint_admin_auth'
export const WORKER_AUTH_KEY = 'meetpoint_worker_auth'

export function hasAdminSession() {
  return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true'
}

export function hasWorkerSession() {
  return Boolean(sessionStorage.getItem(WORKER_AUTH_KEY))
}

/** Supabase hesabı olmayan ama giriş yapmış sayılan personel oturumları. */
export function hasStaffSession() {
  return hasAdminSession() || hasWorkerSession()
}
