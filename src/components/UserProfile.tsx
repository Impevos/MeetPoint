import { useTranslation } from 'react-i18next'
import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'
import { EVENTS } from '../data/events'
import { getTicketTier } from '../data/tickets'
import {
  Panel,
  StatCardView,
  StatusBadge,
  type StatCard,
  type Tone,
} from './AdminUI'
import Footer from './Footer'
import TopNavBar from './TopNavBar'

type MyTicket = {
  id: string
  eventId: string
  tierId: string
  pnr: string
  checkedIn: boolean
  status: 'upcoming' | 'attended'
  pricePaid: number
}

/**
 * QR yükü. Bilet id'si uuid ve bilet zaten tek bir kullanıcıya + tek bir
 * etkinliğe bağlı olduğu için kod kendiliğinden kişiye ve etkinliğe özel
 * oluyor; kapıda hangi etkinlikte olunduğu ayrıca `check_in_ticket`'a
 * gönderiliyor ve başka etkinliğin bileti reddediliyor.
 */
function qrPayload(ticketId: string) {
  return `MEETPOINT:${ticketId}`
}

const STATUS_TONE: Record<MyTicket['status'], Tone> = {
  upcoming: 'primary',
  attended: 'success',
}

function UserProfile() {
  const { t } = useTranslation()
  const { session, loading } = useAuth()

  if (!loading && !session) {
    return <Navigate to="/login" replace />
  }

  if (loading || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-sm leading-6 text-slate-500">
          {t('profile.loading')}
        </p>
      </div>
    )
  }

  return (
    <ProfileContent
      email={session.user.email ?? ''}
      userId={session.user.id}
      createdAt={session.user.created_at}
      metadata={session.user.user_metadata}
    />
  )
}

