import { Link } from 'react-router-dom'
import Logo from './Logo'

function Footer() {
  return (
    <footer className="w-full py-stack-xl px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter bg-surface-container-highest border-t border-outline-variant mt-auto">
      <div className="flex flex-col gap-4">
        <Logo className="text-primary" />
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
          The premium platform for discovering and organizing modern events.
        </p>
        <span className="font-body-sm text-body-sm text-on-surface-variant mt-4">
          © 2024 MeetPoint SaaS. All rights reserved.
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <span className="font-label-md text-label-md text-on-surface mb-1">Product</span>
        <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
          About Us
        </a>
        <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
          Pricing
        </a>
        <Link
          className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
          to="/organizer-faq"
        >
          Organizer FAQ
        </Link>
      </div>
      <div className="flex flex-col gap-3">
        <span className="font-label-md text-label-md text-on-surface mb-1">Support</span>
        <Link
          className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
          to="/help"
        >
          Help Center
        </Link>
        <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
          Contact
        </a>
        <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
          Status
        </a>
      </div>
      <div className="flex flex-col gap-3">
        <span className="font-label-md text-label-md text-on-surface mb-1">Legal</span>
        <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
          Terms of Service
        </a>
        <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
          Privacy Policy
        </a>
      </div>
    </footer>
  )
}

export default Footer
