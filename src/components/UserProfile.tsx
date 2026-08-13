import { useMemo, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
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
import { useLanguage } from '../i18n/LanguageContext'
import { formatPriceI18n, localizeEvent } from '../i18n/localizeEvent'
import type { AppMessages } from '../i18n/appMessages'

type MyTicket = {
  eventId: string
  tierId: string
  status: 'upcoming' | 'attended'
  purchasedOn: string
}

const MY_TICKETS: MyTicket[] = [
  {
    eventId: 'global-dev-summit',
    tierId: 'vip',
    status: 'upcoming',
    purchasedOn: '2026-06-12',
  },
  {
    eventId: 'ai-product-conf',
    tierId: 'student',
    status: 'upcoming',
    purchasedOn: '2026-07-01',
  },
  {
    eventId: 'indie-night-live',
    tierId: 'free',
    status: 'attended',
    purchasedOn: '2026-03-20',
  },
]

const STATUS_TONE: Record<MyTicket['status'], Tone> = {
  upcoming: 'primary',
  attended: 'success',
}

function tierCopy(tierId: string, t: AppMessages) {
  const key = tierId as keyof AppMessages['tickets']['tiers']
  return t.tickets.tiers[key]
}

function UserProfile() {
  const { session, loading } = useAuth()
  const { app: t } = useLanguage()

  if (!loading && !session) {
    return <Navigate to="/login" replace />
  }

  if (loading || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-sm leading-6 text-slate-500">
          {t.profile.loading}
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
  createdAt,
  metadata,
}: {
  email: string
  userId: string
  createdAt: string
  metadata: Record<string, unknown>
}) {
  const { lang, app: t } = useLanguage()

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

  const memberSince = new Date(createdAt).toLocaleDateString(
    lang === 'tr' ? 'tr-TR' : 'en-US',
    {
      month: 'long',
      year: 'numeric',
    },
  )

  const myTickets = useMemo(
    () =>
      MY_TICKETS.map((ticket) => ({
        ticket,
        event: EVENTS.find((e) => e.id === ticket.eventId),
      })).filter(
        (
          row,
        ): row is {
          ticket: MyTicket
          event: NonNullable<(typeof EVENTS)[number]>
        } => Boolean(row.event),
      ),
    [],
  )

  const upcomingCount = myTickets.filter(
    (row) => row.ticket.status === 'upcoming',
  ).length

  const attendedCount = myTickets.filter(
    (row) => row.ticket.status === 'attended',
  ).length

  const totalSpent = myTickets.reduce((sum, row) => {
    const tier = getTicketTier(row.ticket.tierId)

    return (
      sum +
      (tier ? Math.round(row.event.price * tier.multiplier) : 0)
    )
  }, 0)

  const stats: StatCard[] = [
    {
      label: t.profile.upcomingEvents,
      value: String(upcomingCount),
      icon: 'event_upcoming',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
    },
    {
      label: t.profile.eventsAttended,
      value: String(attendedCount),
      icon: 'task_alt',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      label: t.profile.totalTickets,
      value: String(myTickets.length),
      icon: 'confirmation_number',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
    },
    {
      label: t.profile.totalSpent,
      value: formatPriceI18n(totalSpent, t),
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
    setSaveMessage(error ? error.message : t.profile.saved)
  }

  async function handlePasswordReset() {
    setResetSending(true)
    setResetMessage('')

    const { error } = await supabase.auth.resetPasswordForEmail(email)

    setResetSending(false)
    setResetMessage(
      error
        ? error.message
        : t.profile.resetSent.replace('{email}', email),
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
                        ? t.profile.organizer
                        : t.profile.attendee
                    }
                    tone="primary"
                  />

                  <span className="text-sm leading-6 text-slate-400">
                    {t.profile.memberSince} {memberSince}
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
                title={t.profile.myTickets}
                action={
                  <Link
                    className="text-sm font-semibold text-violet-600 transition-colors duration-300 hover:text-violet-700"
                    to="/events"
                  >
                    {t.profile.browseEvents}
                  </Link>
                }
              >
                {myTickets.length === 0 ? (
                  <div className="p-stack-lg text-center text-sm leading-6 text-slate-500">
                    {t.profile.noTickets}
                  </div>
                ) : (
                  <div className="divide-y divide-slate-200">

                    {myTickets.map(({ ticket, event: rawEvent }) => {
                      const event = localizeEvent(rawEvent, lang)
                      const tier = tierCopy(ticket.tierId, t)

                      return (
                        <div
                          key={`${event.id}-${ticket.purchasedOn}`}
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
                                {tier?.name ?? t.profile.standard}
                              </p>
                            </div>

                          </div>

                          <div className="flex items-center gap-2">

                            <StatusBadge
                              label={
                                ticket.status === 'upcoming'
                                  ? t.profile.upcoming
                                  : t.profile.attended
                              }
                              tone={STATUS_TONE[ticket.status]}
                            />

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
                              {t.profile.view}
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
              <Panel title={t.profile.editProfile} padded>
                <div className="space-y-4">

                  <div>
                    <label
                      htmlFor="full-name"
                      className="block text-xs font-semibold text-slate-500 mb-1.5"
                    >
                      {t.profile.fullName}
                    </label>

                    <input
                      id="full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) =>
                        setFullName(e.target.value)
                      }
                      placeholder={t.profile.namePlaceholder}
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
                      {t.profile.email}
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
                    {saving ? t.profile.saving : t.profile.saveChanges}
                  </button>

                </div>
              </Panel>

              {/* Security */}
              <Panel title={t.profile.security} padded>
                <div className="space-y-3">

                  <p className="text-sm leading-6 text-slate-500">
                    {t.profile.securityHint}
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
                      ? t.profile.sending
                      : t.profile.resetPassword}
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
