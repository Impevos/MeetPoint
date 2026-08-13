import { Link } from 'react-router-dom'
import Logo from './Logo'

function Footer() {
  return (
    <footer className="w-full py-stack-xl px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter bg-white border-t border-slate-200 mt-auto">
      <div className="flex flex-col gap-4">
        <Logo className="text-violet-600" />

        <p className="font-body-sm text-body-sm text-slate-500 max-w-xs">
          The premium platform for discovering and organizing modern events.
        </p>

        <span className="font-body-sm text-body-sm text-slate-400 mt-4">
          © 2026 MeetPoint SaaS. All rights reserved.
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-label-md text-label-md text-slate-900 mb-1">
          Product
        </span>

        <Link
          className="font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors"
          to="/about-us"
        >
          About Us
        </Link>

        <Link
          className="font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors"
          to="/pricing"
        >
          Pricing
        </Link>

        <Link
          className="font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors"
          to="/organizer-faq"
        >
          Organizer FAQ
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-label-md text-label-md text-slate-900 mb-1">
          Support
        </span>

        <Link
          className="font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors"
          to="/help"
        >
          Help Center
        </Link>

        <Link
          className="font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors"
          to="/contact"
        >
          Contact
        </Link>

        <Link
          className="font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors"
          to="/status"
        >
          Status
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-label-md text-label-md text-slate-900 mb-1">
          Legal
        </span>

        <Link
          className="font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors"
          to="/terms-of-service"
        >
          Terms of Service
        </Link>

        <Link
          className="font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors"
          to="/privacy-policy"
        >
          Privacy Policy
        </Link>
      </div>
    </footer>
  )
}

export default Footer