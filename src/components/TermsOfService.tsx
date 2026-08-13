import { Link } from 'react-router-dom'
import { PageHeader, PageShell, ProseSection } from './PageShell'

const LAST_UPDATED = 'August 2026'

function TermsOfService() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        intro={`These terms cover how MeetPoint may be used, by both the people attending events and the people organizing them. Last updated ${LAST_UPDATED}.`}
      />

      <div className="mt-12 space-y-8">
        <ProseSection heading="1. Using MeetPoint">
          <p>
            MeetPoint is a platform for discovering, listing, and attending
            events. Browsing events does not require an account; booking a
            ticket or organizing an event does.
          </p>
          <p>
            You are responsible for what happens under your account, including
            keeping your password to yourself. Tell us if you think someone else
            has access to it.
          </p>
        </ProseSection>

        <ProseSection heading="2. Organizers">
          <p>
            Organizers are responsible for their own events: the description,
            the date, the venue, the capacity, and actually running the thing.
            MeetPoint provides the listing and ticketing tools — it is not the
            organizer of the events listed on it and does not host them.
          </p>
          <p>
            Event information must be accurate. Listings that misrepresent what
            an attendee is buying may be removed.
          </p>
        </ProseSection>

        <ProseSection heading="3. Tickets and entry">
          <p>
            A ticket grants entry to one person for the event it was issued for.
            Tickets are checked at the door and each one can be used once.
          </p>
          <p>
            Events have a capacity limit. Once an event is full, no further
            tickets are issued for it.
          </p>
        </ProseSection>

        <ProseSection heading="4. Cancellations and refunds">
          <p>
            Attendees may cancel a booking at any time before the event starts.
          </p>
          <p>
            If an organizer cancels or materially changes an event — a different
            date, a different city — attendees are entitled to a refund of what
            they paid for that ticket.
          </p>
        </ProseSection>

        <ProseSection heading="5. What you may not do">
          <p>
            Do not use MeetPoint to list events that are illegal or that you
            have no right to run, to resell tickets outside the platform, to
            scrape or bulk-download other people's data, or to attempt to reach
            parts of the platform that are not yours — other people's accounts,
            the admin console, or staff tools.
          </p>
        </ProseSection>

        <ProseSection heading="6. Suspension">
          <p>
            Accounts that break these terms may be suspended. Where it is
            reasonable to do so, we will say why and give you a chance to
            respond first.
          </p>
        </ProseSection>

        <ProseSection heading="7. Availability">
          <p>
            We aim to keep MeetPoint available and working, but we do not
            promise it will never be down. Planned and unplanned interruptions
            are reported on{' '}
            <Link
              to="/status"
              className="font-semibold text-violet-600 hover:underline"
            >
              the status page
            </Link>
            .
          </p>
        </ProseSection>

        <ProseSection heading="8. Changes to these terms">
          <p>
            These terms may change as the platform changes. When they do, the
            date at the top of this page is updated. Continuing to use MeetPoint
            after a change means the new terms apply.
          </p>
        </ProseSection>

        <ProseSection heading="9. Getting in touch">
          <p>
            Questions about these terms can go through the{' '}
            <Link
              to="/help"
              className="font-semibold text-violet-600 hover:underline"
            >
              support form
            </Link>
            . How your data is handled is covered separately in the{' '}
            <Link
              to="/privacy-policy"
              className="font-semibold text-violet-600 hover:underline"
            >
              privacy policy
            </Link>
            .
          </p>
        </ProseSection>
      </div>

      <p className="mt-12 rounded-xl border border-slate-200 bg-white p-5 text-xs leading-5 text-slate-400">
        MeetPoint is a student project built for coursework. This page is a
        plain-language template, not legal advice, and it has not been reviewed
        by a lawyer — it would need to be before the platform was used for real
        events.
      </p>
    </PageShell>
  )
}

export default TermsOfService
