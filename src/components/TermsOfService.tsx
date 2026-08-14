import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHeader, PageShell, ProseSection } from './PageShell'

function TermsOfService() {
  const { t } = useTranslation()
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow={t('pages.legalEyebrow')}
        title={t('legal.terms.title')}
        intro={t('legal.terms.intro', { date: t('pages.lastUpdated') })}
      />

      <div className="mt-12 space-y-8">
        <ProseSection heading={t('legal.terms.h1')}>
          <p>
            {t('legal.terms.p1a')}
          </p>
          <p>
            {t('legal.terms.p1b')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.terms.h2')}>
          <p>
            {t('legal.terms.p2a')}
          </p>
          <p>
            {t('legal.terms.p2b')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.terms.h3')}>
          <p>
            {t('legal.terms.p3a')}
          </p>
          <p>
            {t('legal.terms.p3b')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.terms.h4')}>
          <p>
            {t('legal.terms.p4a')}
          </p>
          <p>
            {t('legal.terms.p4b')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.terms.h5')}>
          <p>
            {t('legal.terms.p5a')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.terms.h6')}>
          <p>
            {t('legal.terms.p6a')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.terms.h7')}>
          <p>
            {t('legal.terms.p7a')}
            <Link
              to="/status"
              className="font-semibold text-violet-600 hover:underline"
            >
              {t('legal.statusPage')}
            </Link>
            .
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.terms.h8')}>
          <p>
            {t('legal.terms.p8a')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.terms.h9')}>
          <p>
            {t('legal.terms.p9a')}
            <Link
              to="/help"
              className="font-semibold text-violet-600 hover:underline"
            >
              {t('legal.supportForm')}
            </Link>
            {t('legal.terms.p9b')}
            <Link
              to="/privacy-policy"
              className="font-semibold text-violet-600 hover:underline"
            >
              {t('legal.privacyPolicy')}
            </Link>
            .
          </p>
        </ProseSection>
      </div>

      <p className="mt-12 rounded-xl border border-slate-200 bg-white p-5 text-xs leading-5 text-slate-400">
        {t('legal.disclaimerTerms')}
      </p>
    </PageShell>
  )
}

export default TermsOfService
