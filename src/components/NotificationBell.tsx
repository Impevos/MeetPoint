import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useIsAdmin } from '../hooks/useIsAdmin'
import { supabase } from '../lib/supabase'

type Notification = {
  id: string
  event_id: string | null
  message: string
  read: boolean
  created_at: string
}

const POLL_MS = 30_000

function timeAgo(iso: string, t: TFunction) {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (seconds < 60) return t('notifications.justNow')
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return t('notifications.minutesAgo', { value: minutes })
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return t('notifications.hoursAgo', { value: hours })
  return t('notifications.daysAgo', { value: Math.floor(hours / 24) })
}

/** Every logged-in user gets their own bell — recipient scoping is entirely RLS, no props needed. */
function NotificationBell() {
  const { t } = useTranslation()
  const { session } = useAuth()
  const isAdmin = useIsAdmin(session?.user.id)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [open, setOpen] = useState(false)
  /** Panel açıldığı anda okunmamış olanlar — vurgu panel kapanana kadar kalsın diye. */
  const [highlighted, setHighlighted] = useState<Set<string>>(new Set())
  const containerRef = useRef<HTMLDivElement>(null)

  async function load() {
    if (!session) return
    // `recipient_id` filtresi şart: adminlerin RLS politikası bütün satırları
    // görmelerine izin veriyor, filtre olmadan admin herkesin bildirimini
    // kendi zilinde sayıyordu.
    const { data } = await supabase
      .from('notifications')
      .select('id, event_id, message, read, created_at')
      .eq('recipient_id', session.user.id)
      .order('created_at', { ascending: false })
      .limit(30)
    setNotifications((data as Notification[] | null) ?? [])
  }

  useEffect(() => {
    if (!session) return
    load()
    const interval = window.setInterval(load, POLL_MS)
    return () => window.clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.id])

  useEffect(() => {
    if (!open) return
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  if (!session) return null

  async function markAllRead(unreadIds: string[]) {
    if (unreadIds.length === 0) return
    setNotifications((current) => current.map((n) => ({ ...n, read: true })))
    await supabase.from('notifications').update({ read: true }).in('id', unreadIds)
  }

  /**
   * Zile basmak rozeti temizler — panelin açılması "gördüm" demek.
   * Okunmamış olanların arka plan vurgusu `highlighted` ile panel kapanana
   * kadar korunuyor; yoksa kullanıcı tam bakarken hepsi aynı anda soluyordu.
   */
  function handleBellClick() {
    if (open) {
      setOpen(false)
      return
    }

    const unreadIds = notifications.filter((n) => !n.read).map((n) => n.id)
    setHighlighted(new Set(unreadIds))
    setOpen(true)
    markAllRead(unreadIds)
  }

  function linkFor(n: Notification) {
    if (isAdmin) return '/admin/events'
    if (n.event_id) return `/events/${n.event_id}`
    return '/organizer'
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={handleBellClick}
        aria-label={t('notifications.aria')}
        className="relative w-10 h-10 rounded-xl border border-outline-variant bg-white flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 transition-colors"
      >
        <span className="material-symbols-outlined text-[20px]">notifications</span>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-error text-white text-[10px] font-bold flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto bg-white border border-outline-variant rounded-2xl shadow-modal z-50">
          {/* "Mark all read" düğmesi kaldırıldı: panel açılınca hepsi zaten
              okundu sayılıyor, düğme hiçbir zaman görünmezdi. */}
          <div className="p-stack-md border-b border-outline-variant">
            <p className="font-label-md text-label-md text-on-surface font-bold">{t('notifications.title')}</p>
          </div>

          {notifications.length === 0 ? (
            <p className="p-stack-lg text-center font-body-sm text-body-sm text-on-surface-variant">{t('notifications.empty')}</p>
          ) : (
            <div className="divide-y divide-outline-variant">
              {notifications.map((n) => (
                <Link
                  key={n.id}
                  to={linkFor(n)}
                  onClick={() => setOpen(false)}
                  className={`block p-stack-md hover:bg-surface-container-low transition-colors ${highlighted.has(n.id) ? 'bg-primary/5' : ''}`}
                >
                  <p className="font-label-sm text-label-sm text-on-surface">{n.message}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{timeAgo(n.created_at, t)}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default NotificationBell
