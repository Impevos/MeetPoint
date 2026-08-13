import { useLanguage } from '../i18n/LanguageContext'
import { PageHeader, Panel, StatCardView, type StatCard } from './AdminUI'

type PendingApplication = {
  name: string
  meta: string
  avatar?: string
  initials?: string
}

const PENDING_APPLICATIONS: PendingApplication[] = [
  {
    name: 'Tech Innovators LLC',
    meta: 'Applied: 2 hours ago • Tech Conferences',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCM4BnnVmtjNHT6_PG9UMJSiQUnuD6S0kcfJP3v5zr9w2S4xLANVO2pgi9JctwSgdMgLiPdfDZyY2BTfdMdxEorlfURp5xzz6FZ4agU6Noz-gT8-Z6dY9Kc3E5NHWVfyNu9XBRunEWoJMTNEN-sIwBsekMVNiKB5VYc8pa9sb0wILZNmvgA2R0YZBKPM02wlT2b-6jurwUd1r3TuJaeq0EoqukDWPNhneo8b0e7MJ7csBwttAJ9vxbY',
  },
  {
    name: 'Summit Events Co.',
    meta: 'Applied: 5 hours ago • Corporate Retreats',
    initials: 'SE',
  },
]

function AdminPanel() {
  const { admin: t } = useLanguage()

  const stats: StatCard[] = [
    {
      label: t.panel.totalUsers,
      value: '142,893',
      change: '12%',
      icon: 'group',
      iconBg: 'bg-primary-container/10',
      iconColor: 'text-primary',
    },
    {
      label: t.panel.totalOrganizers,
      value: '3,450',
      change: '8%',
      icon: 'storefront',
      iconBg: 'bg-tertiary-container/10',
      iconColor: 'text-tertiary',
    },
    {
      label: t.panel.activeEvents,
      value: '12,045',
      change: '24%',
      icon: 'event_available',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
    },
    {
      label: t.panel.totalRevenue,
      value: '$2.4M',
      change: '18%',
      icon: 'payments',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-700',
    },
  ]

  const systemHealth = [
    { label: t.panel.apiLatency, value: t.panel.apiLatencyValue, valueColor: 'text-emerald-600', width: '20%', barColor: 'bg-emerald-500' },
    { label: t.panel.databaseLoad, value: '62%', valueColor: 'text-on-surface-variant', width: '62%', barColor: 'bg-primary' },
    { label: t.panel.storageCapacity, value: t.panel.storageWarning, valueColor: 'text-tertiary', width: '85%', barColor: 'bg-tertiary' },
  ]

  return (
    <>
      <PageHeader title={t.panel.title} subtitle={t.panel.subtitle}>
        <button
          type="button"
          className="px-4 py-2 bg-white border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-2 shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]">download</span>
          {t.common.exportData}
        </button>
      </PageHeader>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter">
        <div className="xl:col-span-2 space-y-stack-xl">
          <Panel
            title={t.panel.pendingApplications}
            action={
              <a className="font-label-md text-label-md text-primary hover:underline" href="#">
                {t.common.viewAll}
              </a>
            }
          >
            <div className="divide-y divide-outline-variant">
              {PENDING_APPLICATIONS.map((app) => (
                <div
                  key={app.name}
                  className="p-stack-md hover:bg-surface-container-low transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    {app.avatar ? (
                      <img className="w-12 h-12 rounded-full object-cover border border-outline-variant" src={app.avatar} alt={app.name} />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center text-primary font-bold">
                        {app.initials}
                      </div>
                    )}
                    <div>
                      <p className="font-label-md text-label-md text-on-surface font-bold">{app.name}</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{app.meta}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" className="px-3 py-1.5 border border-outline-variant rounded-lg font-label-sm text-label-sm text-on-surface hover:bg-surface-variant transition-colors">
                      {t.panel.deny}
                    </button>
                    <button type="button" className="px-3 py-1.5 bg-primary text-on-primary rounded-lg font-label-sm text-label-sm hover:bg-surface-tint transition-colors">
                      {t.panel.review}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title={t.panel.recentReports}>
            <div className="p-stack-md">
              <div className="bg-error-container/20 border border-error-container rounded-xl p-4 flex gap-4">
                <div className="mt-1">
                  <span className="material-symbols-outlined text-error">warning</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface font-bold">{t.panel.suspiciousActivity}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {t.panel.suspiciousDetail}
                  </p>
                  <button type="button" className="mt-3 font-label-sm text-label-sm text-error hover:underline">
                    {t.panel.takeAction}
                  </button>
                </div>
              </div>
            </div>
          </Panel>
        </div>

        <div className="xl:col-span-1 space-y-stack-xl">
          <section className="bg-white border border-outline-variant rounded-2xl shadow-sm p-stack-lg">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-6">{t.panel.systemHealth}</h2>
            <div className="space-y-6">
              {systemHealth.map((metric) => (
                <div key={metric.label}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-label-md text-label-md text-on-surface">{metric.label}</span>
                    <span className={`font-label-sm text-label-sm ${metric.valueColor}`}>{metric.value}</span>
                  </div>
                  <div className="w-full bg-surface-variant rounded-full h-2">
                    <div className={`${metric.barColor} h-2 rounded-full`} style={{ width: metric.width }} />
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

export default AdminPanel
