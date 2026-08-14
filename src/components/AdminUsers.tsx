import { useTranslation } from 'react-i18next'
import { useEffect, useMemo, useState } from 'react'
import {
  ADMIN_BUTTON_PRIMARY,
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
import { supabase } from '../lib/supabase'

type UserRole = 'Attendee' | 'Organizer' | 'Worker' | 'Admin'

type AdminUser = {
  id: string
  name: string
  email: string
  avatarUrl: string | null
  role: UserRole
  organizerId: string | null
  organizerApproved: boolean
  joined: string
}

const ROLE_FILTERS: (UserRole | 'All')[] = ['All', 'Attendee', 'Organizer', 'Worker', 'Admin']

const ROLE_TONE: Record<UserRole, Tone> = {
  Attendee: 'neutral',
  Organizer: 'primary',
  Worker: 'warning',
  Admin: 'error',
}

function AdminUsers() {
  const { t } = useTranslation()
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [search, setSearch] = useState('')
  const [role, setRole] = useState<UserRole | 'All'>('All')

  async function loadUsers() {
    setLoading(true)
    setLoadError('')

    const [{ data: profiles, error: profilesError }, { data: roles }, { data: organizers }] = await Promise.all([
      supabase.from('profiles').select('id, full_name, email, avatar_url, created_at').order('created_at', { ascending: false }),
      supabase.from('user_roles').select('user_id, role'),
      supabase.from('organizers').select('id, owner_id, approved'),
    ])

    if (profilesError) {
      setLoadError(profilesError.message)
      setLoading(false)
      return
    }

    const rolesByUser = new Map<string, string>()
    for (const row of roles ?? []) rolesByUser.set(row.user_id, row.role)

    const organizerByOwner = new Map<string, { id: string; approved: boolean }>()
    for (const org of organizers ?? []) {
      if (org.owner_id) organizerByOwner.set(org.owner_id, { id: org.id, approved: org.approved })
    }

    const merged: AdminUser[] = (profiles ?? []).map((profile) => {
      const roleRow = rolesByUser.get(profile.id)
      const organizer = organizerByOwner.get(profile.id)
      const role: UserRole =
        roleRow === 'admin' ? 'Admin' : roleRow === 'worker' ? 'Worker' : organizer ? 'Organizer' : 'Attendee'

      return {
        id: profile.id,
        name: profile.full_name?.trim() || t('admin.users.unnamed'),
        email: profile.email ?? '—',
        avatarUrl: profile.avatar_url,
        role,
        organizerId: organizer?.id ?? null,
        organizerApproved: organizer?.approved ?? false,
        joined: new Date(profile.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      }
    })

    setUsers(merged)
    setLoading(false)
  }

  useEffect(() => {
    loadUsers()
  }, [])

  async function approveOrganizer(organizerId: string) {
    setActionError('')
    const { error } = await supabase.from('organizers').update({ approved: true }).eq('id', organizerId)
    if (error) {
      setActionError(error.message)
      return
    }
    loadUsers()
  }

  const stats: StatCard[] = useMemo(() => {
    const organizers = users.filter((u) => u.role === 'Organizer')
    const pending = organizers.filter((u) => !u.organizerApproved).length
    const staff = users.filter((u) => u.role === 'Worker' || u.role === 'Admin').length
    return [
      { label: t('admin.users.totalUsers'), value: `${users.length}`, icon: 'group', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
      { label: t('admin.users.organizers'), value: `${organizers.length}`, icon: 'storefront', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
      { label: 'Pending Approval', value: `${pending}`, icon: 'hourglass_top', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
      { label: t('admin.users.staffAccounts'), value: `${staff}`, icon: 'badge', iconBg: 'bg-surface-variant', iconColor: 'text-on-surface-variant' },
    ]
  }, [users])

  const visibleUsers = useMemo(() => {
    const query = search.trim().toLowerCase()
    return users.filter((user) => {
      if (query && !`${user.name} ${user.email}`.toLowerCase().includes(query)) return false
      if (role !== 'All' && user.role !== role) return false
      return true
    })
  }, [users, search, role])

  return (
    <>
      <PageHeader title={t('admin.users.title')} subtitle={t('admin.users.subtitle')} />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      {loadError && (
        <p className="font-body-sm text-body-sm text-error">
          Couldn't load users: {loadError}
        </p>
      )}
      {actionError && <p className="font-body-sm text-body-sm text-error">{actionError}</p>}

      <Panel
        title={loading ? 'Loading…' : `${visibleUsers.length} ${visibleUsers.length === 1 ? 'user' : 'users'}`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <input
              className={`${ADMIN_INPUT} w-48`}
              placeholder={t('admin.users.searchPlaceholder')}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select className={ADMIN_INPUT} value={role} onChange={(event) => setRole(event.target.value as UserRole | 'All')}>
              {ROLE_FILTERS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? t('admin.users.allRoles') : option}
                </option>
              ))}
            </select>
          </div>
        }
      >
        {!loading && visibleUsers.length === 0 ? (
          <EmptyState message="No users match those filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  <th className="px-stack-md py-3">{t('admin.users.user')}</th>
                  <th className="px-stack-md py-3">{t('admin.users.role')}</th>
                  <th className="px-stack-md py-3">{t('admin.users.joined')}</th>
                  <th className="px-stack-md py-3 text-right">{t('admin.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {visibleUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="px-stack-md py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={user.name} src={user.avatarUrl ?? undefined} />
                        <div>
                          <p className="font-label-md text-label-md text-on-surface font-bold">{user.name}</p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-stack-md py-3">
                      <div className="flex items-center gap-2">
                        <StatusBadge label={user.role} tone={ROLE_TONE[user.role]} />
                        {user.role === 'Organizer' && !user.organizerApproved && (
                          <StatusBadge label={t('admin.users.pendingApproval')} tone="warning" />
                        )}
                      </div>
                    </td>
                    <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">{user.joined}</td>
                    <td className="px-stack-md py-3">
                      <div className="flex justify-end gap-2">
                        {user.role === 'Organizer' && !user.organizerApproved && user.organizerId && (
                          <button type="button" onClick={() => approveOrganizer(user.organizerId!)} className={ADMIN_BUTTON_PRIMARY}>
                            {t('admin.approve')}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  )
}

export default AdminUsers
