import { useEffect, useRef, useState } from 'react'
import {
  Link,
  NavLink,
  useNavigate,
} from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'
import { getWorkerById } from '../data/workers'

import DiscoverModal from './DiscoverModal'
import Logo from './Logo'
import {
  LANG_CHANGE_EVENT,
  loadLang,
  loadThemeMode,
  resolveDark,
  saveThemeMode,
  THEME_CHANGE_EVENT,
  useLanguage,
  type Lang,
} from '../i18n'

const ACTIVE_LINK = `
  group
  relative
  inline-flex
  h-10
  items-center
  gap-2
  rounded-xl
  bg-violet-50
  px-4
  text-sm
  font-bold
  text-violet-700
  transition-all
  duration-300
`

const INACTIVE_LINK = `
  group
  relative
  inline-flex
  h-10
  items-center
  gap-2
  rounded-xl
  px-4
  text-sm
  font-semibold
  text-slate-500
  transition-all
  duration-300
  hover:bg-violet-50
  hover:text-violet-700
`

const ADMIN_AUTH_KEY = 'meetpoint_admin_auth'
const WORKER_AUTH_KEY = 'meetpoint_worker_auth'

const LANG_TOGGLE_BTN = `
  group
  flex
  h-10
  min-w-10
  items-center
  justify-center
  rounded-full
  border
  border-slate-200/80
  bg-white/70
  px-2.5
  text-xs
  font-bold
  uppercase
  tracking-wide
  text-slate-600
  shadow-sm
  backdrop-blur-md
  transition-all
  duration-300
  hover:-translate-y-0.5
  hover:border-violet-200
  hover:bg-violet-50
  hover:text-violet-600
  hover:shadow-md
`

