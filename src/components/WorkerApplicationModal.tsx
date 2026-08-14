import { useEffect, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import type { Session } from '@supabase/supabase-js'

import { supabase } from '../lib/supabase'

const FIELD = `
  h-11
  w-full
  rounded-xl
  border
  border-slate-200
  bg-white
  px-3.5
  text-sm
  text-slate-900
  placeholder:text-slate-400
  outline-none
  transition-all
  duration-300
  focus:border-violet-600
  focus:ring-4
  focus:ring-violet-600/10
`

const LABEL = 'mb-1.5 block text-sm font-semibold text-slate-900'

const EXPERIENCE_MIN = 20

/**
 * Worker başvuru formu. Kayıt `Pending` olarak açılıyor; worker hesabı ancak
 * admin onayladıktan sonra oluşuyor (bkz. 0013_worker_applications.sql).
 */
function WorkerApplicationModal({
  session,
  onClose,
  onSubmitted,
}: {
  session: Session
  onClose: () => void
  onSubmitted: () => void
}) {
  const accountEmail = session.user.email ?? ''
  const metadataName = (session.user.user_metadata?.full_name as string | undefined) ?? ''

  const [fullName, setFullName] = useState(metadataName || accountEmail.split('@')[0])
  const [email, setEmail] = useState(accountEmail)
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [experience, setExperience] = useState('')
  const [availability, setAvailability] = useState('')

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  // Diyalog açıkken arkadaki sayfa kaymasın.
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError('')

    if (experience.trim().length < EXPERIENCE_MIN) {
      setError(`Please write at least ${EXPERIENCE_MIN} characters so the team has something to review.`)
      return
    }

    setBusy(true)

    const { error: insertError } = await supabase.from('worker_applications').insert({
      user_id: session.user.id,
      full_name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || null,
      city: city.trim() || null,
      experience: experience.trim(),
      availability: availability.trim() || null,
    })

    setBusy(false)

    if (insertError) {
      // Kısıtları kullanıcının anlayacağı dile çeviriyoruz; ham Postgres
      // mesajı ("new row violates row-level security policy") burada işe yaramaz.
      if (insertError.code === '23505') {
        setError('You already have an application waiting for review.')
      } else if (insertError.code === '42501') {
        setError('Worker applications are closed right now, or this account is already a worker.')
      } else {
        setError(insertError.message)
      }
      return
    }

    onSubmitted()
  }

  // `document.body`'ye portal ediliyor. Düğme navbar'ın içinde ve o header'da
  // `backdrop-blur-xl` var; `backdrop-filter` sabit konumlu (fixed) alt
  // öğeler için containing block yarattığından, burada doğrudan çizilirse
  // diyalog viewport'a değil header kutusuna (~68px) göre konumlanır ve
  // header'ın z-50 stacking context'i içine hapsolur.
  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/40 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Worker application"
        onClick={(event) => event.stopPropagation()}
        className="max-h-full w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-[0_24px_70px_rgba(60,45,120,0.25)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-gradient-to-br from-violet-50 to-blue-50 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">Apply to become a worker</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Workers check attendees in at the door. An admin reviews every application.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/70 hover:text-slate-600"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4 px-6 py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="wa-name" className={LABEL}>
                Full name
              </label>
              <input
                id="wa-name"
                className={FIELD}
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                required
                maxLength={120}
              />
            </div>

            <div>
              <label htmlFor="wa-email" className={LABEL}>
                Contact email
              </label>
              <input
                id="wa-email"
                type="email"
                className={FIELD}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="wa-phone" className={LABEL}>
                Phone <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                id="wa-phone"
                className={FIELD}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+90 555 000 00 00"
                maxLength={32}
              />
            </div>

            <div>
              <label htmlFor="wa-city" className={LABEL}>
                City <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                id="wa-city"
                className={FIELD}
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="Istanbul"
                maxLength={120}
              />
            </div>
          </div>

          <div>
            <label htmlFor="wa-experience" className={LABEL}>
              Why do you want to join, and what relevant experience do you have?
            </label>
            <textarea
              id="wa-experience"
              rows={4}
              className={`${FIELD} h-auto resize-y py-2.5`}
              value={experience}
              onChange={(event) => setExperience(event.target.value)}
              required
              maxLength={2000}
              placeholder="Tell us about any event, hospitality, or front-desk experience — and what draws you to this."
            />
            <p className="mt-1 text-xs text-slate-400">
              {experience.trim().length}/{EXPERIENCE_MIN} characters minimum
            </p>
          </div>

          <div>
            <label htmlFor="wa-availability" className={LABEL}>
              When are you usually available? <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="wa-availability"
              className={FIELD}
              value={availability}
              onChange={(event) => setAvailability(event.target.value)}
              placeholder="Weekends and weekday evenings"
              maxLength={500}
            />
          </div>

          {error && (
            <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <span className="material-symbols-outlined mt-0.5 text-[19px] text-red-500">error</span>
              <p className="text-sm leading-5 text-red-600">{error}</p>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={busy}
              className="
                inline-flex
                items-center
                gap-1.5
                rounded-xl
                bg-violet-600
                px-5
                py-2.5
                text-sm
                font-bold
                text-white
                shadow-sm
                transition-all
                duration-300
                hover:bg-violet-700
                hover:shadow-lg
                hover:shadow-violet-500/20
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {busy && <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>}
              {busy ? 'Sending…' : 'Submit application'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  )
}

export default WorkerApplicationModal
