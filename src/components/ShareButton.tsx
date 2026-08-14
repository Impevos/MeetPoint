import { useTranslation } from 'react-i18next'
import { useEffect, useRef, useState } from 'react'

type ShareButtonProps = {
  title: string
  text: string
  /** Varsayılan olarak bulunulan sayfanın adresi paylaşılır */
  url?: string
  className?: string
}

type Status = 'idle' | 'copied' | 'error'

/** Pano API'si güvenli bağlam istiyor; onun kapalı olduğu durumlar için son çare. */
function legacyCopy(value: string) {
  const field = document.createElement('textarea')
  field.value = value
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'

  document.body.appendChild(field)
  field.select()

  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    document.body.removeChild(field)
  }
}

async function copyToClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return true
    } catch {
      // İzin reddedilmiş olabilir — aşağıdaki yönteme düşüyoruz.
    }
  }

  return legacyCopy(value)
}

export default function ShareButton({
  title,
  text,
  url,
  className = '',
}: ShareButtonProps) {
  const { t } = useTranslation()
  const [status, setStatus] = useState<Status>('idle')
  const resetTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(resetTimer.current)
  }, [])

  function flash(next: Status) {
    setStatus(next)
    window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setStatus('idle'), 2500)
  }

  async function handleShare() {
    const shareUrl = url ?? window.location.href

    // Mobilde sistemin kendi paylaşım sayfası açılır, masaüstünde link kopyalanır.
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl })
        return
      } catch (shareError) {
        // Kullanıcı paylaşım sayfasını kapattıysa bu bir hata değil, sessizce çık.
        if (
          shareError instanceof DOMException &&
          shareError.name === 'AbortError'
        ) {
          return
        }
        // Diğer hatalarda (ör. izin verilmeyen bağlam) kopyalamaya düşüyoruz.
      }
    }

    flash((await copyToClipboard(shareUrl)) ? 'copied' : 'error')
  }

  const label =
    status === 'copied'
      ? t('events.share.copied')
      : status === 'error'
        ? t('events.share.failed')
        : t('events.share.share')

  const icon =
    status === 'copied'
      ? 'check'
      : status === 'error'
        ? 'error'
        : 'ios_share'

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`${t('events.share.share')} ${title}`}
      className={`
        group
        inline-flex
        items-center
        gap-1.5
        rounded-full
        border
        border-slate-200
        bg-white
        px-4
        py-2
        text-sm
        font-semibold
        text-slate-600
        transition-all
        duration-300
        hover:border-violet-200
        hover:bg-violet-50
        hover:text-violet-600
        ${status === 'error' ? 'border-red-200 text-red-600' : ''}
        ${className}
      `}
    >
      <span
        className="
          material-symbols-outlined
          text-[18px]
          transition-transform
          duration-300
          group-hover:-translate-y-0.5
        "
      >
        {icon}
      </span>

      {label}

      {/* Durum değişimi ekran okuyucuya da bildirilsin */}
      <span aria-live="polite" className="sr-only">
        {status === 'copied' ? t('events.share.copiedAria') : ''}
        {status === 'error' ? t('events.share.failedAria') : ''}
      </span>
    </button>
  )
}