export function LanguageToggle() {
  const { lang, setLang, app: t } = useLanguage()
  const [current, setCurrent] = useState<Lang>(lang)

  useEffect(() => {
    const sync = () => setCurrent(loadLang())

    sync()
    window.addEventListener(LANG_CHANGE_EVENT, sync)
    window.addEventListener('storage', sync)

    return () => {
      window.removeEventListener(LANG_CHANGE_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  useEffect(() => {
    setCurrent(lang)
  }, [lang])

  const nextLang = current === 'tr' ? 'en' : 'tr'
  const label =
    nextLang === 'tr' ? t.nav.switchToTurkish : t.nav.switchToEnglish

  return (
    <button
      type="button"
      onClick={() => setLang(nextLang)}
      className={LANG_TOGGLE_BTN}
      aria-label={label}
      title={label}
    >
      {current.toUpperCase()}
    </button>
  )
}

const THEME_TOGGLE_BTN = `
  group
  flex
  h-10
  w-10
  items-center
  justify-center
  rounded-full
  border
  border-slate-200/80
  bg-white/70
  text-slate-500
  shadow-sm
  backdrop-blur-md
  transition-all
  duration-300
  hover:-translate-y-0.5
  hover:border-violet-200
  hover:bg-violet-50
  hover:text-violet-600
  hover:shadow-md
`

export function ThemeToggle() {
  const { app: t } = useLanguage()
  const [isDark, setIsDark] = useState(() => resolveDark(loadThemeMode()))

  useEffect(() => {
    const sync = () => setIsDark(resolveDark(loadThemeMode()))

    sync()
    window.addEventListener(THEME_CHANGE_EVENT, sync)
    window.addEventListener('storage', sync)

    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', sync)

    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, sync)
      window.removeEventListener('storage', sync)
      mq.removeEventListener('change', sync)
    }
  }, [])

  return (
    <button
      type="button"
      onClick={() => saveThemeMode(isDark ? 'light' : 'dark')}
      className={THEME_TOGGLE_BTN}
      aria-label={isDark ? t.nav.themeLight : t.nav.themeDark}
      title={isDark ? t.nav.themeLight : t.nav.themeDark}
    >
      <span
        className="
          material-symbols-outlined
          text-[20px]
          transition-transform
          duration-300
          group-hover:scale-110
        "
      >
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  )
}

type PanelLink = {
  to: string
  label: string
  icon: string
}

/* -------------------------------------------------
   DESKTOP PROFILE MENU
------------------------------------------------- */

function ProfileMenu({
  label,
  initial,
  panelLinks,
  onLogOut,
}: {
  label: string
  initial: string
  panelLinks: PanelLink[]
  onLogOut: () => void
}) {
  const { app: t } = useLanguage()
  const [open, setOpen] = useState(false)

  const containerRef =
    useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(
          event.target as Node,
        )
      ) {
        setOpen(false)
      }
    }

    document.addEventListener(
      'mousedown',
      handleClickOutside,
    )

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside,
      )
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative"
    >
      <button
        type="button"
        onClick={() =>
          setOpen((wasOpen) => !wasOpen)
        }
        aria-label={t.nav.account}
        aria-expanded={open}
        className="
          group
          relative
          flex
          h-10
          w-10
          items-center
          justify-center
          overflow-hidden
          rounded-full
          bg-gradient-to-br
          from-violet-600
          to-blue-500
          text-sm
          font-bold
          text-white
          shadow-md
          shadow-violet-500/20
          ring-2
          ring-white
          transition-all
          duration-300
          hover:-translate-y-0.5
          hover:shadow-lg
          hover:shadow-violet-500/30
        "
      >
        <span
          className="
            absolute
            inset-0
            -translate-x-full
            bg-white/20
            transition-transform
            duration-500
            group-hover:translate-x-full
          "
        />

        <span className="relative z-10">
          {initial}
        </span>
      </button>

      {open && (
        <div
          className="
            absolute
            right-0
            top-full
            z-[100]
            mt-3
            w-60
            overflow-hidden
            rounded-2xl
            border
            border-white/80
            bg-white/95
            shadow-[0_20px_60px_rgba(60,45,120,0.18)]
            backdrop-blur-xl
          "
        >
          <div
            className="
              border-b
              border-slate-100
              bg-gradient-to-br
              from-violet-50
              to-blue-50
              px-4
              py-4
            "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-violet-600
                  to-blue-500
                  text-sm
                  font-bold
                  text-white
                  shadow-sm
                "
              >
                {initial}
              </div>

              <div className="min-w-0">
                <p
                  className="
                    text-[11px]
                    font-semibold
                    uppercase
                    tracking-wider
                    text-violet-500
                  "
                >
                  {t.nav.account}
                </p>

                <p
                  className="
                    truncate
                    text-sm
                    font-semibold
                    text-slate-800
                  "
                >
                  {label}
                </p>
              </div>
            </div>
          </div>

          <div className="p-2">
            {panelLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="
                  group
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  px-3
                  py-3
                  text-left
                  text-sm
                  font-semibold
                  text-slate-600
                  transition-all
                  duration-200
                  hover:bg-violet-50
                  hover:text-violet-700
                "
              >
                <span
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-lg
                    bg-slate-50
                    text-slate-500
                    transition-all
                    duration-200
                    group-hover:bg-violet-100
                    group-hover:text-violet-600
                  "
                >
                  <span className="material-symbols-outlined text-[19px]">
                    {link.icon}
                  </span>
                </span>

                {link.label}

                <span
                  className="
                    material-symbols-outlined
                    ml-auto
                    text-[17px]
                    opacity-0
                    transition-all
                    duration-200
                    group-hover:translate-x-0.5
                    group-hover:opacity-100
                  "
                >
                  arrow_forward
                </span>
              </Link>
            ))}

            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onLogOut()
              }}
              className="
                group
                mt-1
                flex
                w-full
                items-center
                gap-3
                rounded-xl
                border-t
                border-slate-100
                px-3
                py-3
                pt-4
                text-left
                text-sm
                font-semibold
                text-slate-500
                transition-all
                duration-200
                hover:text-red-500
              "
            >
              <span
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  bg-slate-50
                  transition-all
                  duration-200
                  group-hover:bg-red-50
                "
              >
                <span className="material-symbols-outlined text-[19px]">
                  logout
                </span>
              </span>

              {t.nav.logOut}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------
   MOBILE ACCOUNT
------------------------------------------------- */

