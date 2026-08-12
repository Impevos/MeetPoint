import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'
import { getWorkerById } from '../data/workers'

import DiscoverModal from './DiscoverModal'
import Logo from './Logo'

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

type PanelLink = {
  to: string
  label: string
  icon: string
}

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
  const [open, setOpen] = useState(false)

  const containerRef = useRef<HTMLDivElement | null>(null)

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
        aria-label="Account menu"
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
            z-50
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
                <p className="
                  text-[11px]
                  font-semibold
                  uppercase
                  tracking-wider
                  text-violet-500
                ">
                  Account
                </p>

                <p className="
                  truncate
                  text-sm
                  font-semibold
                  text-slate-800
                ">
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

              Log Out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function TopNavBar() {
  const { session, loading } = useAuth()

  const [discoverOpen, setDiscoverOpen] =
    useState(false)

  const navigate = useNavigate()

  const isAdmin =
    sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true'

  const workerId =
    sessionStorage.getItem(WORKER_AUTH_KEY)

  const worker = workerId
    ? getWorkerById(workerId)
    : undefined

  let profileMenu: React.ReactNode = null

  if (isAdmin) {
    profileMenu = (
      <ProfileMenu
        label="Admin"
        initial="A"
        panelLinks={[
          {
            to: '/admin',
            label: 'Admin Panel',
            icon: 'admin_panel_settings',
          },
        ]}
        onLogOut={() => {
          sessionStorage.removeItem(
            ADMIN_AUTH_KEY,
          )

          navigate('/')
        }}
      />
    )
  } else if (worker) {
    profileMenu = (
      <ProfileMenu
        label={worker.name}
        initial={worker.name
          .charAt(0)
          .toUpperCase()}
        panelLinks={[
          {
            to: '/worker',
            label: 'Worker Console',
            icon: 'badge',
          },
        ]}
        onLogOut={() => {
          sessionStorage.removeItem(
            WORKER_AUTH_KEY,
          )

          navigate('/')
        }}
      />
    )
  } else if (!loading && session) {
    const email =
      session.user.email ?? 'Account'

    const isOrganizer =
      session.user.user_metadata?.role ===
      'organizer'

    profileMenu = (
      <ProfileMenu
        label={email}
        initial={email
          .charAt(0)
          .toUpperCase()}
        panelLinks={[
          {
            to: '/dashboard',
            label: isOrganizer
              ? 'Organizer Dashboard'
              : 'Profile',
            icon: isOrganizer
              ? 'storefront'
              : 'person',
          },
        ]}
        onLogOut={async () => {
          await supabase.auth.signOut()
          navigate('/')
        }}
      />
    )
  }

  const authenticated =
    isAdmin ||
    Boolean(worker) ||
    (!loading && Boolean(session))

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
          bg-white/75
          backdrop-blur-xl
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[72px]
            w-full
            max-w-7xl
            items-center
            justify-between
            gap-6
            px-5
            sm:px-8
            lg:px-10
          "
        >
          {/* LOGO */}

          <Link
          to="/"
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

          {/* NAVIGATION */}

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

              <span>Events</span>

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

              <span>Discover</span>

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

            <Link
              to="/events"
              className="
                group
                hidden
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
                md:flex
              "
              aria-label="Search events"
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
                aria-label="Notifications"
                className="
                  group
                  relative
                  hidden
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
                  md:flex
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

            {/* AUTHENTICATED */}

            {authenticated
              ? profileMenu
              : !loading && (
                  <>
                    {/* LOGIN */}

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
                      Log In
                    </Link>

                    {/* SIGN UP */}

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
                        Sign Up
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
                  </>
                )}

            {/* MOBILE MENU */}

            <button
              type="button"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-slate-200
                bg-white/80
                text-slate-600
                transition-all
                duration-300
                hover:border-violet-200
                hover:bg-violet-50
                hover:text-violet-600
                md:hidden
              "
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined text-[21px]">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* DISCOVER MODAL */}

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