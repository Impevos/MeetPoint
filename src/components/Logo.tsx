/** Yazısız logo işareti. Rengini bulunduğu yerden alır (currentColor). */
export function LogoMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={`${className} shrink-0`} aria-hidden="true">
      <path
        d="M8 39V13l16 15 16-15v26"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="28" r="6" fill="currentColor" />
    </svg>
  )
}

function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <LogoMark />
      <span className="font-display font-bold text-headline-md">MeetPoint</span>
    </span>
  )
}

export default Logo
