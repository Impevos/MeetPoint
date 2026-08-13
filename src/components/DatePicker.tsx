import { useEffect, useRef, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { useLanguage } from '../i18n/LanguageContext'
import type { Lang } from '../i18n/messages'

type DatePickerProps = {
  selected?: Date
  onSelect: (date: Date | undefined) => void
}

function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function DatePicker({
  selected,
  onSelect,
}: DatePickerProps) {
  const { lang, app: t } = useLanguage()
  const [open, setOpen] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  function handleSelect(date: Date | undefined) {
    onSelect(date)
    setOpen(false)
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full"
    >
      {/* DATE INPUT */}
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="
          flex
          h-full
          w-full
          items-center
          bg-transparent
          text-left
          font-body-md
          text-body-md
          outline-none
        "
      >
        <span
          className={
            selected
              ? 'text-on-surface'
              : 'text-outline'
          }
        >
          {selected ? formatDate(selected, lang) : t.event.anyDate}
        </span>

        <span
          className="
            material-symbols-outlined
            ml-auto
            text-[18px]
            text-outline
          "
        >
          {open ? 'expand_less' : 'expand_more'}
        </span>
      </button>

      {/* CALENDAR */}
      {open && (
        <div
          className="
            meetpoint-datepicker
            absolute
            left-0
            top-full
            z-[9999]
            mt-2
            w-[232px]
            rounded-2xl
            border
            border-outline-variant
            bg-surface-lowest
            p-2
            shadow-modal
          "
        >
          <DayPicker
            mode="single"
            selected={selected}
            onSelect={handleSelect}
            defaultMonth={selected ?? today}
            disabled={{
              before: today,
            }}
            showOutsideDays={false}
            className="!m-0 !w-full !p-0"
            style={
              {
                '--rdp-day-width': '29px',
                '--rdp-day-height': '30px',
                '--rdp-day_button-width': '27px',
                '--rdp-day_button-height': '27px',
              } as React.CSSProperties
            }
            styles={{
              months: {
                width: '100%',
                margin: 0,
              },

              month: {
                width: '100%',
                margin: 0,
              },

              month_grid: {
                width: '100%',
                margin: 0,
                borderCollapse: 'collapse',
              },

              weekdays: {
                width: '100%',
              },

              weekday: {
                width: '29px',
                padding: '3px 0',
                fontSize: '10px',
                fontWeight: 600,
                textAlign: 'center',
              },

              week: {
                width: '100%',
                height: '27px',
              },

              day: {
                width: '29px',
                height: '27px',
                padding: 0,
                textAlign: 'center',
              },

              day_button: {
                width: '27px',
                height: '27px',
                padding: 0,
                margin: '0 auto',
                fontSize: '11px',
              },

              caption_label: {
                fontSize: '13px',
                fontWeight: 700,
              },

              button_previous: {
                width: '24px',
                height: '24px',
                padding: 0,
              },

              button_next: {
                width: '24px',
                height: '24px',
                padding: 0,
              },
            }}
          />
        </div>
      )}
    </div>
  )
}

export default DatePicker