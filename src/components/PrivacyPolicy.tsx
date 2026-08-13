import { Link } from 'react-router-dom'
import { PageHeader, PageShell, ProseSection } from './PageShell'
import { useLanguage } from '../i18n/LanguageContext'

function PrivacyPolicy() {
  const { pages: p } = useLanguage()
  const t = p.privacy

  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        intro={`${t.introBefore} ${t.lastUpdated}.`}
      />

      <div className="mt-12 space-y-8">
        <ProseSection heading={t.s1h}>
          <p>
            <strong className="font-semibold text-slate-700">{t.s1accountLabel}</strong> {t.s1account}
          </p>
          <p>
            <strong className="font-semibold text-slate-700">{t.s1supportLabel}</strong> {t.s1support}
          </p>
          <p>
            <strong className="font-semibold text-slate-700">{t.s1sessionLabel}</strong> {t.s1session}
          </p>
        </ProseSection>

        <ProseSection heading={t.s2h}>
          <p>
            <strong className="font-semibold text-slate-700">{t.s2cardLabel}</strong> {t.s2card}
          </p>
          <p>{t.s2p2}</p>
        </ProseSection>

        <ProseSection heading={t.s3h}>
          <p>{t.s3p1}</p>
          <p>{t.s3p2}</p>
        </ProseSection>

        <ProseSection heading={t.s4h}>
          <p>{t.s4p1}</p>
          <p>{t.s4p2}</p>
        </ProseSection>

        <ProseSection heading={t.s5h}>
          <p>{t.s5p1}</p>
        </ProseSection>

        <ProseSection heading={t.s6h}>
          <p>
            {t.s6p1Before}{' '}
            <Link to="/dashboard" className="font-semibold text-violet-600 hover:underline">
              {t.profileLink}
            </Link>
            {t.s6p1Mid}{' '}
            <Link to="/help" className="font-semibold text-violet-600 hover:underline">
              {t.supportLink}
            </Link>
            {t.s6p1After}
          </p>
        </ProseSection>

        <ProseSection heading={t.s7h}>
          <p>{t.s7p1}</p>
        </ProseSection>

        <ProseSection heading={t.s8h}>
          <p>
            {t.s8p1Before}{' '}
            <Link to="/help" className="font-semibold text-violet-600 hover:underline">
              {t.s8SupportLink}
            </Link>
            {t.s8p1Mid}{' '}
            <Link to="/terms-of-service" className="font-semibold text-violet-600 hover:underline">
              {t.termsLink}
            </Link>
            {t.s8p1After}
          </p>
        </ProseSection>
      </div>

      <p className="mt-12 rounded-xl border border-slate-200 bg-white p-5 text-xs leading-5 text-slate-400">
        {t.disclaimer}
      </p>
    </PageShell>
  )
}

export default PrivacyPolicy
