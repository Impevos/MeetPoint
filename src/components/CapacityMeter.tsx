import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { getCapacityInfo, type EventItem } from '../data/events'

type CapacityMeterProps = {
  event: EventItem
  /**
   * 'compact' kartlar için tek satırlık ince bir çubuk,
   * 'full' detay sayfasındaki kenar çubuğu için sayıları da gösterir.
   */
  variant?: 'compact' | 'full'
}

function toneFor(isFull: boolean, almostFull: boolean) {
  if (isFull) return { bar: 'bg-red-500', text: 'text-red-600' }
  if (almostFull) return { bar: 'bg-orange-500', text: 'text-orange-600' }
  return { bar: 'bg-violet-600', text: 'text-slate-500' }
}

function spotsLabel(spotsLeft: number) {
  return `${spotsLeft} ${spotsLeft === 1 ? 'spot' : 'spots'} left`
}

export default function CapacityMeter({
  event,
  variant = 'compact',
}: CapacityMeterProps) {
  const { t } = useTranslation()
  const { spotsLeft, filledPercent, isFull, almostFull } =
    getCapacityInfo(event)

  const tone = toneFor(isFull, almostFull)

  const status = isFull ? t('misc.soldOut') : spotsLabel(spotsLeft)

  const bar = (
    <div
      className={`
        w-full
        overflow-hidden
        rounded-full
        bg-slate-100
        ${variant === 'full' ? 'h-2' : 'h-1.5'}
      `}
      role="progressbar"
      aria-valuenow={filledPercent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${event.title} capacity: ${filledPercent}% full, ${status}`}
    >
      {/*
        Kartı saran `motion.article` zaten görünür olunca beliriyor; çubuğun
        ayrıca kendi görünürlüğünü beklemesine gerek yok. Detay sayfasındaki
        çubuk da bu bileşene taşınmadan önce `animate` kullanıyordu.
      */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${filledPercent}%` }}
        transition={{
          delay: 0.35,
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`h-full rounded-full ${tone.bar}`}
      />
    </div>
  )

  if (variant === 'compact') {
    return (
      <div className="w-full">
        <div
          className="
            mb-1.5
            flex
            items-center
            justify-between
            gap-3
            text-[11px]
            font-semibold
          "
        >
          <span className="text-slate-400">
            {filledPercent}% full
          </span>

          <span className={tone.text}>
            {status}
          </span>
        </div>

        {bar}
      </div>
    )
  }

  return (
    <div>
      <div
        className="
          flex
          items-center
          justify-between
          text-xs
          font-medium
          text-slate-500
        "
      >
        <span>
          {event.attendees} of {event.capacity} joined
        </span>

        <span className="font-bold text-slate-700">
          {filledPercent}%
        </span>
      </div>

      <div className="mt-3">
        {bar}
      </div>

      <div className="mt-3">
        <span className={`text-xs font-semibold ${tone.text}`}>
          {isFull ? t('misc.limitReached') : status}
        </span>
      </div>
    </div>
  )
}
