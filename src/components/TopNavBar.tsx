import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'
import DiscoverModal from "./DiscoverModal";
import Logo from './Logo'

const ACTIVE_LINK = 'text-primary font-bold border-b-2 border-primary pb-1 font-label-md text-label-md transition-colors'
const INACTIVE_LINK = 'text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors'

function ProfileMenu({ email }: { email: string }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const initial = email.charAt(0).toUpperCase()

  

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  async function handleLogOut() {
    await supabase.auth.signOut()
    setOpen(false)
    navigate('/')
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        aria-label="Account menu"
        className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label-md text-label-md font-bold"
      >
        {initial}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-surface-lowest rounded-xl shadow-modal border border-outline-variant overflow-hidden z-30">
        <div className="px-4 py-3 border-b border-outline-variant">
        <p className="font-body-sm text-body-sm text-on-surface-variant truncate">{email}</p>
        </div>
        <Link
        to="/dashboard"
        onClick={() => setOpen(false)}
        className="w-full text-left px-4 py-3 flex items-center gap-2 text-on-surface-variant hover:bg-surface-variant font-label-md text-label-md transition-colors"
        >
        <span className="material-symbols-outlined text-[20px]">person</span>
        Profile
        </Link>
        <button
        type="button"
        onClick={handleLogOut}
        className="w-full text-left px-4 py-3 flex items-center gap-2 text-on-surface-variant hover:bg-surface-variant font-label-md text-label-md transition-colors border-t border-outline-variant"
        >
        <span className="material-symbols-outlined text-[20px]">logout</span>
        Log Out
        </button>
        </div>
      )}
    </div>
  )
}

function TopNavBar() {
  const { session, loading } = useAuth()
  const [discoverOpen, setDiscoverOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 bg-surface-lowest shadow-sm border-b border-outline-variant">
      <div className="flex items-center gap-stack-lg">
        <Link className="text-primary" to="/" aria-label="MeetPoint home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-stack-md">
          <NavLink className={({ isActive }) => (isActive ? ACTIVE_LINK : INACTIVE_LINK)} to="/events">
            Events
          </NavLink>

          <button
          type="button"
          onClick={() => setDiscoverOpen(true)}
          className={INACTIVE_LINK}
        >
          Discover
        </button>

          
        </nav>
      </div>
      <div className="flex items-center gap-stack-md">
        <Link
          to="/events"
          className="hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors"
          aria-label="Search events"
        >
          <span className="material-symbols-outlined">search</span>
        </Link>

        {!loading && session ? (
          <>
            <button
              type="button"
              aria-label="Notifications"
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors"
            >
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <ProfileMenu email={session.user.email ?? 'Account'} />
          </>
        ) : (
          !loading && (
            <>
              <Link
                className="text-primary font-label-md text-label-md hover:text-primary-container transition-colors font-semibold"
                to="/login"
              >
                Log In
              </Link>
              <Link
                className="bg-primary text-on-primary font-label-md text-label-md px-4 py-2 rounded-lg hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all"
                to="/signup"
              >
                Sign Up
              </Link>
            </>
          )
        )}
      </div>

      <DiscoverModal
  open={discoverOpen}
  onClose={() => setDiscoverOpen(false)}
/>
    </header>
  )
}

export default TopNavBar
