import { motion } from 'motion/react'
import { useCountdown } from '../hooks/useCountdown'

type EventCountdownProps = {
  /** Etkinliğin ISO başlangıç tarihi ('YYYY-MM-DD') */
  startDate: string
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div
      className="
        flex
        flex-1
        flex-col
        items-center
        rounded-xl
        bg-white
        py-2
        shadow-sm
      "
    >
      <span
        className="
          text-lg
          font-bold
          leading-none
          tracking-tight
          text-slate-900
          tabular-nums
        "
      >
        {String(value).padStart(2, '0')}
      </span>

      <span
        className="
          mt-1
          text-[10px]
          font-semibold
          uppercase
          tracking-wider
          text-slate-400
        "
      >
        {label}
      </span>
    </div>
  )
}

export default function EventCountdown({
  startDate,
}: EventCountdownProps) {
  const { days, hours, minutes, seconds, ended } =
    useCountdown(startDate)

  if (ended) {
    return (
      <div
        className="
          flex
          items-center
          gap-2
          rounded-2xl
          bg-slate-50
          px-4
          py-3
          text-xs
          font-semibold
          text-slate-500
        "
      >
        <span className="material-symbols-outlined text-[18px]">
          event_busy
        </span>

        This event has already started
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="
        rounded-2xl
        bg-violet-50
        p-3
      "
    >
      <p
        className="
          mb-2
          flex
          items-center
          gap-1.5
          text-[10px]
          font-bold
          uppercase
          tracking-[0.15em]
          text-violet-600
        "
      >
        <span className="material-symbols-outlined text-[15px]">
          timer
        </span>

        Starts in
      </p>

      {/*
        Saniye her tick'te değişiyor; ekran okuyucunun bunu sürekli
        seslendirmemesi için blok aria-hidden, özet ayrı bir satırda veriliyor.
      */}
      <div className="flex items-stretch gap-2" aria-hidden="true">
        <Unit value={days} label="days" />
        <Unit value={hours} label="hrs" />
        <Unit value={minutes} label="min" />
        <Unit value={seconds} label="sec" />
      </div>

      <p className="sr-only">
        Starts in {days} days, {hours} hours and {minutes} minutes.
      </p>
    </motion.div>
  )
}
