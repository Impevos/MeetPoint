import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { supabase } from '../lib/supabase'

const TOPICS = ['Booking a ticket', 'Payments and refunds', 'Organizing an event', 'Account', 'Something else']

/** support_requests tablosu henüz oluşturulmadığında Postgres/PostgREST'in döndürdüğü kodlar */
const MISSING_TABLE_CODES = ['42P01', 'PGRST205']

type Status = 'idle' | 'sending' | 'sent' | 'error'

const FIELD_CLASS =
  'w-full h-12 px-4 rounded-lg bg-surface border border-outline-variant font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors'

function HelpCenter() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState(TOPICS[0])
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    const { error } = await supabase.from('support_requests').insert({
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    })

    if (error) {
      console.error('[HelpCenter] support_requests insert failed', { code: error.code, message: error.message })
      setStatus('error')
      setErrorMessage(
        MISSING_TABLE_CODES.includes(error.code)
          ? 'Support requests are not set up on this environment yet. Please email us directly in the meantime.'
          : 'We could not send your message. Please try again in a moment.',
      )
      return
    }

    setStatus('sent')
    setName('')
    setEmail('')
    setTopic(TOPICS[0])
    setMessage('')
  }

  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow flex flex-col items-center w-full">
        <section className="w-full relative flex flex-col items-center px-margin-mobile md:px-margin-desktop pt-stack-xl pb-stack-lg bg-surface-container-low overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-50" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-container-max w-full flex flex-col space-y-stack-xs">
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Help Center</h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Tell us what went wrong and we will get back to you by email.
            </p>
          </div>
        </section>

        <div className="w-full max-w-container-max px-margin-mobile md:px-margin-desktop py-stack-lg grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-gutter items-start">
          <aside className="w-full bg-surface-lowest border border-outline-variant rounded-2xl shadow-glow p-6 flex flex-col gap-stack-md">
            <div className="flex flex-col gap-stack-xs">
              <span className="font-label-md text-label-md text-on-surface">Before you write</span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Most questions about tickets, refunds, and payouts are already answered in our FAQ.
              </p>
              <Link className="font-label-md text-label-md text-primary hover:underline mt-stack-xs" to="/organizer-faq">
                Read the FAQ
              </Link>
            </div>
            <div className="flex flex-col gap-stack-xs border-t border-outline-variant/60 pt-stack-md">
              <span className="font-label-md text-label-md text-on-surface">Response time</span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                We reply within one business day. If your event starts in the next 24 hours, mention it in your message
                so we can prioritise it.
              </p>
            </div>
          </aside>

          <section className="bg-surface-lowest border border-outline-variant rounded-2xl shadow-glow p-6 md:p-8">
            {status === 'sent' ? (
              <div className="flex flex-col items-center text-center gap-stack-sm py-stack-xl">
                <span className="material-symbols-outlined text-[40px] text-primary">mark_email_read</span>
                <h2 className="font-headline-md text-headline-md text-on-surface">Message sent</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
                  Thanks for reaching out. A copy is on its way to your inbox and our team will reply within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-stack-sm px-6 h-12 border border-primary text-primary rounded-xl font-label-md text-label-md hover:bg-primary/5 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-stack-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                  <label className="flex flex-col gap-stack-xs">
                    <span className="font-label-md text-label-md text-on-surface">Your name</span>
                    <input
                      className={FIELD_CLASS}
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Jane Doe"
                    />
                  </label>
                  <label className="flex flex-col gap-stack-xs">
                    <span className="font-label-md text-label-md text-on-surface">Email address</span>
                    <input
                      className={FIELD_CLASS}
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="jane@example.com"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-stack-xs">
                  <span className="font-label-md text-label-md text-on-surface">What is this about?</span>
                  <select
                    className={FIELD_CLASS}
                    value={topic}
                    onChange={(event) => setTopic(event.target.value)}
                  >
                    {TOPICS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-stack-xs">
                  <span className="font-label-md text-label-md text-on-surface">Message</span>
                  <textarea
                    className={`${FIELD_CLASS} h-40 py-3 resize-y`}
                    required
                    minLength={20}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Include the event name and your booking reference if you have one."
                  />
                </label>

                {status === 'error' && (
                  <p className="flex items-start gap-2 font-body-sm text-body-sm text-error bg-error-container rounded-lg px-4 py-3">
                    <span className="material-symbols-outlined text-[18px] shrink-0">error</span>
                    {errorMessage}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center gap-stack-sm">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="px-6 h-12 bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? 'Sending...' : 'Send message'}
                  </button>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    We only use your address to reply to this request.
                  </span>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default HelpCenter
