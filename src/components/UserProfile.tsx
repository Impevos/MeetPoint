import { useMemo, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'
import { EVENTS } from '../data/events'
import { getTicketTier } from '../data/tickets'
import { ADMIN_BUTTON_GHOST, ADMIN_BUTTON_PRIMARY, ADMIN_INPUT, Panel, StatCardView, StatusBadge, type StatCard, type Tone } from './AdminUI'
import Footer from './Footer'
import TopNavBar from './TopNavBar'

type MyTicket = {
  eventId: string
  tierId: string
  status: 'upcoming' | 'attended'
  purchasedOn: string
}

/** Sample purchase history for the logged-in account — static, mirrors the rest of the app's static data pattern. */
const MY_TICKETS: MyTicket[] = [
  { eventId: 'global-dev-summit', tierId: 'vip', status: 'upcoming', purchasedOn: '2026-06-12' },
  { eventId: 'ai-product-conf', tierId: 'student', status: 'upcoming', purchasedOn: '2026-07-01' },
  { eventId: 'indie-night-live', tierId: 'free', status: 'attended', purchasedOn: '2026-03-20' },
]

const STATUS_TONE: Record<MyTicket['status'], Tone> = {
  upcoming: 'primary',
  attended: 'success',
}

function UserProfile() {
  const { session, loading } = useAuth()

  if (!loading && !session) {
    return <Navigate to="/login" replace />
  }

  if (loading || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <p className="font-body-md text-body-md text-on-surface-variant">Loading profile…</p>
      </div>
    )
  }

  return <ProfileContent email={session.user.email ?? ''} userId={session.user.id} createdAt={session.user.created_at} metadata={session.user.user_metadata} />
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
  const initialName = typeof metadata.full_name === 'string' ? metadata.full_name : ''
  const role = typeof metadata.role === 'string' ? metadata.role : 'user'

  const [fullName, setFullName] = useState(initialName)
  const [saving, setSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [resetSending, setResetSending] = useState(false)
  const [resetMessage, setResetMessage] = useState('')

  const displayName = fullName.trim() || email.split('@')[0]
  const initial = displayName.charAt(0).toUpperCase()
  const memberSince = new Date(createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const myTickets = useMemo(
    () =>
      MY_TICKETS.map((ticket) => ({ ticket, event: EVENTS.find((e) => e.id === ticket.eventId) })).filter(
        (row): row is { ticket: MyTicket; event: NonNullable<(typeof EVENTS)[number]> } => Boolean(row.event),
      ),
    [],
  )

  const upcomingCount = myTickets.filter((row) => row.ticket.status === 'upcoming').length
  const attendedCount = myTickets.filter((row) => row.ticket.status === 'attended').length
  const totalSpent = myTickets.reduce((sum, row) => {
    const tier = getTicketTier(row.ticket.tierId)
    return sum + (tier ? Math.round(row.event.price * tier.multiplier) : 0)
  }, 0)

  const stats: StatCard[] = [
    { label: 'Upcoming Events', value: String(upcomingCount), icon: 'event_upcoming', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
    { label: 'Events Attended', value: String(attendedCount), icon: 'task_alt', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-700' },
    { label: 'Total Tickets', value: String(myTickets.length), icon: 'confirmation_number', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
    { label: 'Total Spent', value: `$${totalSpent}`, icon: 'payments', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
  ]

  async function handleSaveProfile() {
    setSaving(true)
    setSaveMessage('')
    const { error } = await supabase.auth.updateUser({ data: { full_name: fullName.trim() } })
    setSaving(false)
    setSaveMessage(error ? error.message : 'Profile updated.')
  }

  async function handlePasswordReset() {
    setResetSending(true)
    setResetMessage('')
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    setResetSending(false)
    setResetMessage(error ? error.message : `Password reset link sent to ${email}.`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <TopNavBar />

      <main className="flex-1 pt-24 pb-stack-xl px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto space-y-stack-xl">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-headline-lg text-headline-lg font-bold shrink-0">
                {initial}
              </div>
              <div>
                <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">{displayName}</h1>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">{email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <StatusBadge label={role === 'organizer' ? 'Organizer' : 'Attendee'} tone="primary" />
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Member since {memberSince}</span>
                </div>
              </div>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {stats.map((stat) => (
              <StatCardView key={stat.label} stat={stat} />
            ))}
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter">
            <div className="xl:col-span-2 space-y-stack-xl">
              <Panel title="My Tickets" action={<Link className="font-label-md text-label-md text-primary hover:underline" to="/events">Browse Events</Link>}>
                {myTickets.length === 0 ? (
                  <div className="p-stack-lg text-center font-body-md text-body-md text-on-surface-variant">
                    You haven't booked any events yet.
                  </div>
                ) : (
                  <div className="divide-y divide-outline-variant">
                    {myTickets.map(({ ticket, event }) => {
                      const tier = getTicketTier(ticket.tierId)
                      return (
                        <div
                          key={`${event.id}-${ticket.purchasedOn}`}
                          className="p-stack-md hover:bg-surface-container-low transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-4">
                            <img className="w-12 h-12 rounded-lg object-cover border border-outline-variant" src={event.image} alt={event.title} />
                            <div>
                              <p className="font-label-md text-label-md text-on-surface font-bold">{event.title}</p>
                              <p className="font-body-sm text-body-sm text-on-surface-variant">
                                {event.date} • {event.venue} • {tier?.name ?? 'Standard'}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <StatusBadge label={ticket.status === 'upcoming' ? 'Upcoming' : 'Attended'} tone={STATUS_TONE[ticket.status]} />
                            <Link to={`/events/${event.id}`} className={ADMIN_BUTTON_GHOST}>
                              View
                            </Link>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </Panel>
            </div>

            <div className="xl:col-span-1 space-y-stack-xl">
              <Panel title="Edit Profile" padded>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="full-name" className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                      Full name
                    </label>
                    <input
                      id="full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className={`${ADMIN_INPUT} w-full`}
                    />
                  </div>
                  <div>
                    <label htmlFor="profile-email" className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                      Email
                    </label>
                    <input id="profile-email" type="email" value={email} disabled className={`${ADMIN_INPUT} w-full opacity-60 cursor-not-allowed`} />
                  </div>
                  {saveMessage && <p className="font-body-sm text-body-sm text-on-surface-variant">{saveMessage}</p>}
                  <button type="button" onClick={handleSaveProfile} disabled={saving} className={`${ADMIN_BUTTON_PRIMARY} w-full text-center`}>
                    {saving ? 'Saving…' : 'Save Changes'}
                  </button>
                </div>
              </Panel>

              <Panel title="Security" padded>
                <div className="space-y-3">
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Send yourself a password reset link by email.
                  </p>
                  {resetMessage && <p className="font-body-sm text-body-sm text-on-surface-variant">{resetMessage}</p>}
                  <button type="button" onClick={handlePasswordReset} disabled={resetSending} className={`${ADMIN_BUTTON_GHOST} w-full text-center`}>
                    {resetSending ? 'Sending…' : 'Reset Password'}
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
