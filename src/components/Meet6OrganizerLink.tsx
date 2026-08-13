import { Link, useLocation } from 'react-router-dom'

/** MEET-6 entry link — no team nav edits */
export default function Meet6OrganizerLink() {
  const location = useLocation()
  if (location.pathname.startsWith('/organizer')) return null

  return (
    <Link
      to="/organizer"
      className="
        fixed bottom-6 right-6 z-[9999]
        inline-flex h-12 items-center gap-2 rounded-xl
        bg-violet-600 px-5 text-sm font-semibold text-white
        shadow-lg shadow-violet-500/25 transition-all duration-300
        hover:bg-violet-700 hover:-translate-y-0.5
      "
    >
      <span className="material-symbols-outlined text-[20px]">dashboard</span>
      Organizer
    </Link>
  )
}
