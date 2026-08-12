/** Admin ekranlarının ortak parçaları — MeetPoint Design System */

export type Tone =
  | 'success'
  | 'warning'
  | 'error'
  | 'primary'
  | 'neutral'

const TONE_CLASS: Record<Tone, string> = {
  success:
    'bg-green-50 text-green-700 border-green-200',

  warning:
    'bg-orange-50 text-orange-700 border-orange-200',

  error:
    'bg-red-50 text-red-700 border-red-200',

  primary:
    'bg-violet-50 text-violet-600 border-violet-200',

  neutral:
    'bg-slate-100 text-slate-500 border-slate-200',
}

export const ADMIN_INPUT = `
  h-12
  px-4
  rounded-xl
  bg-slate-50
  border
  border-slate-200
  text-sm
  text-slate-900
  placeholder:text-slate-400
  outline-none
  transition
  focus:border-violet-600
  focus:ring-4
  focus:ring-violet-600/20
`

export const ADMIN_BUTTON_GHOST = `
  inline-flex
  items-center
  justify-center
  h-10
  px-4
  border
  border-slate-200
  rounded-xl
  bg-white
  text-sm
  font-semibold
  text-slate-700
  transition-all
  duration-300
  hover:border-violet-300
  hover:text-violet-600
  hover:-translate-y-0.5
`

export const ADMIN_BUTTON_PRIMARY = `
  inline-flex
  items-center
  justify-center
  h-10
  px-4
  rounded-xl
  bg-violet-600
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
`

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
    <div
      className="
        bg-white
        p-stack-lg
        rounded-2xl
        border
        border-slate-200
        shadow-sm
        flex
        flex-col
        justify-between
        transition-all
        duration-300
        hover:-translate-y-0.5
      "
    >
      <div className="flex justify-between items-start mb-4">
        <div
          className={`
            p-2
            rounded-xl
            ${stat.iconBg}
            ${stat.iconColor}
          `}
        >
          <span className="material-symbols-outlined">
            {stat.icon}
          </span>
        </div>

        {stat.change && (
          <span
            className="
              text-green-600
              font-label-sm
              text-label-sm
              flex
              items-center
              gap-1
              bg-green-50
              px-2
              py-1
              rounded-full
            "
          >
            <span className="material-symbols-outlined text-[14px]">
              arrow_upward
            </span>

            {stat.change}
          </span>
        )}
      </div>

      <div>
        <p
          className="
            text-xs
            font-bold
            uppercase
            tracking-[0.12em]
            text-slate-400
            mb-1
          "
        >
          {stat.label}
        </p>

        <p
          className="
            text-2xl
            font-bold
            tracking-tight
            text-slate-900
          "
        >
          {stat.value}
        </p>
      </div>
    </div>
  )
}

export function StatusBadge({
  label,
  tone = 'neutral',
}: {
  label: string
  tone?: Tone
}) {
  return (
    <span
      className={`
        inline-block
        px-2.5
        py-1
        rounded-full
        border
        text-xs
        font-semibold
        whitespace-nowrap
        ${TONE_CLASS[tone]}
      `}
    >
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
        <h1
          className="
            text-3xl
            md:text-4xl
            font-bold
            tracking-tight
            text-slate-900
          "
        >
          {title}
        </h1>

        <p
          className="
            text-sm
            leading-6
            text-slate-500
            mt-1
          "
        >
          {subtitle}
        </p>
      </div>

      {children && (
        <div className="flex items-center gap-3">
          {children}
        </div>
      )}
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
    <section
      className="
        bg-white
        border
        border-slate-200
        rounded-2xl
        shadow-sm
        overflow-hidden
      "
    >
      {title && (
        <div
          className="
            p-stack-lg
            border-b
            border-slate-200
            flex
            justify-between
            items-center
            gap-4
          "
        >
          <h2
            className="
              text-xl
              md:text-2xl
              font-bold
              tracking-tight
              text-slate-900
            "
          >
            {title}
          </h2>

          {action}
        </div>
      )}

      <div className={padded ? 'p-stack-lg' : ''}>
        {children}
      </div>
    </section>
  )
}

export function EmptyState({
  message,
}: {
  message: string
}) {
  return (
    <div
      className="
        flex
        flex-col
        items-center
        text-center
        gap-stack-sm
        py-stack-xl
        px-stack-lg
      "
    >
      <span
        className="
          material-symbols-outlined
          text-[40px]
          text-slate-400
        "
      >
        search_off
      </span>

      <p
        className="
          text-sm
          leading-6
          text-slate-500
        "
      >
        {message}
      </p>
    </div>
  )
}

export function Avatar({
  name,
  src,
}: {
  name: string
  src?: string
}) {
  if (src) {
    return (
      <img
        className="
          w-10
          h-10
          rounded-full
          object-cover
          border
          border-slate-200
          shrink-0
        "
        src={src}
        alt={name}
      />
    )
  }

  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  return (
    <div
      className="
        w-10
        h-10
        rounded-full
        bg-violet-100
        flex
        items-center
        justify-center
        text-violet-600
        font-bold
        text-sm
        shrink-0
      "
    >
      {initials}
    </div>
  )
}