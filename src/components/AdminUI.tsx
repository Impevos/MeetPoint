/** Admin ekranlarının ortak parçaları — hepsi AdminPanel'in görsel diliyle aynı. */

export type Tone = 'success' | 'warning' | 'error' | 'primary' | 'neutral'

const TONE_CLASS: Record<Tone, string> = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-tertiary-container/10 text-tertiary border-tertiary/30',
  error: 'bg-error-container/30 text-on-error-container border-error-container',
  primary: 'bg-primary-container/10 text-primary border-primary/20',
  neutral: 'bg-surface-variant text-on-surface-variant border-outline-variant',
}

export const ADMIN_INPUT =
  'h-10 px-3 rounded-lg bg-white border border-outline-variant font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors'

export const ADMIN_BUTTON_GHOST =
  'px-3 py-1.5 border border-outline-variant rounded-lg font-label-sm text-label-sm text-on-surface hover:bg-surface-variant transition-colors'

export const ADMIN_BUTTON_PRIMARY =
  'px-3 py-1.5 bg-primary text-on-primary rounded-lg font-label-sm text-label-sm hover:bg-surface-tint transition-colors'

export type StatCard = {
  label: string
  value: string
  change?: string
  icon: string
  iconBg: string
  iconColor: string
}

export function StatCardView({ stat }: { stat: StatCard }) {
  return (
    <div className="bg-white p-stack-lg rounded-2xl border border-outline-variant shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 ${stat.iconBg} rounded-lg ${stat.iconColor}`}>
          <span className="material-symbols-outlined">{stat.icon}</span>
        </div>
        {stat.change && (
          <span className="text-emerald-600 font-label-sm text-label-sm flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full">
            <span className="material-symbols-outlined text-[14px]">arrow_upward</span> {stat.change}
          </span>
        )}
      </div>
      <div>
        <p className="font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">{stat.label}</p>
        <p className="font-display text-headline-lg font-bold text-on-surface">{stat.value}</p>
      </div>
    </div>
  )
}

export function StatusBadge({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  return (
    <span className={`inline-block px-2.5 py-1 rounded-full border font-label-sm text-label-sm whitespace-nowrap ${TONE_CLASS[tone]}`}>
      {label}
    </span>
  )
}

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children?: React.ReactNode
}) {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">{title}</h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-1">{subtitle}</p>
      </div>
      {children && <div className="flex items-center gap-3">{children}</div>}
    </header>
  )
}

export function Panel({
  title,
  action,
  padded = false,
  children,
}: {
  title?: string
  action?: React.ReactNode
  padded?: boolean
  children: React.ReactNode
}) {
  return (
    <section className="bg-white border border-outline-variant rounded-2xl shadow-sm overflow-hidden">
      {title && (
        <div className="p-stack-lg border-b border-outline-variant flex justify-between items-center gap-4">
          <h2 className="font-headline-md text-headline-md text-on-surface">{title}</h2>
          {action}
        </div>
      )}
      <div className={padded ? 'p-stack-lg' : ''}>{children}</div>
    </section>
  )
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center text-center gap-stack-sm py-stack-xl px-stack-lg">
      <span className="material-symbols-outlined text-[40px] text-outline">search_off</span>
      <p className="font-body-md text-body-md text-on-surface-variant">{message}</p>
    </div>
  )
}

export function Avatar({ name, src }: { name: string; src?: string }) {
  if (src) {
    return <img className="w-10 h-10 rounded-full object-cover border border-outline-variant shrink-0" src={src} alt={name} />
  }
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
  return (
    <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary font-bold font-label-md text-label-md shrink-0">
      {initials}
    </div>
  )
}
