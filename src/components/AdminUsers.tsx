import { useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import {
  ADMIN_BUTTON_GHOST,
  ADMIN_INPUT,
  Avatar,
  EmptyState,
  PageHeader,
  Panel,
  StatCardView,
  StatusBadge,
  type StatCard,
  type Tone,
} from './AdminUI'

type UserRole = 'Attendee' | 'Organizer' | 'Admin'
type UserStatus = 'Active' | 'Pending' | 'Suspended'

type AdminUser = {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  joined: string
  events: number
  avatar?: string
}

const USERS: AdminUser[] = [
  {
    id: 'u-1',
    name: 'Ada Lovelace',
    email: 'ada@meetpoint.io',
    role: 'Organizer',
    status: 'Active',
    joined: 'Jan 14, 2026',
    events: 12,
    avatar: 'https://picsum.photos/seed/ada-lovelace/200/200',
  },
  { id: 'u-2', name: 'Grace Hopper', email: 'grace@navy.mil', role: 'Admin', status: 'Active', joined: 'Feb 2, 2026', events: 0 },
  {
    id: 'u-3',
    name: 'Tech Innovators LLC',
    email: 'hello@techinnovators.co',
    role: 'Organizer',
    status: 'Pending',
    joined: 'Aug 5, 2026',
    events: 0,
    avatar: 'https://picsum.photos/seed/tech-innovators/200/200',
  },
  { id: 'u-4', name: 'Summit Events Co.', email: 'team@summitevents.co', role: 'Organizer', status: 'Pending', joined: 'Aug 5, 2026', events: 0 },
  { id: 'u-5', name: 'Alan Turing', email: 'alan@bletchley.uk', role: 'Attendee', status: 'Active', joined: 'Mar 18, 2026', events: 7 },
  {
    id: 'u-6',
    name: 'Katherine Johnson',
    email: 'katherine@nasa.gov',
    role: 'Attendee',
    status: 'Active',
    joined: 'Apr 1, 2026',
    events: 21,
    avatar: 'https://picsum.photos/seed/katherine-johnson/200/200',
  },
  { id: 'u-7', name: 'Crypto Summit Group', email: 'admin@cryptosummit.biz', role: 'Organizer', status: 'Suspended', joined: 'Jun 9, 2026', events: 3 },
  { id: 'u-8', name: 'Margaret Hamilton', email: 'margaret@apollo.dev', role: 'Attendee', status: 'Active', joined: 'May 22, 2026', events: 4 },
  { id: 'u-9', name: 'Spam Bot 4471', email: 'noreply@spam-4471.xyz', role: 'Attendee', status: 'Suspended', joined: 'Jul 30, 2026', events: 0 },
]

const ROLE_FILTERS: (UserRole | 'All')[] = ['All', 'Attendee', 'Organizer', 'Admin']
const STATUS_FILTERS: (UserStatus | 'All')[] = ['All', 'Active', 'Pending', 'Suspended']

const STATUS_TONE: Record<UserStatus, Tone> = {
  Active: 'success',
  Pending: 'warning',
  Suspended: 'error',
}

const ROLE_TONE: Record<UserRole, Tone> = {
  Attendee: 'neutral',
  Organizer: 'primary',
  Admin: 'warning',
}

function AdminUsers() {
  const { admin: t } = useLanguage()
  const [search, setSearch] = useState('')
  const [role, setRole] = useState<UserRole | 'All'>('All')
  const [status, setStatus] = useState<UserStatus | 'All'>('All')
  const [overrides, setOverrides] = useState<Record<string, UserStatus>>({})

  const roleLabel = (value: UserRole) => {
    if (value === 'Attendee') return t.roles.attendee
    if (value === 'Organizer') return t.roles.organizer
    return t.roles.admin
  }

  const statusLabel = (value: UserStatus) => {
    if (value === 'Active') return t.userStatus.active
    if (value === 'Pending') return t.userStatus.pending
    return t.userStatus.suspended
  }

  function statusOf(user: AdminUser) {
    return overrides[user.id] ?? user.status
  }

  function toggleSuspended(user: AdminUser) {
    const next = statusOf(user) === 'Suspended' ? 'Active' : 'Suspended'
    setOverrides((current) => ({ ...current, [user.id]: next }))
  }

  const stats: StatCard[] = [
    { label: t.panel.totalUsers, value: '142,893', change: '12%', icon: 'group', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
    { label: t.users.organizers, value: '3,450', change: '8%', icon: 'storefront', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
    { label: t.users.pendingApproval, value: '28', icon: 'hourglass_top', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
    { label: t.users.suspended, value: '112', icon: 'block', iconBg: 'bg-error-container/40', iconColor: 'text-error' },
  ]

  const visibleUsers = useMemo(() => {
    const query = search.trim().toLowerCase()
    return USERS.filter((user) => {
      if (query && !`${user.name} ${user.email}`.toLowerCase().includes(query)) return false
      if (role !== 'All' && user.role !== role) return false
      if (status !== 'All' && (overrides[user.id] ?? user.status) !== status) return false
      return true
    })
  }, [search, role, status, overrides])

  const countLabel =
    visibleUsers.length === 1
      ? `${visibleUsers.length} ${t.common.userSingular}`
      : `${visibleUsers.length} ${t.common.userPlural}`

  return (
    <>
      <PageHeader title={t.users.title} subtitle={t.users.subtitle}>
        <button
          type="button"
          className="px-4 py-2 bg-white border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-2 shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]">download</span>
          {t.common.exportCsv}
        </button>
      </PageHeader>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      <Panel
        title={countLabel}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <input
              className={`${ADMIN_INPUT} w-48`}
              placeholder={t.users.searchPlaceholder}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select className={ADMIN_INPUT} value={role} onChange={(event) => setRole(event.target.value as UserRole | 'All')}>
              {ROLE_FILTERS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? t.common.allRoles : roleLabel(option)}
                </option>
              ))}
            </select>
            <select className={ADMIN_INPUT} value={status} onChange={(event) => setStatus(event.target.value as UserStatus | 'All')}>
              {STATUS_FILTERS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? t.common.allStatuses : statusLabel(option)}
                </option>
              ))}
            </select>
          </div>
        }
      >
        {visibleUsers.length === 0 ? (
          <EmptyState message={t.users.empty} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  <th className="px-stack-md py-3">{t.users.colUser}</th>
                  <th className="px-stack-md py-3">{t.users.colRole}</th>
                  <th className="px-stack-md py-3">{t.users.colStatus}</th>
                  <th className="px-stack-md py-3">{t.users.colJoined}</th>
                  <th className="px-stack-md py-3">{t.users.colEvents}</th>
                  <th className="px-stack-md py-3 text-right">{t.users.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {visibleUsers.map((user) => {
                  const currentStatus = statusOf(user)
                  return (
                    <tr key={user.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-stack-md py-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={user.name} src={user.avatar} />
                          <div>
                            <p className="font-label-md text-label-md text-on-surface font-bold">{user.name}</p>
                            <p className="font-body-sm text-body-sm text-on-surface-variant">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-stack-md py-3">
                        <StatusBadge label={roleLabel(user.role)} tone={ROLE_TONE[user.role]} />
                      </td>
                      <td className="px-stack-md py-3">
                        <StatusBadge label={statusLabel(currentStatus)} tone={STATUS_TONE[currentStatus]} />
                      </td>
                      <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">{user.joined}</td>
                      <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">{user.events}</td>
                      <td className="px-stack-md py-3">
                        <div className="flex justify-end gap-2">
                          <button type="button" className={ADMIN_BUTTON_GHOST}>
                            {t.common.view}
                          </button>
                          <button type="button" onClick={() => toggleSuspended(user)} className={ADMIN_BUTTON_GHOST}>
                            {currentStatus === 'Suspended' ? t.users.restore : t.users.suspend}
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  )
}

export default AdminUsers
