import { useEffect, useState } from 'react'

export type Countdown = {
  days: number
  hours: number
  minutes: number
  seconds: number
  /** Başlangıç anı geçtiyse (ya da tarih okunamadıysa) true */
  ended: boolean
}

const ENDED: Countdown = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  ended: true,
}

function remainingUntil(target: number): Countdown {
  if (!Number.isFinite(target)) return ENDED

  const ms = target - Date.now()
  if (ms <= 0) return ENDED

  const total = Math.floor(ms / 1000)

  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    ended: false,
  }
}

/**
 * `startDate` ('YYYY-MM-DD') gününün yerel saatle başlangıcına geri sayar.
 *
 * Etkinliğin saati veride serbest metin ve kendi saat dilimini taşıyor
 * ('9:00 AM - 6:00 PM PST'), bu yüzden saate kadar değil güne kadar sayıyoruz.
 * Bunu ayrıştırmaya çalışmak, ziyaretçinin saat dilimine göre birkaç saat
 * kayan bir geri sayım üretirdi.
 */
export function useCountdown(startDate: string): Countdown {
  const target = new Date(`${startDate}T00:00:00`).getTime()

  const [value, setValue] = useState(() => remainingUntil(target))

  useEffect(() => {
    const current = remainingUntil(target)
    setValue(current)

    // Geçmiş etkinlik için saniyede bir yeniden render etmenin anlamı yok.
    if (current.ended) return

    const id = window.setInterval(() => {
      const next = remainingUntil(target)
      setValue(next)
      if (next.ended) window.clearInterval(id)
    }, 1000)

    return () => window.clearInterval(id)
  }, [target])

  return value
}
