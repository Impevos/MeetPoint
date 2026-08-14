import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHeader, PageShell, ProseSection } from './PageShell'

function PrivacyPolicy() {
  const { t } = useTranslation()
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow={t('pages.legalEyebrow')}
        title={t('legal.privacy.title')}
        intro={t('legal.privacy.intro', { date: t('pages.lastUpdated') })}
      />

      <div className="mt-12 space-y-8">
        <ProseSection heading={t('legal.privacy.h1')}>
          <p>
            <strong className="font-semibold text-slate-700">
              {t('legal.privacy.accountDetails')}
            </strong>{' '}
            When you sign up we store your email address and your password, and
            whether the account is an attendee or an organizer. If you fill in
            your name on your profile, we store that too. Passwords are handled
            by our authentication provider and are never stored in a readable
            form.
          </p>
          <p>
            <strong className="font-semibold text-slate-700">
              {t('legal.privacy.supportMessages')}
            </strong>{' '}
            When you write to us through the support form we store the name,
            email address, topic, and message you submitted, so we can reply and
            keep track of what has been answered.
          </p>
          <p>
            <strong className="font-semibold text-slate-700">
              {t('legal.privacy.sessionData')}
            </strong>{' '}
            Your browser keeps a sign-in token so you are not asked to log in on
            every page. It is cleared when you sign out.
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.privacy.h2')}>
          <p>
            <strong className="font-semibold text-slate-700">
              {t('legal.privacy.cardNever')}
            </strong>{' '}
            The checkout form exists to demonstrate the flow — nothing is
            charged, and what you type into it never leaves your browser.
          </p>
          <p>
            {t('legal.privacy.p2a')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.privacy.h3')}>
          <p>
            {t('legal.privacy.p3a')}
          </p>
          <p>
            {t('legal.privacy.p3b')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.privacy.h4')}>
          <p>
            {t('legal.privacy.p4a')}
          </p>
          <p>
            {t('legal.privacy.p4b')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.privacy.h5')}>
          <p>
            {t('legal.privacy.p5a')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.privacy.h6')}>
          <p>
            You can see and change your name from your{' '}
            <Link
              to="/dashboard"
              className="font-semibold text-violet-600 hover:underline"
            >
              {t('legal.profilePage')}
            </Link>
            , and reset your password from the same screen. For a copy of your
            data, or to have it deleted, write to us through the{' '}
            <Link
              to="/help"
              className="font-semibold text-violet-600 hover:underline"
            >
              {t('legal.supportForm')}
            </Link>
            .
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.privacy.h7')}>
          <p>
            {t('legal.privacy.p7a')}
          </p>
        </ProseSection>

        <ProseSection heading={t('legal.privacy.h8')}>
          <p>
            Questions about your data go through the{' '}
            <Link
              to="/help"
              className="font-semibold text-violet-600 hover:underline"
            >
              {t('legal.supportForm')}
            </Link>
            . The rules for using the platform are in the{' '}
            <Link
              to="/terms-of-service"
              className="font-semibold text-violet-600 hover:underline"
            >
              {t('legal.termsOfService')}
            </Link>
            .
          </p>
        </ProseSection>
      </div>

      <p className="mt-12 rounded-xl border border-slate-200 bg-white p-5 text-xs leading-5 text-slate-400">
        {t('legal.disclaimerPrivacy')}
      </p>
    </PageShell>
  )
}

export default PrivacyPolicy
