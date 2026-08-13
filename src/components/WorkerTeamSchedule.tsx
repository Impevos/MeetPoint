import { useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { getEventById, type EventItem } from '../data/events'
import { WORKERS, formatIsoDate, type WorkerAccount } from '../data/workers'

function addDays(date: Date, amount: number) {
  const next = new Date(date)
  next.setDate(date.getDate() + amount)
  return next
}

function startOfWeek(date: Date) {
  const day = date.getDay()
  const diff = day === 0 ? -6 : 1 - day
  const monday = addDays(date, diff)
  monday.setHours(0, 0, 0, 0)
  return monday
}

function eventsByDate(worker: WorkerAccount) {
  const map = new Map<string, EventItem>()
  worker.assignedEventIds.forEach((id) => {
    const event = getEventById(id)
    if (event) map.set(event.startDate, event)
  })
  return map
}

function WorkerTeamSchedule({
  worker,
  localUnavailable,
  onToggleUnavailable,
}: {
  worker: WorkerAccount
  localUnavailable: Set<string>
  onToggleUnavailable: (isoDate: string) => void
}) {
  const { lang, worker: t } = useLanguage()
  const locale = lang === 'tr' ? 'tr-TR' : 'en-US'
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()))
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)), [weekStart])

  const staff = useMemo(() => {
    const active = WORKERS.filter((w) => w.status === 'Active')
    return [worker, ...active.filter((w) => w.id !== worker.id)]
  }, [worker])

  const weekLabel = `${weekStart.toLocaleDateString(locale, { month: 'short', day: 'numeric' })} – ${addDays(
    weekStart,
    6,
  ).toLocaleDateString(locale, { month: 'short', day: 'numeric' })}`

  return (
    <div className="bg-white border border-outline-variant rounded-2xl shadow-sm overflow-hidden">
      <div className="p-stack-lg border-b border-outline-variant flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface">{t.schedule.title}</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{weekLabel}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setWeekStart((d) => addDays(d, -7))}
            aria-label={t.schedule.previousWeek}
            className="w-9 h-9 rounded-lg border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={() => setWeekStart(startOfWeek(new Date()))}
            className="px-3 h-9 rounded-lg border border-outline-variant font-label-sm text-label-sm text-on-surface hover:bg-surface-variant transition-colors"
          >
            {t.schedule.today}
          </button>
          <button
            type="button"
            onClick={() => setWeekStart((d) => addDays(d, 7))}
            aria-label={t.schedule.nextWeek}
            className="w-9 h-9 rounded-lg border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse">
          <thead>
            <tr>
              <th className="text-left px-stack-md py-2 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider border-b border-outline-variant w-40">
                {t.schedule.staff}
              </th>
              {days.map((day) => (
                <th
                  key={day.toISOString()}
                  className="px-2 py-2 font-label-sm text-label-sm text-on-surface-variant border-b border-outline-variant text-center"
                >
                  {day.toLocaleDateString(locale, { weekday: 'short' })}
                  <br />
                  <span className="text-on-surface font-bold">{day.getDate()}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => {
              const isYou = member.id === worker.id
              const dateMap = eventsByDate(member)
              return (
                <tr key={member.id} className="border-b border-outline-variant last:border-b-0">
                  <td className="px-stack-md py-2 align-top">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-surface-variant flex items-center justify-center text-primary font-bold font-label-sm text-label-sm shrink-0">
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface truncate">{isYou ? t.schedule.you : member.name}</span>
                    </div>
                  </td>
                  {days.map((day) => {
                    const iso = formatIsoDate(day)
                    const event = dateMap.get(iso)
                    const unavailable = isYou ? localUnavailable.has(iso) : member.unavailableDates.includes(iso)
                    return (
                      <td key={iso} className="p-1.5 align-top">
                        {event ? (
                          <div className="rounded-lg bg-primary/10 border border-primary/20 px-2 py-1.5 text-left" title={event.title}>
                            <p className="font-label-sm text-label-sm text-primary font-semibold truncate">{event.title}</p>
                          </div>
                        ) : unavailable ? (
                          <button
                            type="button"
                            disabled={!isYou}
                            onClick={() => isYou && onToggleUnavailable(iso)}
                            className="w-full rounded-lg bg-surface-variant px-2 py-1.5 text-left disabled:cursor-default"
                          >
                            <p className="font-label-sm text-label-sm text-on-surface-variant">{t.schedule.unavailable}</p>
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={!isYou}
                            onClick={() => isYou && onToggleUnavailable(iso)}
                            className={`w-full h-10 rounded-lg border border-dashed transition-colors ${
                              isYou
                                ? 'border-outline-variant hover:border-primary/40 hover:bg-surface-container-low cursor-pointer'
                                : 'border-transparent cursor-default'
                            }`}
                          />
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="px-stack-lg py-3 border-t border-outline-variant flex flex-wrap items-center gap-stack-md">
        <span className="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <span className="w-3 h-3 rounded-lg bg-primary/20 border border-primary/30" /> {t.schedule.legendAssigned}
        </span>
        <span className="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <span className="w-3 h-3 rounded-lg bg-surface-variant border border-outline-variant" /> {t.schedule.legendUnavailable}
        </span>
        <span className="font-body-sm text-body-sm text-on-surface-variant">{t.schedule.legendHint}</span>
      </div>
    </div>
  )
}

export default WorkerTeamSchedule
