import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Session } from '@supabase/supabase-js'

import { useWorkerApplication, useWorkerApplicationsOpen } from '../hooks/useWorkerApplication'
import WorkerApplicationModal from './WorkerApplicationModal'

/**
 * Navbar'daki worker başvuru girişi.
 *
 * Tek tıkla worker olma yolu kaldırıldı (bkz. 0013_worker_applications.sql):
 * kullanıcı form dolduruyor, admin onaylayınca worker kaydı açılıyor. Bu
 * yüzden düğmenin üç hâli var — başvurabilir, incelemede, tekrar başvurabilir.
 *
 * Admin başvuruları kapattıysa düğme hiç çizilmiyor; ama bekleyen başvurusu
 * olan kullanıcı durumunu yine de görüyor, yoksa kapanma anında başvurusu
 * ortadan kaybolmuş gibi görünürdü.
 */
function BecomeWorkerButton({
  session,
  variant,
  onDone,
}: {
  session: Session
  variant: 'desktop' | 'mobile'
  onDone?: () => void
}) {
  const { t } = useTranslation()
  const [formOpen, setFormOpen] = useState(false)
  const applicationsOpen = useWorkerApplicationsOpen()
  const { application, refresh } = useWorkerApplication(session.user.id)

  // Ayar ve başvuru durumu gelene kadar hiçbir şey çizilmiyor: kapalıyken
  // düğmenin bir an görünüp kaybolmasını önlüyor.
  if (applicationsOpen === undefined || application === undefined) return null

  // Onaylanmışsa kullanıcı zaten worker; navbar worker menüsünü gösteriyor.
  if (application?.status === 'Approved') return null

  const pending = application?.status === 'Pending'

  if (!pending && !applicationsOpen) return null

  const rejected = application?.status === 'Rejected'
  const label = pending
    ? t('workerApplication.underReview')
    : rejected
      ? t('workerApplication.applyAgain')
      : t('workerApplication.become')
  const icon = pending ? 'hourglass_top' : 'badge'

  function openForm() {
    setFormOpen(true)
  }

  function handleSubmitted() {
    setFormOpen(false)
    refresh()
    onDone?.()
  }

  const modal = formOpen ? (
    <WorkerApplicationModal
      session={session}
      onClose={() => setFormOpen(false)}
      onSubmitted={handleSubmitted}
    />
  ) : null

  if (variant === 'mobile') {
    return (
      <>
        <div className="mt-1">
          <button
            type="button"
            onClick={openForm}
            disabled={pending}
            className="
              flex
              w-full
              items-center
              gap-3
              rounded-xl
              px-4
              py-3
              text-left
              text-sm
              font-semibold
              text-slate-600
              transition-all
              hover:bg-violet-50
              hover:text-violet-700
              disabled:cursor-default
              disabled:text-slate-400
              disabled:hover:bg-transparent
            "
          >
            <span className="material-symbols-outlined text-[20px]">{icon}</span>
            {label}
          </button>

          {rejected && application?.review_note && (
            <p className="px-4 pb-1 text-xs text-slate-400">
              {t('workerApplication.lastTime', { note: application.review_note })}
            </p>
          )}
        </div>

        {modal}
      </>
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={openForm}
        disabled={pending}
        title={
          rejected && application?.review_note
            ? t('workerApplication.lastTime', { note: application.review_note })
            : undefined
        }
        className={`
          inline-flex
          h-10
          items-center
          gap-1.5
          rounded-full
          border
          px-4
          text-sm
          font-bold
          transition-all
          duration-300
          ${
            pending
              ? 'cursor-default border-slate-200 bg-slate-50 text-slate-500'
              : 'border-violet-200 bg-violet-50 text-violet-700 hover:-translate-y-0.5 hover:bg-violet-100 hover:shadow-md hover:shadow-violet-500/15'
          }
        `}
      >
        <span className="material-symbols-outlined text-[18px]">{icon}</span>
        <span>{label}</span>
      </button>

      {modal}
    </>
  )
}

export default BecomeWorkerButton
