import { useMemo, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { getEventById } from '../data/events'
import {
  findTicketByPnr,
  findTicketByQrPayload,
  getTicketsForEvent,
  qrPayloadFor,
  type AttendeeTicket,
} from '../data/checkins'
import type { WorkerAccount } from '../data/workers'
import { LogoMark } from './Logo'
import QrScanner from './QrScanner'
import WorkerTeamSchedule from './WorkerTeamSchedule'

type Tab = 'dashboard' | 'checkin' | 'calendar'

type CheckInResult =
  | { type: 'success'; ticket: AttendeeTicket }
  | { type: 'already'; ticket: AttendeeTicket }
  | { type: 'wrong-event'; ticket: AttendeeTicket }
  | { type: 'invalid'; input: string }

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'checkin', label: 'Check-In', icon: 'qr_code_scanner' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar_month' },
]

function ResultBanner({ result, eventTitle }: { result: CheckInResult; eventTitle: string }) {
  if (result.type === 'success') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
        <span className="material-symbols-outlined text-emerald-600 text-[28px]">check_circle</span>
        <div>
          <p className="font-label-md text-label-md text-emerald-800 font-bold">Checked in — {result.ticket.attendeeName}</p>
          <p className="font-body-sm text-body-sm text-emerald-700">PNR {result.ticket.pnr}</p>
        </div>
      </div>
    )
  }
  if (result.type === 'already') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-tertiary-container/10 border border-tertiary/30">
        <span className="material-symbols-outlined text-tertiary text-[28px]">warning</span>
        <div>
          <p className="font-label-md text-label-md text-on-surface font-bold">Already checked in — {result.ticket.attendeeName}</p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">PNR {result.ticket.pnr}</p>
        </div>
      </div>
    )
  }
  if (result.type === 'wrong-event') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-tertiary-container/10 border border-tertiary/30">
        <span className="material-symbols-outlined text-tertiary text-[28px]">event_busy</span>
        <div>
          <p className="font-label-md text-label-md text-on-surface font-bold">Wrong event — {result.ticket.attendeeName}</p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            This ticket is for a different event, not {eventTitle}.
          </p>
        </div>
      </div>
    )
  }
  return (
    <div className="flex items-center gap-3 p-4 rounded-xl bg-error-container/30 border border-error-container">
      <span className="material-symbols-outlined text-error text-[28px]">cancel</span>
      <div>
        <p className="font-label-md text-label-md text-on-surface font-bold">Ticket not found</p>
        <p className="font-body-sm text-body-sm text-on-surface-variant">"{result.input}" doesn't match any ticket.</p>
      </div>
    </div>
  )
}

