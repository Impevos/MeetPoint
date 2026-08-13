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
import { useLanguage } from '../i18n/LanguageContext'
import { LogoMark } from './Logo'
import QrScanner from './QrScanner'
import WorkerTeamSchedule from './WorkerTeamSchedule'

type Tab = 'dashboard' | 'checkin' | 'calendar'

type CheckInResult =
  | { type: 'success'; ticket: AttendeeTicket }
  | { type: 'already'; ticket: AttendeeTicket }
  | { type: 'wrong-event'; ticket: AttendeeTicket }
  | { type: 'invalid'; input: string }

const TABS: { id: Tab; icon: string }[] = [
  { id: 'dashboard', icon: 'dashboard' },
  { id: 'checkin', icon: 'qr_code_scanner' },
  { id: 'calendar', icon: 'calendar_month' },
]

function ResultBanner({
  result,
  eventTitle,
}: {
  result: CheckInResult
  eventTitle: string
}) {
  const { worker: t } = useLanguage()

  if (result.type === 'success') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-200">
        <span className="material-symbols-outlined text-green-600 text-[28px]">
          check_circle
        </span>

        <div>
          <p className="text-sm font-semibold text-green-800">
            {t.results.checkedIn} {result.ticket.attendeeName}
          </p>
          <p className="text-sm text-green-700 mt-0.5">
            {t.results.pnr} {result.ticket.pnr}
          </p>
        </div>
      </div>
    )
  }

  if (result.type === 'already') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-orange-50 border border-orange-200">
        <span className="material-symbols-outlined text-orange-500 text-[28px]">
          warning
        </span>

        <div>
          <p className="text-sm font-semibold text-slate-900">
            {t.results.alreadyCheckedIn} {result.ticket.attendeeName}
          </p>
          <p className="text-sm text-slate-500 mt-0.5">
            {t.results.pnr} {result.ticket.pnr}
          </p>
        </div>
      </div>
    )
  }

  if (result.type === 'wrong-event') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-orange-50 border border-orange-200">
        <span className="material-symbols-outlined text-orange-500 text-[28px]">
          event_busy
        </span>

        <div>
          <p className="text-sm font-semibold text-slate-900">
            {t.results.wrongEvent} {result.ticket.attendeeName}
          </p>

          <p className="text-sm text-slate-500 mt-0.5">
            {t.results.wrongEventDetail.replace('{eventTitle}', eventTitle)}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-200">
      <span className="material-symbols-outlined text-red-500 text-[28px]">
        cancel
      </span>

      <div>
        <p className="text-sm font-semibold text-slate-900">
          {t.results.notFound}
        </p>

        <p className="text-sm text-slate-500 mt-0.5">
          {t.results.notFoundDetail.replace('{input}', result.input)}
        </p>
      </div>
    </div>
  )
}

