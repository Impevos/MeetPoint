import { useEffect, useRef, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'

function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function DatePicker() {
  const [selected, setSelected] = useState<Date | undefined>(undefined)
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative w-full h-full" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        className="w-full h-full flex items-center text-left bg-transparent outline-none text-body-md font-body-md"
      >
        <span className={selected ? 'text-on-surface' : 'text-outline'}>{selected ? formatDate(selected) : 'Any date'}</span>
      </button>

      {open && (
        <div className="meetpoint-datepicker absolute z-30 top-full mt-2 left-0 bg-surface-lowest rounded-2xl shadow-modal border border-outline-variant p-2">
          <DayPicker
            mode="single"
            selected={selected}
            onSelect={(date) => {
              setSelected(date)
              setOpen(false)
            }}
            defaultMonth={selected}
          />
        </div>
      )}
    </div>
  )
}

export default DatePicker