function MobileAccount({
  label,
  initial,
  panelLinks,
  onLogOut,
  onCloseMenu,
}: {
  label: string
  initial: string
  panelLinks: PanelLink[]
  onLogOut: () => void
  onCloseMenu: () => void
}) {
  const { app: t } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <div className="overflow-hidden rounded-2xl bg-slate-50/80">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="
          flex
          w-full
          items-center
          gap-3
          px-4
          py-3.5
          text-left
          transition-all
          hover:bg-violet-50
        "
      >
        <span
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-violet-600
            to-blue-500
            text-sm
            font-bold
            text-white
            shadow-md
            shadow-violet-500/20
          "
        >
          {initial}
        </span>

        <span className="min-w-0 flex-1">
          <span
            className="
              block
              text-[10px]
              font-bold
              uppercase
              tracking-wider
              text-violet-500
            "
          >
            {t.nav.account}
          </span>

          <span
            className="
              block
              truncate
              text-sm
              font-semibold
              text-slate-800
            "
          >
            {label}
          </span>
        </span>

        <span
          className="
            material-symbols-outlined
            text-[20px]
            text-slate-400
            transition-transform
            duration-300
          "
          style={{
            transform: open
              ? 'rotate(180deg)'
              : 'rotate(0deg)',
          }}
        >
          expand_more
        </span>
      </button>

      {open && (
        <div className="border-t border-slate-200/70 px-2 pb-2 pt-2">
          {panelLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onCloseMenu}
              className="
                flex
                w-full
                items-center
                gap-3
                rounded-xl
                px-3
                py-3
                text-sm
                font-semibold
                text-slate-600
                transition-all
                hover:bg-violet-50
                hover:text-violet-700
              "
            >
              <span
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  bg-white
                  text-slate-500
                "
              >
                <span className="material-symbols-outlined text-[19px]">
                  {link.icon}
                </span>
              </span>

              {link.label}

              <span className="material-symbols-outlined ml-auto text-[17px] text-slate-300">
                arrow_forward
              </span>
            </Link>
          ))}

          <button
            type="button"
            onClick={() => {
              onCloseMenu()
              onLogOut()
            }}
            className="
              flex
              w-full
              items-center
              gap-3
              rounded-xl
              px-3
              py-3
              text-sm
              font-semibold
              text-slate-500
              transition-all
              hover:bg-red-50
              hover:text-red-500
            "
          >
            <span
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-lg
                bg-white
              "
            >
              <span className="material-symbols-outlined text-[19px]">
                logout
              </span>
            </span>

            {t.nav.logOut}
          </button>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------
   TOP NAVBAR
------------------------------------------------- */

