import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { getEventById } from '../data/events'
import {
  formatIsoDate,
  getAssignedDatesForWorker,
  parseIsoDate,
  type WorkerAccount,
} from '../data/workers'

function WorkerCalendar({
  worker,
  onToggleUnavailable,
}: {
  worker: WorkerAccount
  onToggleUnavailable: (isoDate: string) => void
}) {
  const assignedDates = getAssignedDatesForWorker(worker).map(parseIsoDate)
  const unavailableDates = worker.unavailableDates.map(parseIsoDate)

  return (
    <div className="meetpoint-datepicker">
      <DayPicker
        mode="single"
        selected={undefined}
        defaultMonth={assignedDates[0] ?? new Date()}
        modifiers={{ assigned: assignedDates, unavailable: unavailableDates }}
        modifiersClassNames={{
          assigned: 'rdp-day-assigned',
          unavailable: 'rdp-day-unavailable',
        }}
        disabled={assignedDates}
        onDayClick={(day, modifiers) => {
          if (modifiers.assigned) return
          onToggleUnavailable(formatIsoDate(day))
        }}
      />
      <div className="flex flex-wrap gap-stack-md mt-stack-sm px-2 pb-2">
        <span className="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <span className="w-3 h-3 rounded-full bg-primary" /> Assigned to an event
        </span>
        <span className="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <span className="w-3 h-3 rounded-full bg-error" /> Marked unavailable
        </span>
      </div>
      {getAssignedDatesForWorker(worker).length > 0 && (
        <div className="px-2 pb-2 font-body-sm text-body-sm text-on-surface-variant">
          Assigned days can't be marked unavailable — unassign the event first.
        </div>
      )}
      <div className="px-2 pb-2">
        {worker.assignedEventIds.map((eventId) => {
          const event = getEventById(eventId)
          if (!event) return null
          return (
            <p key={eventId} className="font-body-sm text-body-sm text-on-surface-variant">
              {event.date}: {event.title}
            </p>
          )
        })}
      </div>
    </div>
  )
}

export default WorkerCalendar
