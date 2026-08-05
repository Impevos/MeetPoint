type StatCard = {
  label: string
  value: string
  change: string
  icon: string
  iconBg: string
  iconColor: string
}

const STATS: StatCard[] = [
  {
    label: 'Total Users',
    value: '142,893',
    change: '12%',
    icon: 'group',
    iconBg: 'bg-primary-container/10',
    iconColor: 'text-primary',
  },
  {
    label: 'Total Organizers',
    value: '3,450',
    change: '8%',
    icon: 'storefront',
    iconBg: 'bg-tertiary-container/10',
    iconColor: 'text-tertiary',
  },
  {
    label: 'Active Events',
    value: '12,045',
    change: '24%',
    icon: 'event_available',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    label: 'Total Revenue',
    value: '$2.4M',
    change: '18%',
    icon: 'payments',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-700',
  },
]

const NAV_ITEMS = [
  { label: 'Dashboard', icon: 'dashboard', active: true },
  { label: 'Users', icon: 'group', active: false },
  { label: 'Events', icon: 'event', active: false },
  { label: 'Finance', icon: 'payments', active: false },
  { label: 'Reports', icon: 'report', active: false },
  { label: 'Settings', icon: 'settings', active: false },
]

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

const SYSTEM_HEALTH = [
  { label: 'API Latency', value: '45ms (Optimal)', valueColor: 'text-emerald-600', width: '20%', barColor: 'bg-emerald-500' },
  { label: 'Database Load', value: '62%', valueColor: 'text-on-surface-variant', width: '62%', barColor: 'bg-primary' },
  { label: 'Storage Capacity', value: '85% (Warning)', valueColor: 'text-tertiary', width: '85%', barColor: 'bg-tertiary' },
]

function SideNav({ onLogout }: { onLogout: () => void }) {
  return (
    <aside className="hidden lg:flex flex-col h-screen sticky top-0 p-stack-md bg-surface-container-low w-64 border-r border-outline-variant shrink-0">
      <div className="flex items-center gap-3 mb-stack-xl px-2">
        <div className="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center font-display font-bold text-headline-md">
          M
        </div>
        <div>
          <h1 className="font-display font-bold text-primary text-headline-md leading-tight">MeetPoint</h1>
          <p className="font-label-sm text-label-sm text-on-surface-variant">Admin Workspace</p>
        </div>
      </div>
      <nav className="flex-1 flex flex-col gap-2">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href="#"
            className={
              item.active
                ? 'flex items-center gap-3 px-3 py-2 bg-primary-container text-on-primary-container rounded-lg font-bold font-label-md text-label-md transition-all'
                : 'flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-variant rounded-lg font-label-md text-label-md transition-all'
            }
          >
            <span
              className="material-symbols-outlined"
              style={item.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {item.icon}
            </span>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="mt-auto border-t border-outline-variant pt-4 flex flex-col gap-2">
        <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-variant rounded-lg font-label-md text-label-md transition-all" href="#">
          <span className="material-symbols-outlined">help</span>
          Help Center
        </a>
        <button
          type="button"
          onClick={onLogout}
          className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-variant rounded-lg font-label-md text-label-md transition-all text-left"
        >
          <span className="material-symbols-outlined">logout</span>
          Log Out
        </button>
      </div>
    </aside>
  )
}

function MobileTopNav() {
  return (
    <nav className="lg:hidden fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile h-16 bg-surface-lowest border-b border-outline-variant shadow-sm">
      <span className="font-display font-bold text-headline-md text-primary">MeetPoint</span>
      <button type="button" aria-label="Menu" className="text-on-surface-variant hover:text-primary transition-colors">
        <span className="material-symbols-outlined">menu</span>
      </button>
    </nav>
  )
}

function StatCardView({ stat }: { stat: StatCard }) {
  return (
    <div className="bg-white p-stack-lg rounded-2xl border border-outline-variant shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 ${stat.iconBg} rounded-lg ${stat.iconColor}`}>
          <span className="material-symbols-outlined">{stat.icon}</span>
        </div>
        <span className="text-emerald-600 font-label-sm text-label-sm flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full">
          <span className="material-symbols-outlined text-[14px]">arrow_upward</span> {stat.change}
        </span>
      </div>
      <div>
        <p className="font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">{stat.label}</p>
        <p className="font-display text-headline-lg font-bold text-on-surface">{stat.value}</p>
      </div>
    </div>
  )
}

function AdminPanel({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col lg:flex-row">
      <MobileTopNav />
      <SideNav onLogout={onLogout} />

      <main className="flex-1 overflow-y-auto mt-16 lg:mt-0 p-margin-mobile md:p-margin-desktop bg-surface">
        <div className="max-w-container-max mx-auto space-y-stack-xl">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Platform Overview</h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">Real-time metrics and administrative tasks.</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="px-4 py-2 bg-white border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[20px]">download</span>
                Export Data
              </button>
            </div>
          </header>

          {/* Stats Bento Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {STATS.map((stat) => (
              <StatCardView key={stat.label} stat={stat} />
            ))}
          </section>

          {/* Complex Layout Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter">
            {/* Pending Applications & Reports */}
            <div className="xl:col-span-2 space-y-stack-xl">
              <section className="bg-white border border-outline-variant rounded-2xl shadow-sm overflow-hidden">
                <div className="p-stack-lg border-b border-outline-variant flex justify-between items-center">
                  <h2 className="font-headline-md text-headline-md text-on-surface">Pending Applications</h2>
                  <a className="font-label-md text-label-md text-primary hover:underline" href="#">
                    View All
                  </a>
                </div>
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
                          Deny
                        </button>
                        <button type="button" className="px-3 py-1.5 bg-primary text-on-primary rounded-lg font-label-sm text-label-sm hover:bg-surface-tint transition-colors">
                          Review
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-white border border-outline-variant rounded-2xl shadow-sm overflow-hidden">
                <div className="p-stack-lg border-b border-outline-variant flex justify-between items-center">
                  <h2 className="font-headline-md text-headline-md text-on-surface">Recent Reports</h2>
                </div>
                <div className="p-stack-md">
                  <div className="bg-error-container/20 border border-error-container rounded-xl p-4 flex gap-4">
                    <div className="mt-1">
                      <span className="material-symbols-outlined text-error">warning</span>
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface font-bold">Suspicious Event Activity</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                        "Global Crypto Summit 2024" has received 15 spam reports in the last hour. Requires immediate review.
                      </p>
                      <button type="button" className="mt-3 font-label-sm text-label-sm text-error hover:underline">
                        Take Action
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* System Health */}
            <div className="xl:col-span-1 space-y-stack-xl">
              <section className="bg-white border border-outline-variant rounded-2xl shadow-sm p-stack-lg">
                <h2 className="font-headline-md text-headline-md text-on-surface mb-6">System Health</h2>
                <div className="space-y-6">
                  {SYSTEM_HEALTH.map((metric) => (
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
        </div>
      </main>
    </div>
  )
}

export default AdminPanel
