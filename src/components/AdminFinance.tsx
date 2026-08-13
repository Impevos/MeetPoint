import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import {
  ADMIN_BUTTON_GHOST,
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

type PayoutStatus = 'Paid' | 'Processing' | 'Pending' | 'On hold'

type Payout = {
  id: string
  organizer: string
  event: string
  amount: number
  fee: number
  status: PayoutStatus
  date: string
  avatar?: string
}

const PAYOUTS: Payout[] = [
  {
    id: 'p-1',
    organizer: 'DesignTech Collective',
    event: 'Global Dev Summit 2024',
    amount: 47760,
    fee: 2388,
    status: 'Processing',
    date: 'Aug 6, 2026',
    avatar: 'https://picsum.photos/seed/designtech-collective/200/200',
  },
  {
    id: 'p-2',
    organizer: 'Applied AI Group',
    event: 'AI Product Conference',
    amount: 27575,
    fee: 1378,
    status: 'Pending',
    date: 'Aug 9, 2026',
    avatar: 'https://picsum.photos/seed/applied-ai-group/200/200',
  },
  {
    id: 'p-3',
    organizer: 'Nightshift Presents',
    event: 'Indie Night Live',
    amount: 3220,
    fee: 161,
    status: 'Paid',
    date: 'Aug 6, 2026',
  },
  {
    id: 'p-4',
    organizer: 'Coastline Race Series',
    event: 'Sunrise Half Marathon',
    amount: 18600,
    fee: 930,
    status: 'Pending',
    date: 'Aug 24, 2026',
  },
  {
    id: 'p-5',
    organizer: 'Crypto Summit Group',
    event: 'Global Crypto Summit 2024',
    amount: 9400,
    fee: 470,
    status: 'On hold',
    date: '—',
  },
  {
    id: 'p-6',
    organizer: 'Northwest Growth Lab',
    event: 'Growth Marketing Summit',
    amount: 19422,
    fee: 971,
    status: 'Paid',
    date: 'Jul 30, 2026',
  },
]

const STATUS_TONE: Record<PayoutStatus, Tone> = {
  Paid: 'success',
  Processing: 'primary',
  Pending: 'warning',
  'On hold': 'error',
}

const STATUS_FILTERS: (PayoutStatus | 'All')[] = ['All', 'Paid', 'Processing', 'Pending', 'On hold']

const REVENUE_BY_CATEGORY = [
  { label: 'Tech', amount: '$1.02M', width: '84%' },
  { label: 'Business', amount: '$612K', width: '56%' },
  { label: 'Music', amount: '$388K', width: '38%' },
  { label: 'Workshop', amount: '$214K', width: '22%' },
  { label: 'Sports', amount: '$118K', width: '14%' },
  { label: 'Art', amount: '$46K', width: '8%' },
]

function formatMoney(amount: number) {
  return `$${amount.toLocaleString('en-US')}`
}

function AdminFinance() {
  const { admin: t } = useLanguage()
  const [status, setStatus] = useState<PayoutStatus | 'All'>('All')

  const payoutStatusLabel = (value: PayoutStatus) => {
    if (value === 'Paid') return t.payoutStatus.paid
    if (value === 'Processing') return t.payoutStatus.processing
    if (value === 'Pending') return t.payoutStatus.pending
    return t.payoutStatus.onHold
  }

  const stats: StatCard[] = [
    { label: t.finance.totalRevenue, value: '$2.4M', change: '18%', icon: 'payments', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-700' },
    { label: t.finance.serviceFees, value: '$144K', change: '16%', icon: 'percent', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
    { label: t.finance.pendingPayouts, value: '$38.2K', icon: 'schedule', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
    { label: t.finance.refunded, value: '$6.1K', icon: 'undo', iconBg: 'bg-error-container/40', iconColor: 'text-error' },
  ]

  const visiblePayouts = PAYOUTS.filter((payout) => status === 'All' || payout.status === status)

  return (
    <>
      <PageHeader title={t.finance.title} subtitle={t.finance.subtitle}>
        <button type="button" className={ADMIN_BUTTON_PRIMARY}>
          {t.finance.releasePending}
        </button>
      </PageHeader>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter items-start">
        <div className="xl:col-span-2">
          <Panel
            title={t.finance.payouts}
            action={
              <select
                className={ADMIN_INPUT}
                value={status}
                onChange={(event) => setStatus(event.target.value as PayoutStatus | 'All')}
              >
                {STATUS_FILTERS.map((option) => (
                  <option key={option} value={option}>
                    {option === 'All' ? t.common.allStatuses : payoutStatusLabel(option)}
                  </option>
                ))}
              </select>
            }
          >
            {visiblePayouts.length === 0 ? (
              <EmptyState message={t.finance.empty} />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left">
                  <thead className="bg-surface-container-low border-b border-outline-variant">
                    <tr className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                      <th className="px-stack-md py-3">{t.finance.colOrganizer}</th>
                      <th className="px-stack-md py-3">{t.finance.colAmount}</th>
                      <th className="px-stack-md py-3">{t.finance.colFee}</th>
                      <th className="px-stack-md py-3">{t.finance.colStatus}</th>
                      <th className="px-stack-md py-3">{t.finance.colDate}</th>
                      <th className="px-stack-md py-3 text-right">{t.finance.colActions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {visiblePayouts.map((payout) => (
                      <tr key={payout.id} className="hover:bg-surface-container-low transition-colors">
                        <td className="px-stack-md py-3">
                          <div className="flex items-center gap-3">
                            <Avatar name={payout.organizer} src={payout.avatar} />
                            <div>
                              <p className="font-label-md text-label-md text-on-surface font-bold">{payout.organizer}</p>
                              <p className="font-body-sm text-body-sm text-on-surface-variant">{payout.event}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-stack-md py-3 font-label-md text-label-md text-on-surface">
                          {formatMoney(payout.amount)}
                        </td>
                        <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">
                          {formatMoney(payout.fee)}
                        </td>
                        <td className="px-stack-md py-3">
                          <StatusBadge label={payoutStatusLabel(payout.status)} tone={STATUS_TONE[payout.status]} />
                        </td>
                        <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">{payout.date}</td>
                        <td className="px-stack-md py-3 text-right">
                          <button type="button" className={ADMIN_BUTTON_GHOST}>
                            {t.common.details}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>
        </div>

        <div className="xl:col-span-1">
          <section className="bg-white border border-outline-variant rounded-2xl shadow-sm p-stack-lg">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-6">{t.finance.revenueByCategory}</h2>
            <div className="space-y-6">
              {REVENUE_BY_CATEGORY.map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-label-md text-label-md text-on-surface">{row.label}</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">{row.amount}</span>
                  </div>
                  <div className="w-full bg-surface-variant rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: row.width }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

export default AdminFinance
