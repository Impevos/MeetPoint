import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'

const ACTIVE_LINK = 'text-primary font-bold border-b-2 border-primary pb-1 font-label-md text-label-md transition-colors'
const INACTIVE_LINK = 'text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors'

function TopNavBar() {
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
          <a className={INACTIVE_LINK} href="#">
            Categories
          </a>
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
      </div>
    </header>
  )
}

export default TopNavBar