function WorkerConsole({ worker, onLogout }: { worker: WorkerAccount; onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [selectedEventId, setSelectedEventId] = useState(worker.assignedEventIds[0])
  const [scanning, setScanning] = useState(false)
  const [pnrInput, setPnrInput] = useState('')
  const [checkedInIds, setCheckedInIds] = useState<Set<string>>(
    () =>
      new Set(
        worker.assignedEventIds.flatMap((id) => getTicketsForEvent(id).filter((t) => t.checkedIn).map((t) => t.id)),
      ),
  )
  const [localUnavailable, setLocalUnavailable] = useState<Set<string>>(() => new Set(worker.unavailableDates))
  const [result, setResult] = useState<CheckInResult | null>(null)
  const [recent, setRecent] = useState<{ ticket: AttendeeTicket; at: string }[]>([])

  const event = selectedEventId ? getEventById(selectedEventId) : undefined
  const eventTickets = useMemo(() => (selectedEventId ? getTicketsForEvent(selectedEventId) : []), [selectedEventId])

  function isCheckedIn(ticket: AttendeeTicket) {
    return ticket.checkedIn || checkedInIds.has(ticket.id)
  }

  function processTicket(ticket: AttendeeTicket | undefined, rawInput: string) {
    if (!ticket) {
      setResult({ type: 'invalid', input: rawInput })
      return
    }
    if (ticket.eventId !== selectedEventId) {
      setResult({ type: 'wrong-event', ticket })
      return
    }
    if (isCheckedIn(ticket)) {
      setResult({ type: 'already', ticket })
      return
    }
    setCheckedInIds((current) => new Set(current).add(ticket.id))
    setRecent((current) => [{ ticket, at: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...current])
    setResult({ type: 'success', ticket })
    setScanning(false)
  }

  function handleDecode(text: string) {
    if (result) return
    processTicket(findTicketByQrPayload(text), text)
  }

  function handlePnrLookup() {
    if (!pnrInput.trim()) return
    processTicket(findTicketByPnr(pnrInput), pnrInput)
    setPnrInput('')
  }

  function goToCheckIn(eventId: string) {
    setSelectedEventId(eventId)
    setResult(null)
    setTab('checkin')
  }

  function toggleUnavailable(isoDate: string) {
    setLocalUnavailable((current) => {
      const next = new Set(current)
      if (next.has(isoDate)) next.delete(isoDate)
      else next.add(isoDate)
      return next
    })
  }

  const checkedInCount = eventTickets.filter(isCheckedIn).length
  const sampleTickets = eventTickets.filter((t) => !isCheckedIn(t)).slice(0, 2)

  const eventStats = worker.assignedEventIds
    .map((id) => {
      const ev = getEventById(id)
      if (!ev) return null
      const tickets = getTicketsForEvent(id)
      return { event: ev, total: tickets.length, checkedIn: tickets.filter(isCheckedIn).length }
    })
    .filter((s): s is { event: NonNullable<ReturnType<typeof getEventById>>; total: number; checkedIn: number } => s !== null)

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="flex items-center justify-between px-margin-mobile md:px-margin-desktop h-16 bg-surface-lowest border-b border-outline-variant shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center">
            <LogoMark className="w-5 h-5" />
          </div>
          <div>
            <p className="font-label-md text-label-md text-on-surface font-bold leading-tight">{worker.name}</p>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-tight">Worker Check-In</p>
          </div>
        </div>
        <button type="button" onClick={onLogout} className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">
          Log Out
        </button>
      </header>

      <div className="flex gap-1 px-margin-mobile md:px-margin-desktop border-b border-outline-variant bg-surface-lowest overflow-x-auto shrink-0">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-4 py-3 font-label-md text-label-md border-b-2 transition-colors whitespace-nowrap ${
              tab === t.id ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <main className={`flex-1 w-full mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl space-y-stack-xl ${tab === 'calendar' ? 'max-w-container-max' : 'max-w-2xl'}`}>
        {tab === 'dashboard' &&
          (worker.assignedEventIds.length === 0 ? (
            <div className="text-center py-stack-xl">
              <span className="material-symbols-outlined text-[40px] text-outline">event_busy</span>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                You have no assigned events yet. Contact an admin to get assigned.
              </p>
            </div>
          ) : (
            <div className="space-y-stack-md">
              <div>
                <h1 className="font-headline-lg text-headline-lg text-on-surface">Your Events</h1>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Events you're assigned to check attendees in for.</p>
              </div>
              {eventStats.map(({ event: ev, total, checkedIn }) => {
                const percent = total > 0 ? Math.round((checkedIn / total) * 100) : 0
                return (
                  <div key={ev.id} className="bg-white border border-outline-variant rounded-2xl shadow-sm p-stack-lg space-y-stack-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-headline-md text-headline-md text-on-surface">{ev.title}</p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                          {ev.date} • {ev.venue}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => goToCheckIn(ev.id)}
                        className="px-3 py-1.5 bg-primary text-on-primary rounded-lg font-label-sm text-label-sm hover:bg-surface-tint transition-colors shrink-0"
                      >
                        Check In
                      </button>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          {checkedIn} of {total} checked in
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">{percent}%</span>
                      </div>
                      <div className="w-full bg-surface-variant rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}

        {tab === 'checkin' &&
          (worker.assignedEventIds.length === 0 ? (
            <div className="text-center py-stack-xl">
              <span className="material-symbols-outlined text-[40px] text-outline">event_busy</span>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                You have no assigned events yet. Contact an admin to get assigned.
              </p>
            </div>
          ) : (
            <>
              {worker.assignedEventIds.length > 1 && (
                <select
                  className="h-11 px-3 rounded-lg bg-white border border-outline-variant font-body-sm text-body-sm text-on-surface"
                  value={selectedEventId}
                  onChange={(e) => {
                    setSelectedEventId(e.target.value)
                    setResult(null)
                  }}
                >
                  {worker.assignedEventIds.map((id) => (
                    <option key={id} value={id}>
                      {getEventById(id)?.title ?? id}
                    </option>
                  ))}
                </select>
              )}

              {event && (
                <div className="bg-white border border-outline-variant rounded-2xl shadow-sm p-stack-lg flex items-center justify-between gap-4">
                  <div>
                    <p className="font-headline-md text-headline-md text-on-surface">{event.title}</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {event.date} • {event.venue}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-display text-headline-lg font-bold text-primary">{checkedInCount}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">of {eventTickets.length} checked in</p>
                  </div>
                </div>
              )}

              {result && (
                <div className="space-y-stack-sm">
                  <ResultBanner result={result} eventTitle={event?.title ?? ''} />
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="w-full h-11 rounded-lg border border-outline-variant font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors"
                  >
                    Scan Next Ticket
                  </button>
                </div>
              )}

              {!result && (
                <>
                  <div className="bg-white border border-outline-variant rounded-2xl shadow-sm p-stack-lg space-y-stack-md">
                    <div className="flex items-center justify-between">
                      <h2 className="font-headline-md text-headline-md text-on-surface">Scan QR Code</h2>
                      <button
                        type="button"
                        onClick={() => setScanning((wasScanning) => !wasScanning)}
                        className="px-3 py-1.5 bg-primary text-on-primary rounded-lg font-label-sm text-label-sm hover:bg-surface-tint transition-colors"
                      >
                        {scanning ? 'Stop Camera' : 'Start Camera'}
                      </button>
                    </div>
                    <QrScanner active={scanning} onDecode={handleDecode} />
                    {!scanning && <p className="font-body-sm text-body-sm text-on-surface-variant text-center">Start the camera to scan a ticket QR code.</p>}
                  </div>

                  <div className="bg-white border border-outline-variant rounded-2xl shadow-sm p-stack-lg space-y-stack-md">
                    <h2 className="font-headline-md text-headline-md text-on-surface">Enter PNR</h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">If the QR code won't scan, check the attendee in with their PNR.</p>
                    <div className="flex gap-2">
                      <input
                        className="flex-1 h-11 px-3 rounded-lg bg-surface border border-outline-variant font-body-sm text-body-sm text-on-surface uppercase placeholder:normal-case placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        placeholder="e.g. GDS-4F2K"
                        value={pnrInput}
                        onChange={(e) => setPnrInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handlePnrLookup()}
                      />
                      <button
                        type="button"
                        onClick={handlePnrLookup}
                        className="px-4 h-11 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-surface-tint transition-colors"
                      >
                        Check In
                      </button>
                    </div>
                  </div>
                </>
              )}

              {recent.length > 0 && (
                <div className="bg-white border border-outline-variant rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-stack-lg border-b border-outline-variant">
                    <h2 className="font-headline-md text-headline-md text-on-surface">Recent Check-Ins</h2>
                  </div>
                  <div className="divide-y divide-outline-variant">
                    {recent.map(({ ticket, at }) => (
                      <div key={`${ticket.id}-${at}`} className="p-stack-md flex items-center justify-between">
                        <div>
                          <p className="font-label-md text-label-md text-on-surface font-bold">{ticket.attendeeName}</p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">PNR {ticket.pnr}</p>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">{at}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {sampleTickets.length > 0 && (
                <div className="border border-dashed border-outline-variant rounded-2xl p-stack-lg space-y-stack-md">
                  <div>
                    <p className="font-label-md text-label-md text-on-surface font-bold">Sample tickets for testing</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Point the camera (from another device or screen) at one of these to test a real scan.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-stack-md">
                    {sampleTickets.map((ticket) => (
                      <div key={ticket.id} className="flex flex-col items-center gap-2 p-stack-sm bg-white rounded-xl border border-outline-variant">
                        <QRCodeSVG value={qrPayloadFor(ticket)} size={104} />
                        <p className="font-label-sm text-label-sm text-on-surface-variant">{ticket.pnr}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ))}

        {tab === 'calendar' && (
          <WorkerTeamSchedule worker={worker} localUnavailable={localUnavailable} onToggleUnavailable={toggleUnavailable} />
        )}
      </main>
    </div>
  )
}

export default WorkerConsole
