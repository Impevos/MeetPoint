import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import NotificationBell from './NotificationBell'
import Logo, { LogoMark } from './Logo'

const NAV_ITEMS = [
  { labelKey: 'admin.nav.dashboard', icon: 'dashboard', to: '/admin', end: true },
  { labelKey: 'admin.nav.users', icon: 'group', to: '/admin/users', end: false },
  { labelKey: 'admin.nav.workers', icon: 'badge', to: '/admin/workers', end: false },
  { labelKey: 'admin.nav.events', icon: 'event', to: '/admin/events', end: false },
  { labelKey: 'admin.nav.finance', icon: 'payments', to: '/admin/finance', end: false },
  { labelKey: 'admin.nav.reports', icon: 'report', to: '/admin/reports', end: false },
  { labelKey: 'admin.nav.settings', icon: 'settings', to: '/admin/settings', end: false },
]

const ACTIVE_ITEM =
  'flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-lg font-bold font-label-md text-label-md transition-all'

const INACTIVE_ITEM =
  'flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface rounded-lg font-label-md text-label-md transition-all'
function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useTranslation()
  return (
    <>
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            isActive ? ACTIVE_ITEM : INACTIVE_ITEM
          }
        >
          {({ isActive }) => (
            <>
              <span
                className="material-symbols-outlined"
                style={
                  isActive
                    ? { fontVariationSettings: "'FILL' 1" }
                    : undefined
                }
              >
                {item.icon}
              </span>

              {t(item.labelKey)}
            </>
          )}
        </NavLink>
      ))}
    </>
  )
}

function BottomLinks({ onLogout }: { onLogout: () => void }) {
  const { t } = useTranslation()
  return (
    <div className="mt-auto border-t border-outline-variant pt-4 flex flex-col gap-2">
      <a className={INACTIVE_ITEM} href="#">
        <span className="material-symbols-outlined">help</span>
        {t('admin.helpCenter')}
      </a>

      <button
        type="button"
        onClick={onLogout}
        className={`${INACTIVE_ITEM} text-left`}
      >
        <span className="material-symbols-outlined">logout</span>
        {t('admin.logOut')}
      </button>
    </div>
  )
}

function SideNav({ onLogout }: { onLogout: () => void }) {
  const { t } = useTranslation()
  return (
    <aside className="hidden lg:flex flex-col h-screen sticky top-0 p-stack-md bg-surface-lowest w-64 border-r border-outline-variant shrink-0">
      <Link to="/" aria-label={t('nav.home')} className="flex items-center gap-3 mb-stack-xl px-2">
        <div className="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center">
          <LogoMark className="w-6 h-6" />
        </div>

        <div>
        <h1 className="font-display font-bold text-on-surface text-headline-md leading-tight">
        MeetPoint
        </h1>

       <p className="font-label-sm text-label-sm text-on-surface-variant">
        {t('admin.workspace')}
      </p>
        </div>
      </Link>

      <nav className="flex-1 flex flex-col gap-2">
        <NavItems />
      </nav>

      <BottomLinks onLogout={onLogout} />
    </aside>
  )
}

function MobileNav({ onLogout }: { onLogout: () => void }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="lg:hidden fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile h-16 bg-surface-lowest border-b border-outline-variant shadow-sm">
        <Link to="/" aria-label={t('nav.home')}>
          <Logo className="text-primary" />
        </Link>

        <div className="flex items-center gap-2">
          <NotificationBell />
          <button
            type="button"
            aria-label={t('admin.menu')}
            aria-expanded={open}
            onClick={() => setOpen((wasOpen) => !wasOpen)}
            className="text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">
              {open ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden fixed top-16 inset-x-0 z-40 bg-surface-lowest border-b border-outline-variant p-stack-md flex flex-col gap-2 shadow-modal">
          <NavItems onNavigate={() => setOpen(false)} />
          <BottomLinks onLogout={onLogout} />
        </div>
      )}
    </>
  )
}

function AdminLayout({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col lg:flex-row">
      <MobileNav onLogout={onLogout} />

      <SideNav onLogout={onLogout} />

      <main className="flex-1 overflow-y-auto mt-16 lg:mt-0 p-margin-mobile md:p-margin-desktop bg-surface">
        <div className="max-w-container-max mx-auto space-y-stack-xl">
          <div className="hidden lg:flex justify-end">
            <NotificationBell />
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout