import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import {
  ADMIN_BUTTON_GHOST,
  ADMIN_BUTTON_PRIMARY,
  EmptyState,
  PageHeader,
  Panel,
  StatCardView,
  StatusBadge,
  type StatCard,
  type Tone,
} from './AdminUI'

type Severity = 'Critical' | 'High' | 'Normal'
type ReportState = 'Open' | 'Resolved' | 'Dismissed'

type Report = {
  id: string
  subject: string
  kind: 'Event' | 'User' | 'Organizer'
  reasonKey: string
  detailKey: string
  reporters: number
  severity: Severity
  reported: string
}

const STAT_DEFS: (Omit<StatCard, 'label'> & { labelKey: string })[] = [
  { labelKey: 'admin.reports.openReports', value: '34', icon: 'report', iconBg: 'bg-error-container/40', iconColor: 'text-error' },
  { labelKey: 'admin.reports.critical', value: '3', icon: 'priority_high', iconBg: 'bg-error-container/40', iconColor: 'text-error' },
  { labelKey: 'admin.reports.resolved7d', value: '128', change: '9%', icon: 'task_alt', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-700' },
  { labelKey: 'admin.reports.avgResponse', value: '2.4h', icon: 'timer', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
]

const REPORTS: Report[] = [
  {
    id: 'r-1',
    subject: 'Global Crypto Summit 2024',
    kind: 'Event',
    reasonKey: 'admin.reports.spamScam',
    detailKey: 'admin.reports.spamScamDesc',
    reporters: 15,
    severity: 'Critical',
    reported: '1 hour ago',
  },
  {
    id: 'r-2',
    subject: 'Spam Bot 4471',
    kind: 'User',
    reasonKey: 'admin.reports.automatedAccount',
    detailKey: 'admin.reports.automatedAccountDesc',
    reporters: 6,
    severity: 'High',
    reported: '4 hours ago',
  },
  {
    id: 'r-3',
    subject: 'Crypto Summit Group',
    kind: 'Organizer',
    reasonKey: 'admin.reports.misleadingListing',
    detailKey: 'admin.reports.misleadingListingDesc',
    reporters: 4,
    severity: 'High',
    reported: 'admin.reports.yesterday',
  },
  {
    id: 'r-4',
    subject: 'Indie Night Live',
    kind: 'Event',
    reasonKey: 'admin.reports.incorrectDetails',
    detailKey: 'admin.reports.incorrectDetailsDesc',
    reporters: 2,
    severity: 'Normal',
    reported: '2 days ago',
  },
  {
    id: 'r-5',
    subject: 'Urban Sketching Walk',
    kind: 'Event',
    reasonKey: 'admin.reports.duplicateListing',
    detailKey: 'admin.reports.duplicateListingDesc',
    reporters: 1,
    severity: 'Normal',
    reported: '3 days ago',
  },
]

const SEVERITY_TONE: Record<Severity, Tone> = {
  Critical: 'error',
  High: 'warning',
  Normal: 'neutral',
}

const STATE_TONE: Record<ReportState, Tone> = {
  Open: 'error',
  Resolved: 'success',
  Dismissed: 'neutral',
}

const STATE_FILTERS: ReportState[] = ['Open', 'Resolved', 'Dismissed']

function AdminReports() {
  const { t } = useTranslation()
  const [states, setStates] = useState<Record<string, ReportState>>({})
  const [filter, setFilter] = useState<ReportState>('Open')

  function stateOf(report: Report) {
    return states[report.id] ?? 'Open'
  }

  function setState(reportId: string, next: ReportState) {
    setStates((current) => ({ ...current, [reportId]: next }))
  }

  const visibleReports = REPORTS.filter((report) => stateOf(report) === filter)

  return (
    <>
      <PageHeader title={t('admin.reports.title')} subtitle={t('admin.reports.subtitle')} />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {STAT_DEFS.map((stat) => (
          <StatCardView key={stat.labelKey} stat={{ ...stat, label: t(stat.labelKey) }} />
        ))}
      </section>

      <Panel
        title={t('admin.reports.queue')}
        action={
          <div className="flex items-center gap-1 bg-surface-container-low border border-outline-variant rounded-lg p-1">
            {STATE_FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={
                  filter === option
                    ? 'px-3 py-1.5 rounded-md bg-primary text-on-primary font-label-sm text-label-sm transition-colors'
                    : 'px-3 py-1.5 rounded-md text-on-surface-variant hover:bg-surface-variant font-label-sm text-label-sm transition-colors'
                }
              >
                {option}
              </button>
            ))}
          </div>
        }
      >
        {visibleReports.length === 0 ? (
          <EmptyState message={`Nothing in the ${filter.toLowerCase()} queue.`} />
        ) : (
          <div className="divide-y divide-outline-variant">
            {visibleReports.map((report) => {
              const state = stateOf(report)
              return (
                <article key={report.id} className="p-stack-lg hover:bg-surface-container-low transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex gap-4">
                      <span
                        className={`material-symbols-outlined mt-0.5 ${
                          report.severity === 'Critical' ? 'text-error' : 'text-tertiary'
                        }`}
                      >
                        {report.severity === 'Critical' ? 'warning' : 'flag'}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <p className="font-label-md text-label-md text-on-surface font-bold">{report.subject}</p>
                          <StatusBadge label={report.kind} tone="primary" />
                          <StatusBadge label={report.severity} tone={SEVERITY_TONE[report.severity]} />
                          {state !== 'Open' && <StatusBadge label={state} tone={STATE_TONE[state]} />}
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">{t(report.detailKey)}</p>
                        <p className="font-body-sm text-body-sm text-outline mt-2">
                          {t(report.reasonKey)} • {report.reporters} {report.reporters === 1 ? 'report' : 'reports'} •{' '}
                          {report.reported}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      {state === 'Open' ? (
                        <>
                          <button type="button" onClick={() => setState(report.id, 'Dismissed')} className={ADMIN_BUTTON_GHOST}>
                            {t('admin.reports.dismiss')}
                          </button>
                          <button type="button" onClick={() => setState(report.id, 'Resolved')} className={ADMIN_BUTTON_PRIMARY}>
                            {t('admin.reports.resolve')}
                          </button>
                        </>
                      ) : (
                        <button type="button" onClick={() => setState(report.id, 'Open')} className={ADMIN_BUTTON_GHOST}>
                          {t('admin.reports.reopen')}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </Panel>
    </>
  )
}

export default AdminReports
