import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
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
  reason: string
  detail: string
  reporters: number
  severity: Severity
  reported: string
}

const REPORTS: Report[] = [
  {
    id: 'r-1',
    subject: 'Global Crypto Summit 2024',
    kind: 'Event',
    reason: 'Spam / scam',
    detail: 'Received 15 spam reports in the last hour. Ticket links redirect to an external payment page.',
    reporters: 15,
    severity: 'Critical',
    reported: '1 hour ago',
  },
  {
    id: 'r-2',
    subject: 'Spam Bot 4471',
    kind: 'User',
    reason: 'Automated account',
    detail: 'Account joined 40 events in under a minute and posted identical comments on each.',
    reporters: 6,
    severity: 'High',
    reported: '4 hours ago',
  },
  {
    id: 'r-3',
    subject: 'Crypto Summit Group',
    kind: 'Organizer',
    reason: 'Misleading listing',
    detail: 'Event description promises a venue that has no record of the booking.',
    reporters: 4,
    severity: 'High',
    reported: 'Yesterday',
  },
  {
    id: 'r-4',
    subject: 'Indie Night Live',
    kind: 'Event',
    reason: 'Incorrect details',
    detail: 'Attendees report the start time on the listing does not match the venue schedule.',
    reporters: 2,
    severity: 'Normal',
    reported: '2 days ago',
  },
  {
    id: 'r-5',
    subject: 'Urban Sketching Walk',
    kind: 'Event',
    reason: 'Duplicate listing',
    detail: 'The same walk appears twice with different capacities.',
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
  const { admin: t } = useLanguage()
  const [states, setStates] = useState<Record<string, ReportState>>({})
  const [filter, setFilter] = useState<ReportState>('Open')

  const kindLabel = (kind: Report['kind']) => {
    if (kind === 'Event') return t.reportKind.event
    if (kind === 'User') return t.reportKind.user
    return t.reportKind.organizer
  }

  const severityLabel = (severity: Severity) => {
    if (severity === 'Critical') return t.reportSeverity.critical
    if (severity === 'High') return t.reportSeverity.high
    return t.reportSeverity.normal
  }

  const stateLabel = (state: ReportState) => {
    if (state === 'Open') return t.reportState.open
    if (state === 'Resolved') return t.reportState.resolved
    return t.reportState.dismissed
  }

  const emptyMessage = (state: ReportState) => {
    if (state === 'Open') return t.reports.emptyOpen
    if (state === 'Resolved') return t.reports.emptyResolved
    return t.reports.emptyDismissed
  }

  function stateOf(report: Report) {
    return states[report.id] ?? 'Open'
  }

  function setState(reportId: string, next: ReportState) {
    setStates((current) => ({ ...current, [reportId]: next }))
  }

  const visibleReports = REPORTS.filter((report) => stateOf(report) === filter)

  const stats: StatCard[] = [
    { label: t.reports.openReports, value: '34', icon: 'report', iconBg: 'bg-error-container/40', iconColor: 'text-error' },
    { label: t.reports.critical, value: '3', icon: 'priority_high', iconBg: 'bg-error-container/40', iconColor: 'text-error' },
    { label: t.reports.resolved7d, value: '128', change: '9%', icon: 'task_alt', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-700' },
    { label: t.reports.avgResponse, value: '2.4h', icon: 'timer', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
  ]

  return (
    <>
      <PageHeader title={t.reports.title} subtitle={t.reports.subtitle} />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      <Panel
        title={t.reports.moderationQueue}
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
                {stateLabel(option)}
              </button>
            ))}
          </div>
        }
      >
        {visibleReports.length === 0 ? (
          <EmptyState message={emptyMessage(filter)} />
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
                          <StatusBadge label={kindLabel(report.kind)} tone="primary" />
                          <StatusBadge label={severityLabel(report.severity)} tone={SEVERITY_TONE[report.severity]} />
                          {state !== 'Open' && <StatusBadge label={stateLabel(state)} tone={STATE_TONE[state]} />}
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">{report.detail}</p>
                        <p className="font-body-sm text-body-sm text-outline mt-2">
                          {report.reason} • {report.reporters}{' '}
                          {report.reporters === 1 ? t.reports.reportSingular : t.reports.reportPlural} •{' '}
                          {report.reported}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      {state === 'Open' ? (
                        <>
                          <button type="button" onClick={() => setState(report.id, 'Dismissed')} className={ADMIN_BUTTON_GHOST}>
                            {t.reports.dismiss}
                          </button>
                          <button type="button" onClick={() => setState(report.id, 'Resolved')} className={ADMIN_BUTTON_PRIMARY}>
                            {t.reports.resolve}
                          </button>
                        </>
                      ) : (
                        <button type="button" onClick={() => setState(report.id, 'Open')} className={ADMIN_BUTTON_GHOST}>
                          {t.reports.reopen}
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
