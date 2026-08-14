import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader, Panel, StatCardView, StatusBadge, type StatCard } from './AdminUI'
import { supabase } from '../lib/supabase'
import { formatPrice } from '../data/events'

type PendingOrganizer = {
  id: string
  name: string
  tagline: string | null
  avatar_url: string | null
}

type RecentEvent = {
  id: string
  title: string
  published: boolean
  approved: boolean
  attendees: number
  organizers: { name: string } | null
}

function AdminPanel() {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(true)
  const [userCount, setUserCount] = useState(0)
  const [organizerCount, setOrganizerCount] = useState(0)
  const [eventCount, setEventCount] = useState(0)
  const [liveEventCount, setLiveEventCount] = useState(0)
  const [revenue, setRevenue] = useState(0)
  const [pendingOrganizers, setPendingOrganizers] = useState<PendingOrganizer[]>([])
  const [recentEvents, setRecentEvents] = useState<RecentEvent[]>([])
  const [actionError, setActionError] = useState('')

  async function loadDashboard() {
    setLoading(true)

    const [
      { count: users },
      { count: organizers },
      { count: events },
      { count: liveEvents },
      { data: pending },
      { data: recent },
      { data: tickets },
    ] = await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('organizers').select('id', { count: 'exact', head: true }),
      supabase.from('events').select('id', { count: 'exact', head: true }),
      supabase.from('events').select('id', { count: 'exact', head: true }).eq('published', true).eq('approved', true),
      supabase.from('organizers').select('id, name, tagline, avatar_url').eq('approved', false).order('created_at', { ascending: false }),
      supabase
        .from('events')
        .select('id, title, published, approved, attendees, organizers(name)')
        .order('created_at', { ascending: false })
        .limit(5),
      supabase.from('tickets').select('price_paid'),
    ])

    setUserCount(users ?? 0)
    setOrganizerCount(organizers ?? 0)
    setEventCount(events ?? 0)
    setLiveEventCount(liveEvents ?? 0)
    setPendingOrganizers((pending as unknown as PendingOrganizer[]) ?? [])
    setRecentEvents((recent as unknown as RecentEvent[]) ?? [])
    setRevenue((tickets ?? []).reduce((sum, t) => sum + (t.price_paid ?? 0), 0))
    setLoading(false)
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  async function approveOrganizer(id: string) {
    setActionError('')
    const { error } = await supabase.from('organizers').update({ approved: true }).eq('id', id)
    if (error) {
      setActionError(error.message)
      return
    }
    loadDashboard()
  }

  const stats: StatCard[] = [
    { label: t('admin.dashboard.totalUsers'), value: `${userCount}`, icon: 'group', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
    { label: t('admin.dashboard.organizers'), value: `${organizerCount}`, icon: 'storefront', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
    { label: t('admin.dashboard.liveEvents'), value: `${liveEventCount} / ${eventCount}`, icon: 'event_available', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
    { label: t('admin.dashboard.ticketRevenue'), value: formatPrice(revenue), icon: 'payments', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-700' },
  ]

  return (
    <>
      <PageHeader title={t('admin.dashboard.title')} subtitle={t('admin.dashboard.subtitle')} />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      {actionError && <p className="font-body-sm text-body-sm text-error">{actionError}</p>}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter">
        <div className="xl:col-span-2 space-y-stack-xl">
          <Panel
            title={t('admin.dashboard.pendingOrganizers')}
            action={
              <Link to="/admin/users" className="font-label-md text-label-md text-primary hover:underline">
                {t('admin.viewAll')}
              </Link>
            }
          >
            {loading ? (
              <p className="p-stack-lg font-body-sm text-body-sm text-on-surface-variant">{t('admin.loading')}</p>
            ) : pendingOrganizers.length === 0 ? (
              <p className="p-stack-lg font-body-sm text-body-sm text-on-surface-variant">{t('admin.dashboard.nothingWaiting')}</p>
            ) : (
              <div className="divide-y divide-outline-variant">
                {pendingOrganizers.map((org) => (
                  <div
                    key={org.id}
                    className="p-stack-md hover:bg-surface-container-low transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      {org.avatar_url ? (
                        <img className="w-12 h-12 rounded-full object-cover border border-outline-variant" src={org.avatar_url} alt={org.name} />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center text-primary font-bold">
                          {org.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-label-md text-label-md text-on-surface font-bold">{org.name}</p>
                        {org.tagline && <p className="font-body-sm text-body-sm text-on-surface-variant">{org.tagline}</p>}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => approveOrganizer(org.id)}
                      className="px-3 py-1.5 bg-primary text-on-primary rounded-lg font-label-sm text-label-sm hover:bg-surface-tint transition-colors"
                    >
                      {t('admin.approve')}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Panel>

          <Panel
            title={t('admin.dashboard.recentEvents')}
            action={
              <Link to="/admin/events" className="font-label-md text-label-md text-primary hover:underline">
                {t('admin.viewAll')}
              </Link>
            }
          >
            {loading ? (
              <p className="p-stack-lg font-body-sm text-body-sm text-on-surface-variant">{t('admin.loading')}</p>
            ) : recentEvents.length === 0 ? (
              <p className="p-stack-lg font-body-sm text-body-sm text-on-surface-variant">{t('admin.dashboard.noEvents')}</p>
            ) : (
              <div className="divide-y divide-outline-variant">
                {recentEvents.map((event) => {
                  const status = !event.published ? t('admin.statuses.draft') : !event.approved ? t('admin.statuses.pendingApproval') : t('admin.statuses.live')
                  const tone = status === 'Live' ? 'success' : status === 'Pending Approval' ? 'warning' : 'neutral'
                  return (
                    <div key={event.id} className="p-stack-md flex items-center justify-between gap-4">
                      <div>
                        <p className="font-label-md text-label-md text-on-surface font-bold">{event.title}</p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">{event.organizers?.name ?? '—'}</p>
                      </div>
                      <StatusBadge label={status} tone={tone} />
                    </div>
                  )
                })}
              </div>
            )}
          </Panel>
        </div>

        <div className="xl:col-span-1 space-y-stack-xl">
          <section className="bg-white border border-outline-variant rounded-2xl shadow-sm p-stack-lg">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-4">{t('admin.dashboard.quickLinks')}</h2>
            <div className="flex flex-col gap-2">
              <Link to="/admin/events" className="font-label-md text-label-md text-primary hover:underline">
                {t('admin.dashboard.reviewPending')}
              </Link>
              <Link to="/admin/users" className="font-label-md text-label-md text-primary hover:underline">
                {t('admin.dashboard.manageUsers')}
              </Link>
              <Link to="/admin/workers" className="font-label-md text-label-md text-primary hover:underline">
                {t('admin.dashboard.manageStaff')}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

export default AdminPanel