function ProfileContent({
  email,
  userId,
  createdAt,
  metadata,
}: {
  email: string
  userId: string
  createdAt: string
  metadata: Record<string, unknown>
}) {
  const { t } = useTranslation()
  const initialName =
    typeof metadata.full_name === 'string' ? metadata.full_name : ''

  const role = typeof metadata.role === 'string' ? metadata.role : 'user'

  const [fullName, setFullName] = useState(initialName)
  const [saving, setSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [resetSending, setResetSending] = useState(false)
  const [resetMessage, setResetMessage] = useState('')

  const displayName = fullName.trim() || email.split('@')[0]
  const initial = displayName.charAt(0).toUpperCase()

  const memberSince = new Date(createdAt).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const [tickets, setTickets] = useState<MyTicket[]>([])

  useEffect(() => {
    if (!userId) return
    let cancelled = false

    supabase
      .from('tickets')
      .select('id, event_id, tier_id, pnr, checked_in, price_paid, events(start_date)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (cancelled) return
        type Row = {
          id: string
          event_id: string
          tier_id: string
          pnr: string
          checked_in: boolean
          price_paid: number
          events: { start_date: string } | null
        }
        const today = new Date().toISOString().slice(0, 10)
        setTickets(
          ((data ?? []) as unknown as Row[]).map((row) => ({
            id: row.id,
            eventId: row.event_id,
            tierId: row.tier_id,
            pnr: row.pnr,
            checkedIn: row.checked_in,
            pricePaid: row.price_paid,
            // Giriş yapılmışsa ya da tarih geçmişse "katıldın" sayılıyor.
            status: row.checked_in || (row.events?.start_date ?? '') < today ? 'attended' : 'upcoming',
          })),
        )
      })

    return () => {
      cancelled = true
    }
  }, [userId])

  const myTickets = useMemo(
    () =>
      tickets
        .map((ticket) => ({
          ticket,
          event: EVENTS.find((e) => e.id === ticket.eventId),
        }))
        .filter(
          (
            row,
          ): row is {
            ticket: MyTicket
            event: NonNullable<(typeof EVENTS)[number]>
          } => Boolean(row.event),
        ),
    [tickets],
  )

  const upcomingCount = myTickets.filter(
    (row) => row.ticket.status === 'upcoming',
  ).length

  const attendedCount = myTickets.filter(
    (row) => row.ticket.status === 'attended',
  ).length

  // Satın alma anındaki tutar biletle birlikte saklanıyor; etkinliğin fiyatı
  // sonradan değişse bile geçmiş harcama doğru kalıyor.
  const totalSpent = myTickets.reduce((sum, row) => sum + row.ticket.pricePaid, 0)

  const stats: StatCard[] = [
    {
      label: t('profile.upcomingEvents'),
      value: String(upcomingCount),
      icon: 'event_upcoming',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
    },
    {
      label: t('profile.eventsAttended'),
      value: String(attendedCount),
      icon: 'task_alt',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      label: t('profile.totalTickets'),
      value: String(myTickets.length),
      icon: 'confirmation_number',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
    },
    {
      label: t('profile.totalSpent'),
      value: `$${totalSpent}`,
      icon: 'payments',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
    },
  ]

  async function handleSaveProfile() {
    setSaving(true)
    setSaveMessage('')

    const { error } = await supabase.auth.updateUser({
      data: {
        full_name: fullName.trim(),
      },
    })

    setSaving(false)
    setSaveMessage(error ? error.message : t('profile.updated'))
  }

  async function handlePasswordReset() {
    setResetSending(true)
    setResetMessage('')

    const { error } = await supabase.auth.resetPasswordForEmail(email)

    setResetSending(false)
    setResetMessage(
      error
        ? error.message
        : `Password reset link sent to ${email}.`,
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <TopNavBar />

      <main className="flex-1 pt-24 pb-stack-xl px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto space-y-stack-xl">

          {/* Profile Header */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-2xl font-bold shrink-0">
                {initial}
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                  {displayName}
                </h1>

                <p className="text-sm leading-6 text-slate-500 mt-1">
                  {email}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <StatusBadge
                    label={
                      role === 'organizer'
                        ? t('profile.organizer')
                        : t('profile.attendee')
                    }
                    tone="primary"
                  />

                  <span className="text-sm leading-6 text-slate-400">
                    Member since {memberSince}
                  </span>
                </div>
              </div>
            </div>
          </header>

          {/* Statistics */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {stats.map((stat) => (
              <StatCardView
                key={stat.label}
                stat={stat}
              />
            ))}
          </section>

          {/* Main Content */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter">

            {/* Tickets */}
            <div className="xl:col-span-2 space-y-stack-xl">

              <Panel
                title={t('profile.myTickets')}
                action={
                  <Link
                    className="text-sm font-semibold text-violet-600 transition-colors duration-300 hover:text-violet-700"
                    to="/events"
                  >
                    {t('profile.browseEvents')}
                  </Link>
                }
              >
                {myTickets.length === 0 ? (
                  <div className="p-stack-lg text-center text-sm leading-6 text-slate-500">
                    {t('profile.noTickets')}
                  </div>
                ) : (
                  <div className="divide-y divide-slate-200">

                    {myTickets.map(({ ticket, event }) => {
                      const tier = getTicketTier(ticket.tierId)

                      return (
                        <div
                          key={ticket.id}
                          className="p-stack-md hover:bg-violet-50 transition-colors duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >

                          <div className="flex items-center gap-4">

                            <img
                              className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                              src={event.image}
                              alt={event.title}
                            />

                            <div>
                              <p className="text-sm font-semibold text-slate-900">
                                {event.title}
                              </p>

                              <p className="text-sm leading-6 text-slate-500">
                                {event.date} • {event.venue} •{' '}
                                {tier?.name ?? t('profile.standard')}
                              </p>
                            </div>

                          </div>

                          <div className="flex items-center gap-2">

                            <StatusBadge
                              label={
                                ticket.status === 'upcoming'
                                  ? t('profile.upcoming')
                                  : t('profile.attended')
                              }
                              tone={STATUS_TONE[ticket.status]}
                            />

                            {/* Kapıda okutulacak kod. PNR de yazılı: kamera
                                çalışmazsa görevli elle girebiliyor. */}
                            <details className="group">
                              <summary className="cursor-pointer list-none rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700">
                                {t('profile.showTicket')}
                              </summary>

                              <div className="mt-3 flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4">
                                <QRCodeSVG value={qrPayload(ticket.id)} size={148} level="M" />

                                <p className="font-mono text-sm font-bold tracking-widest text-slate-900">
                                  {ticket.pnr}
                                </p>

                                <p className="max-w-[200px] text-center text-xs leading-4 text-slate-400">
                                  {t('profile.qrHint')}
                                </p>

                                {ticket.checkedIn && (
                                  <p className="text-xs font-semibold text-emerald-600">
                                    {t('profile.alreadyCheckedIn')}
                                  </p>
                                )}
                              </div>
                            </details>

                            <Link
                              to={`/events/${event.id}`}
                              className="
                                inline-flex
                                items-center
                                justify-center
                                h-10
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                px-4
                                text-sm
                                font-semibold
                                text-slate-700
                                transition-all
                                duration-300
                                hover:border-violet-300
                                hover:text-violet-600
                                hover:-translate-y-0.5
                              "
                            >
                              {t('profile.view')}
                            </Link>

                          </div>
                        </div>
                      )
                    })}

                  </div>
                )}
              </Panel>

            </div>

            {/* Sidebar */}
            <div className="xl:col-span-1 space-y-stack-xl">

              {/* Edit Profile */}
              <Panel title={t('profile.editProfile')} padded>
                <div className="space-y-4">

                  <div>
                    <label
                      htmlFor="full-name"
                      className="block text-xs font-semibold text-slate-500 mb-1.5"
                    >
                      {t('profile.fullName')}
                    </label>

                    <input
                      id="full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) =>
                        setFullName(e.target.value)
                      }
                      placeholder={t('profile.namePlaceholder')}
                      className="
                        w-full
                        h-12
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-violet-600
                        focus:ring-4
                        focus:ring-violet-600/20
                      "
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-email"
                      className="block text-xs font-semibold text-slate-500 mb-1.5"
                    >
                      {t('profile.email')}
                    </label>

                    <input
                      id="profile-email"
                      type="email"
                      value={email}
                      disabled
                      className="
                        w-full
                        h-12
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-100
                        px-4
                        text-sm
                        text-slate-400
                        outline-none
                        cursor-not-allowed
                      "
                    />
                  </div>

                  {saveMessage && (
                    <p className="text-sm leading-6 text-slate-500">
                      {saveMessage}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    disabled={saving}
                    className="
                      w-full
                      h-12
                      rounded-xl
                      bg-violet-600
                      px-5
                      text-sm
                      font-semibold
                      text-white
                      transition-all
                      duration-300
                      hover:bg-violet-700
                      hover:-translate-y-0.5
                      hover:shadow-lg
                      hover:shadow-violet-500/20
                      disabled:opacity-60
                      disabled:cursor-not-allowed
                    "
                  >
                    {saving ? 'Saving…' : t('profile.saveChanges')}
                  </button>

                </div>
              </Panel>

              {/* Security */}
              <Panel title={t('profile.security')} padded>
                <div className="space-y-3">

                  <p className="text-sm leading-6 text-slate-500">
                    {t('profile.resetHint')}
                  </p>

                  {resetMessage && (
                    <p className="text-sm leading-6 text-slate-500">
                      {resetMessage}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handlePasswordReset}
                    disabled={resetSending}
                    className="
                      w-full
                      h-12
                      rounded-xl
                      border
                      border-slate-200
                      bg-white
                      px-5
                      text-sm
                      font-semibold
                      text-slate-700
                      transition-all
                      duration-300
                      hover:border-violet-300
                      hover:text-violet-600
                      hover:-translate-y-0.5
                      disabled:opacity-60
                      disabled:cursor-not-allowed
                    "
                  >
                    {resetSending
                      ? 'Sending…'
                      : t('profile.resetPassword')}
                  </button>

                </div>
              </Panel>

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default UserProfile