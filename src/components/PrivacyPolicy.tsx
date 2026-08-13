import { Link } from 'react-router-dom'
import { PageHeader, PageShell, ProseSection } from './PageShell'

const LAST_UPDATED = 'August 2026'

function PrivacyPolicy() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        intro={`What MeetPoint collects, why it collects it, and what it does not collect. Last updated ${LAST_UPDATED}.`}
      />

      <div className="mt-12 space-y-8">
        <ProseSection heading="1. What we collect">
          <p>
            <strong className="font-semibold text-slate-700">
              Account details.
            </strong>{' '}
            When you sign up we store your email address and your password, and
            whether the account is an attendee or an organizer. If you fill in
            your name on your profile, we store that too. Passwords are handled
            by our authentication provider and are never stored in a readable
            form.
          </p>
          <p>
            <strong className="font-semibold text-slate-700">
              Support messages.
            </strong>{' '}
            When you write to us through the support form we store the name,
            email address, topic, and message you submitted, so we can reply and
            keep track of what has been answered.
          </p>
          <p>
            <strong className="font-semibold text-slate-700">
              Session data.
            </strong>{' '}
            Your browser keeps a sign-in token so you are not asked to log in on
            every page. It is cleared when you sign out.
          </p>
        </ProseSection>

        <ProseSection heading="2. What we do not collect">
          <p>
            <strong className="font-semibold text-slate-700">
              Card details are never stored.
            </strong>{' '}
            The checkout form exists to demonstrate the flow — nothing is
            charged, and what you type into it never leaves your browser.
          </p>
          <p>
            We do not use advertising trackers, we do not build profiles for
            advertisers, and we do not sell anything about you to anyone.
          </p>
        </ProseSection>

        <ProseSection heading="3. Why we hold it">
          <p>
            Account details exist so you can sign in, so your bookings can be
            tied to you, and so organizers know how many people are coming.
            Support messages exist so someone can actually answer you.
          </p>
          <p>
            We do not use your data for anything you would not expect from those
            two purposes.
          </p>
        </ProseSection>

        <ProseSection heading="4. Who else sees it">
          <p>
            Two services process data on our behalf: our hosting and
            authentication provider, which stores accounts and support messages,
            and an email provider, which delivers support replies. They act on
            our instructions and for no other purpose.
          </p>
          <p>
            Organizers see the attendee information needed to run their event —
            who is on the list and who has checked in. They do not get your
            password or your account settings.
          </p>
        </ProseSection>

        <ProseSection heading="5. How long we keep it">
          <p>
            Account details are kept while your account exists. Support messages
            are kept while they are useful for answering follow-up questions.
            Ask us to delete your account and we remove your details, other than
            anything we are required to retain.
          </p>
        </ProseSection>

        <ProseSection heading="6. Your choices">
          <p>
            You can see and change your name from your{' '}
            <Link
              to="/dashboard"
              className="font-semibold text-violet-600 hover:underline"
            >
              profile page
            </Link>
            , and reset your password from the same screen. For a copy of your
            data, or to have it deleted, write to us through the{' '}
            <Link
              to="/help"
              className="font-semibold text-violet-600 hover:underline"
            >
              support form
            </Link>
            .
          </p>
        </ProseSection>

        <ProseSection heading="7. Changes to this policy">
          <p>
            If what we collect changes, this page changes with it and the date
            at the top is updated.
          </p>
        </ProseSection>

        <ProseSection heading="8. Getting in touch">
          <p>
            Questions about your data go through the{' '}
            <Link
              to="/help"
              className="font-semibold text-violet-600 hover:underline"
            >
              support form
            </Link>
            . The rules for using the platform are in the{' '}
            <Link
              to="/terms-of-service"
              className="font-semibold text-violet-600 hover:underline"
            >
              terms of service
            </Link>
            .
          </p>
        </ProseSection>
      </div>

      <p className="mt-12 rounded-xl border border-slate-200 bg-white p-5 text-xs leading-5 text-slate-400">
        MeetPoint is a student project built for coursework. This page describes
        what the application actually does today, but it is a plain-language
        template rather than legal advice — it would need review before the
        platform handled real personal data.
      </p>
    </PageShell>
  )
}

export default PrivacyPolicy
