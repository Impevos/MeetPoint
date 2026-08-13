import { Link } from 'react-router-dom'
import { PageHeader, PageShell, ProseSection } from './PageShell'
import { useLanguage } from '../i18n/LanguageContext'

function TermsOfService() {
  const { pages: p } = useLanguage()
  const t = p.terms

  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        intro={`${t.introBefore} ${t.lastUpdated}.`}
      />

      <div className="mt-12 space-y-8">
        <ProseSection heading={t.s1h}>
          <p>{t.s1p1}</p>
          <p>{t.s1p2}</p>
        </ProseSection>

        <ProseSection heading={t.s2h}>
          <p>{t.s2p1}</p>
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
          <p>{t.s6p1}</p>
        </ProseSection>

        <ProseSection heading={t.s7h}>
          <p>
            {t.s7p1Before}{' '}
            <Link to="/status" className="font-semibold text-violet-600 hover:underline">
              {t.statusLink}
            </Link>
            {t.s7p1After}
          </p>
        </ProseSection>

        <ProseSection heading={t.s8h}>
          <p>{t.s8p1}</p>
        </ProseSection>

        <ProseSection heading={t.s9h}>
          <p>
            {t.s9p1Before}{' '}
            <Link to="/help" className="font-semibold text-violet-600 hover:underline">
              {t.supportLink}
            </Link>
            {t.s9p1Mid}{' '}
            <Link to="/privacy-policy" className="font-semibold text-violet-600 hover:underline">
              {t.privacyLink}
            </Link>
            {t.s9p1After}
          </p>
        </ProseSection>
      </div>

      <p className="mt-12 rounded-xl border border-slate-200 bg-white p-5 text-xs leading-5 text-slate-400">
        {t.disclaimer}
      </p>
    </PageShell>
  )
}

export default TermsOfService