function WorkerConsole({
  worker,
  onLogout,
}: {
  worker: WorkerAccount
  onLogout: () => void
}) {
  const { worker: t } = useLanguage()
  const [tab, setTab] = useState<Tab>('dashboard')
  const [selectedEventId, setSelectedEventId] = useState(
    worker.assignedEventIds[0],
  )

  const [scanning, setScanning] = useState(false)
  const [pnrInput, setPnrInput] = useState('')

  const [checkedInIds, setCheckedInIds] = useState<Set<string>>(
    () =>
      new Set(
        worker.assignedEventIds.flatMap((id) =>
          getTicketsForEvent(id)
            .filter((t) => t.checkedIn)
            .map((t) => t.id),
        ),
      ),
  )

  const [localUnavailable, setLocalUnavailable] = useState<Set<string>>(
    () => new Set(worker.unavailableDates),
  )

  const [result, setResult] = useState<CheckInResult | null>(null)

  const [recent, setRecent] = useState<
    { ticket: AttendeeTicket; at: string }[]
  >([])

  const event = selectedEventId
    ? getEventById(selectedEventId)
    : undefined

  const eventTickets = useMemo(
    () =>
      selectedEventId
        ? getTicketsForEvent(selectedEventId)
        : [],
    [selectedEventId],
  )

  function isCheckedIn(ticket: AttendeeTicket) {
    return ticket.checkedIn || checkedInIds.has(ticket.id)
  }

  function processTicket(
    ticket: AttendeeTicket | undefined,
    rawInput: string,
  ) {
    if (!ticket) {
      setResult({
        type: 'invalid',
        input: rawInput,
      })
      return
    }

    if (ticket.eventId !== selectedEventId) {
      setResult({
        type: 'wrong-event',
        ticket,
      })
      return
    }

    if (isCheckedIn(ticket)) {
      setResult({
        type: 'already',
        ticket,
      })
      return
    }

    setCheckedInIds((current) => {
      const next = new Set(current)
      next.add(ticket.id)
      return next
    })

    setRecent((current) => [
      {
        ticket,
        at: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...current,
    ])

    setResult({
      type: 'success',
      ticket,
    })

    setScanning(false)
  }

  function handleDecode(text: string) {
    if (result) return

    processTicket(
      findTicketByQrPayload(text),
      text,
    )
  }

  function handlePnrLookup() {
    if (!pnrInput.trim()) return

    processTicket(
      findTicketByPnr(pnrInput),
      pnrInput,
    )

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

      if (next.has(isoDate)) {
        next.delete(isoDate)
      } else {
        next.add(isoDate)
      }

      return next
    })
  }

  const checkedInCount =
    eventTickets.filter(isCheckedIn).length

  const sampleTickets = eventTickets
    .filter((t) => !isCheckedIn(t))
    .slice(0, 2)

  const eventStats = worker.assignedEventIds
    .map((id) => {
      const ev = getEventById(id)

      if (!ev) return null

      const tickets = getTicketsForEvent(id)

      return {
        event: ev,
        total: tickets.length,
        checkedIn: tickets.filter(isCheckedIn).length,
      }
    })
    .filter(
      (
        s,
      ): s is {
        event: NonNullable<
          ReturnType<typeof getEventById>
        >
        total: number
        checkedIn: number
      } => s !== null,
    )

  const tabLabel = (id: Tab) => {
    if (id === 'dashboard') return t.tabs.dashboard
    if (id === 'checkin') return t.tabs.checkin
    return t.tabs.calendar
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">

      {/* HEADER */}
      <header className="flex items-center justify-between px-margin-mobile md:px-margin-desktop h-16 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center">
            <LogoMark className="w-5 h-5" />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 leading-tight">
              {worker.name}
            </p>

            <p className="text-xs text-slate-500 leading-tight mt-0.5">
              {t.common.checkInTitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="
            text-sm
            font-medium
            text-slate-500
            transition-colors
            duration-300
            hover:text-violet-600
          "
        >
          {t.common.logout}
        </button>
      </header>

      {/* TABS */}
      <div className="flex gap-1 px-margin-mobile md:px-margin-desktop border-b border-slate-200 bg-white overflow-x-auto shrink-0">
        {TABS.map((tabItem) => (
          <button
            key={tabItem.id}
            type="button"
            onClick={() => setTab(tabItem.id)}
            className={`
              flex
              items-center
              gap-1.5
              px-4
              py-3
              text-sm
              font-semibold
              border-b-2
              transition-all
              duration-300
              whitespace-nowrap
              ${
                tab === tabItem.id
                  ? 'border-violet-600 text-violet-600'
                  : 'border-transparent text-slate-500 hover:text-violet-600'
              }
            `}
          >
            <span className="material-symbols-outlined text-[18px]">
              {tabItem.icon}
            </span>

            {tabLabel(tabItem.id)}
          </button>
        ))}
      </div>

      <main
        className={`
          flex-1
          w-full
          mx-auto
          px-margin-mobile
          md:px-margin-desktop
          py-stack-xl
          space-y-stack-xl
          ${
            tab === 'calendar'
              ? 'max-w-container-max'
              : 'max-w-2xl'
          }
        `}
      >

        {/* DASHBOARD */}
        {tab === 'dashboard' &&
          (worker.assignedEventIds.length === 0 ? (
            <div className="text-center py-stack-xl">
              <span className="material-symbols-outlined text-[40px] text-slate-400">
                event_busy
              </span>

              <p className="text-sm leading-6 text-slate-500 mt-3">
                {t.dashboard.noEvents}
              </p>
            </div>
          ) : (
            <div className="space-y-stack-md">

              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                  {t.dashboard.yourEvents}
                </h1>

                <p className="text-sm leading-6 text-slate-500 mt-1">
                  {t.dashboard.yourEventsDesc}
                </p>
              </div>

              {eventStats.map(
                ({ event: ev, total, checkedIn }) => {
                  const percent =
                    total > 0
                      ? Math.round(
                          (checkedIn / total) * 100,
                        )
                      : 0

                  return (
                    <div
                      key={ev.id}
                      className="
                        bg-white
                        border
                        border-slate-200
                        rounded-2xl
                        shadow-sm
                        p-stack-lg
                        space-y-stack-sm
                        transition-all
                        duration-300
                        hover:-translate-y-0.5
                        hover:shadow-md
                      "
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xl font-bold tracking-tight text-slate-900">
                            {ev.title}
                          </p>

                          <p className="text-sm text-slate-500 mt-1">
                            {ev.date} • {ev.venue}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            goToCheckIn(ev.id)
                          }
                          className="
                            px-4
                            py-2
                            bg-violet-600
                            text-white
                            rounded-xl
                            text-sm
                            font-semibold
                            transition-all
                            duration-300
                            hover:bg-violet-700
                            hover:-translate-y-0.5
                            hover:shadow-lg
                            hover:shadow-violet-500/20
                            shrink-0
                          "
                        >
                          {t.dashboard.checkIn}
                        </button>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-medium text-slate-500">
                            {t.dashboard.checkedInProgress
                              .replace('{checkedIn}', String(checkedIn))
                              .replace('{total}', String(total))}
                          </span>

                          <span className="text-xs font-semibold text-slate-500">
                            {percent}%
                          </span>
                        </div>

                        <div className="w-full bg-slate-100 rounded-full h-2">
                          <div
                            className="bg-violet-600 h-2 rounded-full transition-all duration-500"
                            style={{
                              width: `${percent}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                },
              )}
            </div>
          ))}

        {/* CHECK-IN */}
        {tab === 'checkin' &&
          (worker.assignedEventIds.length === 0 ? (
            <div className="text-center py-stack-xl">
              <span className="material-symbols-outlined text-[40px] text-slate-400">
                event_busy
              </span>

              <p className="text-sm leading-6 text-slate-500 mt-3">
                {t.dashboard.noEvents}
              </p>
            </div>
          ) : (
            <>
              {worker.assignedEventIds.length > 1 && (
                <select
                  className="
                    h-12
                    w-full
                    px-4
                    rounded-xl
                    bg-white
                    border
                    border-slate-200
                    text-sm
                    text-slate-900
                    outline-none
                    transition
                    focus:border-violet-600
                    focus:ring-4
                    focus:ring-violet-600/20
                  "
                  value={selectedEventId}
                  onChange={(e) => {
                    setSelectedEventId(e.target.value)
                    setResult(null)
                  }}
                >
                  {worker.assignedEventIds.map(
                    (id) => (
                      <option
                        key={id}
                        value={id}
                      >
                        {getEventById(id)?.title ??
                          id}
                      </option>
                    ),
                  )}
                </select>
              )}

              {event && (
                <div
                  className="
                    bg-white
                    border
                    border-slate-200
                    rounded-2xl
                    shadow-sm
                    p-stack-lg
                    flex
                    items-center
                    justify-between
                    gap-4
                  "
                >
                  <div>
                    <p className="text-xl font-bold tracking-tight text-slate-900">
                      {event.title}
                    </p>

                    <p className="text-sm text-slate-500 mt-1">
                      {event.date} • {event.venue}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-4xl font-bold tracking-tight text-violet-600">
                      {checkedInCount}
                    </p>

                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                      {t.checkin.ofTotalCheckedIn.replace('{total}', String(eventTickets.length))}
                    </p>
                  </div>
                </div>
              )}

              {result && (
                <div className="space-y-stack-sm">
                  <ResultBanner
                    result={result}
                    eventTitle={event?.title ?? ''}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setResult(null)
                    }
                    className="
                      w-full
                      h-12
                      rounded-xl
                      border
                      border-slate-200
                      bg-white
                      text-sm
                      font-semibold
                      text-slate-700
                      transition-all
                      duration-300
                      hover:border-violet-300
                      hover:text-violet-600
                      hover:-translate-y-0.5
                    "
                  >
                    {t.checkin.scanNext}
                  </button>
                </div>
              )}

              {!result && (
                <>
                  {/* QR SCANNER */}
                  <div
                    className="
                      bg-white
                      border
                      border-slate-200
                      rounded-2xl
                      shadow-sm
                      p-stack-lg
                      space-y-stack-md
                    "
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold tracking-tight text-slate-900">
                        {t.checkin.scanQr}
                      </h2>

                      <button
                        type="button"
                        onClick={() =>
                          setScanning(
                            (wasScanning) =>
                              !wasScanning,
                          )
                        }
                        className="
                          px-4
                          py-2
                          bg-violet-600
                          text-white
                          rounded-xl
                          text-sm
                          font-semibold
                          transition-all
                          duration-300
                          hover:bg-violet-700
                          hover:-translate-y-0.5
                          hover:shadow-lg
                          hover:shadow-violet-500/20
                        "
                      >
                        {scanning
                          ? t.checkin.stopCamera
                          : t.checkin.startCamera}
                      </button>
                    </div>

                    <QrScanner
                      active={scanning}
                      onDecode={handleDecode}
                    />

                    {!scanning && (
                      <p className="text-sm leading-6 text-slate-500 text-center">
                        {t.checkin.scanHint}
                      </p>
                    )}
                  </div>

                  {/* PNR */}
                  <div
                    className="
                      bg-white
                      border
                      border-slate-200
                      rounded-2xl
                      shadow-sm
                      p-stack-lg
                      space-y-stack-md
                    "
                  >
                    <div>
                      <h2 className="text-xl font-bold tracking-tight text-slate-900">
                        {t.checkin.enterPnr}
                      </h2>

                      <p className="text-sm leading-6 text-slate-500 mt-1">
                        {t.checkin.enterPnrDesc}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <input
                        className="
                          flex-1
                          h-12
                          px-4
                          rounded-xl
                          bg-slate-50
                          border
                          border-slate-200
                          text-sm
                          text-slate-900
                          uppercase
                          placeholder:normal-case
                          placeholder:text-slate-400
                          outline-none
                          transition
                          focus:border-violet-600
                          focus:ring-4
                          focus:ring-violet-600/20
                        "
                        placeholder={t.checkin.pnrPlaceholder}
                        value={pnrInput}
                        onChange={(e) =>
                          setPnrInput(
                            e.target.value,
                          )
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handlePnrLookup()
                          }
                        }}
                      />

                      <button
                        type="button"
                        onClick={
                          handlePnrLookup
                        }
                        className="
                          px-5
                          h-12
                          bg-violet-600
                          text-white
                          rounded-xl
                          text-sm
                          font-semibold
                          transition-all
                          duration-300
                          hover:bg-violet-700
                          hover:-translate-y-0.5
                          hover:shadow-lg
                          hover:shadow-violet-500/20
                        "
                      >
                        {t.checkin.checkIn}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* RECENT CHECK-INS */}
              {recent.length > 0 && (
                <div
                  className="
                    bg-white
                    border
                    border-slate-200
                    rounded-2xl
                    shadow-sm
                    overflow-hidden
                  "
                >
                  <div className="p-stack-lg border-b border-slate-200">
                    <h2 className="text-xl font-bold tracking-tight text-slate-900">
                      {t.checkin.recentCheckIns}
                    </h2>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {recent.map(
                      ({ ticket, at }) => (
                        <div
                          key={`${ticket.id}-${at}`}
                          className="
                            p-stack-md
                            flex
                            items-center
                            justify-between
                            transition-colors
                            duration-300
                            hover:bg-slate-50
                          "
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {ticket.attendeeName}
                            </p>

                            <p className="text-sm text-slate-500 mt-0.5">
                              {t.results.pnr} {ticket.pnr}
                            </p>
                          </div>

                          <p className="text-sm text-slate-400">
                            {at}
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )}

              {/* SAMPLE TICKETS */}
              {sampleTickets.length > 0 && (
                <div
                  className="
                    border
                    border-dashed
                    border-slate-300
                    rounded-2xl
                    p-stack-lg
                    space-y-stack-md
                    bg-slate-50
                  "
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t.checkin.sampleTickets}
                    </p>

                    <p className="text-sm leading-6 text-slate-500 mt-1">
                      {t.checkin.sampleTicketsDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-stack-md">
                    {sampleTickets.map(
                      (ticket) => (
                        <div
                          key={ticket.id}
                          className="
                            flex
                            flex-col
                            items-center
                            gap-2
                            p-stack-sm
                            bg-white
                            rounded-xl
                            border
                            border-slate-200
                            shadow-sm
                          "
                        >
                          <QRCodeSVG
                            value={qrPayloadFor(
                              ticket,
                            )}
                            size={104}
                          />

                          <p className="text-xs font-semibold text-slate-500">
                            {ticket.pnr}
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )}
            </>
          ))}

        {/* CALENDAR */}
        {tab === 'calendar' && (
          <WorkerTeamSchedule
            worker={worker}
            localUnavailable={
              localUnavailable
            }
            onToggleUnavailable={
              toggleUnavailable
            }
          />
        )}
      </main>
    </div>
  )
}

export default WorkerConsole