function TopNavBar() {
  const { app: t } = useLanguage()
  const { session, loading } = useAuth()

  const [discoverOpen, setDiscoverOpen] =
    useState(false)

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false)

  const navigate = useNavigate()

  const isAdmin =
    sessionStorage.getItem(
      ADMIN_AUTH_KEY,
    ) === 'true'

  const workerId =
    sessionStorage.getItem(
      WORKER_AUTH_KEY,
    )

  const worker = workerId
    ? getWorkerById(workerId)
    : undefined

  let profileMenu: React.ReactNode = null

  let mobileAccount: React.ReactNode = null

  if (isAdmin) {
    const adminLinks = [
      {
        to: '/admin',
        label: t.nav.adminPanel,
        icon: 'admin_panel_settings',
      },
    ]

    const logout = () => {
      sessionStorage.removeItem(
        ADMIN_AUTH_KEY,
      )

      navigate('/')
    }

    profileMenu = (
      <ProfileMenu
        label={t.common.admin}
        initial="A"
        panelLinks={adminLinks}
        onLogOut={logout}
      />
    )

    mobileAccount = (
      <MobileAccount
        label={t.common.admin}
        initial="A"
        panelLinks={adminLinks}
        onLogOut={logout}
        onCloseMenu={() =>
          setMobileMenuOpen(false)
        }
      />
    )
  } else if (worker) {
    const workerInitial = worker.name
      .charAt(0)
      .toUpperCase()

    const workerLinks = [
      {
        to: '/worker',
        label: t.nav.workerConsole,
        icon: 'badge',
      },
    ]

    const logout = () => {
      sessionStorage.removeItem(
        WORKER_AUTH_KEY,
      )

      navigate('/')
    }

    profileMenu = (
      <ProfileMenu
        label={worker.name}
        initial={workerInitial}
        panelLinks={workerLinks}
        onLogOut={logout}
      />
    )

    mobileAccount = (
      <MobileAccount
        label={worker.name}
        initial={workerInitial}
        panelLinks={workerLinks}
        onLogOut={logout}
        onCloseMenu={() =>
          setMobileMenuOpen(false)
        }
      />
    )
  } else if (!loading && session) {
    const email =
      session.user.email ?? 'Account'

    const initial = email
      .charAt(0)
      .toUpperCase()

    const isOrganizer =
      session.user.user_metadata?.role ===
      'organizer'

    const accountLinks = [
      {
        to: isOrganizer ? '/organizer/profile' : '/dashboard',
        label: t.nav.profile,
        icon: isOrganizer
          ? 'storefront'
          : 'person',
      },
    ]

    const logout = async () => {
      await supabase.auth.signOut()
      navigate('/')
    }

    profileMenu = (
      <ProfileMenu
        label={email}
        initial={initial}
        panelLinks={accountLinks}
        onLogOut={logout}
      />
    )

    mobileAccount = (
      <MobileAccount
        label={email}
        initial={initial}
        panelLinks={accountLinks}
        onLogOut={logout}
        onCloseMenu={() =>
          setMobileMenuOpen(false)
        }
      />
    )
  }

  const authenticated =
    isAdmin ||
    Boolean(worker) ||
    (!loading && Boolean(session))

  const canAccessOrganizerWorkspace =
    isAdmin ||
    session?.user.user_metadata?.role === 'organizer'

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <>
      <header
        className="
          sticky
          top-0
          z-50
          w-full
          border-b
          border-white/60
          bg-white/80
          backdrop-blur-xl
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[68px]
            w-full
            max-w-7xl
            items-center
            justify-between
            gap-3
            px-4
            sm:h-[72px]
            sm:px-8
            lg:px-10
          "
        >
          {/* LOGO */}

          <Link
            to="/"
            onClick={closeMobileMenu}
            className="
              shrink-0
              text-violet-600
              transition-transform
              duration-300
              hover:scale-[1.02]
            "
          >
            <Logo />
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav
            className="
              hidden
              items-center
              gap-2
              md:flex
            "
          >
            <NavLink
              to="/events"
              className={({ isActive }) =>
                isActive
                  ? ACTIVE_LINK
                  : INACTIVE_LINK
              }
            >
              <span
                className="
                  material-symbols-outlined
                  text-[18px]
                  transition-transform
                  duration-300
                  group-hover:scale-110
                "
              >
                event
              </span>

              <span>{t.nav.events}</span>

              <span
                className="
                  absolute
                  bottom-1
                  left-1/2
                  h-0.5
                  w-0
                  -translate-x-1/2
                  rounded-full
                  bg-violet-600
                  transition-all
                  duration-300
                  group-hover:w-5
                "
              />
            </NavLink>

            <button
              type="button"
              onClick={() =>
                setDiscoverOpen(true)
              }
              className={`
                ${INACTIVE_LINK}
                cursor-pointer
              `}
            >
              <span
                className="
                  text-base
                  text-violet-500
                  transition-transform
                  duration-300
                  group-hover:rotate-12
                  group-hover:scale-110
                "
              >
                ✦
              </span>

              <span>{t.nav.discover}</span>

              <span
                className="
                  absolute
                  bottom-1
                  left-1/2
                  h-0.5
                  w-0
                  -translate-x-1/2
                  rounded-full
                  bg-violet-600
                  transition-all
                  duration-300
                  group-hover:w-5
                "
              />
            </button>
          </nav>

          {/* RIGHT SIDE */}

          <div
            className="
              flex
              items-center
              gap-2
              sm:gap-3
            "
          >
            {/* SEARCH */}

            <LanguageToggle />

            <ThemeToggle />

            <Link
              to="/events"
              className="
                group
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-slate-200/80
                bg-white/70
                text-slate-500
                shadow-sm
                backdrop-blur-md
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:border-violet-200
                hover:bg-violet-50
                hover:text-violet-600
                hover:shadow-md
              "
              aria-label={t.nav.searchEvents}
            >
              <span
                className="
                  material-symbols-outlined
                  text-[20px]
                  transition-transform
                  duration-300
                  group-hover:scale-110
                "
              >
                search
              </span>
            </Link>

            {/* NOTIFICATIONS */}

            {authenticated && (
              <button
                type="button"
                aria-label={t.common.notifications}
                className="
                  group
                  relative
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-slate-200/80
                  bg-white/70
                  text-slate-500
                  shadow-sm
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:border-violet-200
                  hover:bg-violet-50
                  hover:text-violet-600
                  hover:shadow-md
                "
              >
                <span
                  className="
                    material-symbols-outlined
                    text-[20px]
                    transition-transform
                    duration-300
                    group-hover:rotate-[-8deg]
                  "
                >
                  notifications
                </span>

                <span
                  className="
                    absolute
                    right-2
                    top-2
                    h-1.5
                    w-1.5
                    rounded-full
                    bg-violet-500
                    ring-2
                    ring-white
                  "
                />
              </button>
            )}

            {/* DESKTOP AUTH */}

            <div className="hidden items-center md:flex">
              {authenticated
                ? profileMenu
                : !loading && (
                    <div className="flex items-center gap-2">
                      <Link
                        className="
                          rounded-full
                          px-4
                          py-2
                          text-sm
                          font-semibold
                          text-slate-600
                          transition-all
                          duration-300
                          hover:bg-violet-50
                          hover:text-violet-700
                        "
                        to="/login"
                      >
                        {t.nav.logIn}
                      </Link>

                      <Link
                        className="
                          group
                          relative
                          inline-flex
                          items-center
                          gap-1.5
                          overflow-hidden
                          rounded-full
                          bg-gradient-to-r
                          from-violet-600
                          via-purple-600
                          to-blue-500
                          px-5
                          py-2.5
                          text-sm
                          font-bold
                          text-white
                          shadow-lg
                          shadow-violet-500/20
                          transition-all
                          duration-300
                          hover:-translate-y-0.5
                          hover:shadow-xl
                          hover:shadow-violet-500/30
                        "
                        to="/signup"
                      >
                        <span
                          className="
                            absolute
                            inset-0
                            -translate-x-full
                            bg-white/20
                            transition-transform
                            duration-500
                            group-hover:translate-x-full
                          "
                        />

                        <span className="relative z-10">
                          {t.nav.signUp}
                        </span>

                        <span
                          className="
                            material-symbols-outlined
                            relative
                            z-10
                            text-[17px]
                            transition-transform
                            duration-300
                            group-hover:translate-x-0.5
                          "
                        >
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  )}
            </div>

            {/* MOBILE HAMBURGER */}

            <button
              type="button"
              onClick={() =>
                setMobileMenuOpen(
                  (open) => !open,
                )
              }
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-slate-200
                bg-white/80
                text-slate-600
                shadow-sm
                transition-all
                duration-300
                hover:border-violet-200
                hover:bg-violet-50
                hover:text-violet-600
                md:hidden
              "
              aria-label={
                mobileMenuOpen
                  ? t.nav.closeMenu
                  : t.nav.openMenu
              }
              aria-expanded={mobileMenuOpen}
            >
              <span className="material-symbols-outlined text-[21px]">
                {mobileMenuOpen
                  ? 'close'
                  : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}

        {mobileMenuOpen && (
          <div
            className="
              border-t
              border-slate-100
              bg-white/95
              px-4
              pb-5
              pt-3
              shadow-[0_20px_40px_rgba(60,45,120,0.10)]
              backdrop-blur-xl
              md:hidden
            "
          >
            <div className="mx-auto w-full max-w-7xl">

              {/* EVENTS */}

              <NavLink
                to="/events"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `
                    flex
                    w-full
                    items-center
                    gap-3
                    rounded-xl
                    px-4
                    py-3
                    text-sm
                    font-semibold
                    transition-all
                    ${
                      isActive
                        ? 'bg-violet-50 text-violet-700'
                        : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                    }
                  `
                }
              >
                <span className="material-symbols-outlined text-[20px]">
                  event
                </span>

                {t.nav.events}
              </NavLink>

              {/* DISCOVER */}

              <button
                type="button"
                onClick={() => {
                  closeMobileMenu()
                  setDiscoverOpen(true)
                }}
                className="
                  mt-1
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-left
                  text-sm
                  font-semibold
                  text-slate-600
                  transition-all
                  hover:bg-violet-50
                  hover:text-violet-700
                "
              >
                <span className="text-lg text-violet-500">
                  ✦
                </span>

                {t.nav.discover}
              </button>

              {/* SEARCH */}

              <Link
                to="/events"
                onClick={closeMobileMenu}
                className="
                  mt-1
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-slate-600
                  transition-all
                  hover:bg-violet-50
                  hover:text-violet-700
                "
              >
                <span className="material-symbols-outlined text-[20px]">
                  search
                </span>

                {t.nav.searchEvents}
              </Link>

              {/* PROFILE & SETTINGS (mobile, organizer workspace) */}

              {!loading && authenticated && canAccessOrganizerWorkspace && (
                <>
                  <NavLink
                    to="/organizer/profile"
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `
                        mt-1
                        flex
                        w-full
                        items-center
                        gap-3
                        rounded-xl
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        transition-all
                        ${
                          isActive
                            ? 'bg-violet-50 text-violet-700'
                            : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                        }
                      `
                    }
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      person
                    </span>
                    {t.nav.profile}
                  </NavLink>

                  <NavLink
                    to="/organizer/settings"
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `
                        mt-1
                        flex
                        w-full
                        items-center
                        gap-3
                        rounded-xl
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        transition-all
                        ${
                          isActive
                            ? 'bg-violet-50 text-violet-700'
                            : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                        }
                      `
                    }
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      settings
                    </span>
                    {t.nav.settings}
                  </NavLink>
                </>
              )}

              {!loading &&
                authenticated &&
                !canAccessOrganizerWorkspace &&
                !worker &&
                !isAdmin &&
                session && (
                  <NavLink
                    to="/dashboard"
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `
                        mt-1
                        flex
                        w-full
                        items-center
                        gap-3
                        rounded-xl
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        transition-all
                        ${
                          isActive
                            ? 'bg-violet-50 text-violet-700'
                            : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                        }
                      `
                    }
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      person
                    </span>
                    {t.nav.profile}
                  </NavLink>
                )}

              {/* ACCOUNT */}

              {!loading && authenticated && (
                <div className="mt-3 border-t border-slate-100 pt-3">
                  {mobileAccount}
                </div>
              )}

              {/* LOGIN / SIGN UP */}

              {!loading && !authenticated && (
                <div
                  className="
                    mt-3
                    grid
                    grid-cols-2
                    gap-2
                    border-t
                    border-slate-100
                    pt-4
                  "
                >
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="
                      flex
                      h-11
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-slate-200
                      text-sm
                      font-semibold
                      text-slate-600
                      transition-all
                      hover:border-violet-200
                      hover:bg-violet-50
                      hover:text-violet-700
                    "
                  >
                    {t.nav.logIn}
                  </Link>

                  <Link
                    to="/signup"
                    onClick={closeMobileMenu}
                    className="
                      flex
                      h-11
                      items-center
                      justify-center
                      rounded-xl
                      bg-gradient-to-r
                      from-violet-600
                      to-blue-500
                      text-sm
                      font-bold
                      text-white
                      shadow-lg
                      shadow-violet-500/20
                      transition-all
                      hover:-translate-y-0.5
                    "
                  >
                    {t.nav.signUp}
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <DiscoverModal
        open={discoverOpen}
        onClose={() =>
          setDiscoverOpen(false)
        }
      />
    </>
  )
}

export default TopNavBar