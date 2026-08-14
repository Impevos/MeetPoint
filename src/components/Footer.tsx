import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Logo from './Logo'

const LINK_CLASS = 'font-body-sm text-body-sm text-slate-500 hover:text-violet-600 transition-colors'
const HEADING_CLASS = 'font-label-md text-label-md text-slate-900 mb-1'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="w-full py-stack-xl px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter bg-white border-t border-slate-200 mt-auto">
      <div className="flex flex-col gap-4">
        <Logo className="text-violet-600" />

        <p className="font-body-sm text-body-sm text-slate-500 max-w-xs">
          {t('footer.tagline')}
        </p>

        <span className="font-body-sm text-body-sm text-slate-400 mt-4">
          {t('footer.rights')}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <span className={HEADING_CLASS}>{t('footer.product')}</span>

        <Link className={LINK_CLASS} to="/about-us">
          {t('footer.aboutUs')}
        </Link>

        <Link className={LINK_CLASS} to="/pricing">
          {t('footer.pricing')}
        </Link>

        <Link className={LINK_CLASS} to="/organizer-faq">
          {t('footer.organizerFaq')}
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        <span className={HEADING_CLASS}>{t('footer.support')}</span>

        <Link className={LINK_CLASS} to="/help">
          {t('footer.helpCenter')}
        </Link>

        <Link className={LINK_CLASS} to="/contact">
          {t('footer.contact')}
        </Link>

        <Link className={LINK_CLASS} to="/status">
          {t('footer.status')}
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        <span className={HEADING_CLASS}>{t('footer.legal')}</span>

        <Link className={LINK_CLASS} to="/terms-of-service">
          {t('footer.terms')}
        </Link>

        <Link className={LINK_CLASS} to="/privacy-policy">
          {t('footer.privacy')}
        </Link>
      </div>
    </footer>
  )
}

export default Footer
