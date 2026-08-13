import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import Logo from './Logo'

function Footer() {
  const { app: t } = useLanguage()

  const linkClass =
    'font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors'

  return (
    <footer className="w-full py-stack-xl px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter bg-white border-t border-slate-200 mt-auto">
      <div className="flex flex-col gap-4">
        <Logo className="text-violet-600" />
        <p className="font-body-sm text-body-sm text-slate-500 max-w-xs">{t.footer.tagline}</p>
        <span className="font-body-sm text-body-sm text-slate-400 mt-4">{t.footer.copyright}</span>
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-label-md text-label-md text-slate-900 mb-1">{t.footer.product}</span>
        <Link className={linkClass} to="/about-us">
          {t.footer.aboutUs}
        </Link>
        <Link className={linkClass} to="/pricing">
          {t.footer.pricing}
        </Link>
        <Link className={linkClass} to="/organizer-faq">
          {t.footer.organizerFaq}
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-label-md text-label-md text-slate-900 mb-1">{t.footer.support}</span>
        <Link className={linkClass} to="/help">
          {t.footer.helpCenter}
        </Link>
        <Link className={linkClass} to="/contact">
          {t.footer.contact}
        </Link>
        <Link className={linkClass} to="/status">
          {t.footer.status}
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-label-md text-label-md text-slate-900 mb-1">{t.footer.legal}</span>
        <Link className={linkClass} to="/terms-of-service">
          {t.footer.terms}
        </Link>
        <Link className={linkClass} to="/privacy-policy">
          {t.footer.privacy}
        </Link>
      </div>
    </footer>
  )
}

export default Footer
