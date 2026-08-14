import { useTranslation } from 'react-i18next'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { supabase } from '../lib/supabase'
import { formatIsoDate, parseIsoDate } from '../data/workers'
import type { CurrentWorker } from '../hooks/useCurrentWorker'
import { LogoMark } from './Logo'
import QrScanner from './QrScanner'

type Tab = 'dashboard' | 'checkin' | 'find' | 'calendar'

type AssignedEvent = {
  id: string
  title: string
  date_label: string
  start_date: string
  venue: string
  worker_limit: number
}

type OpenEvent = AssignedEvent & { assignedCount: number; joined: boolean }

type CheckInResult =
  | { type: 'success'; attendeeName: string; pnr: string }
  | { type: 'already'; attendeeName: string; pnr: string }
  /** Bilet başka bir etkinliğe ait — giriş yapılmadı, geçiş reddedildi. */
  | { type: 'wrongEvent'; attendeeName: string; pnr: string; ticketEventTitle: string }
  | { type: 'error'; message: string }

const TABS: { id: Tab; labelKey: string; icon: string }[] = [
  { id: 'dashboard', labelKey: 'worker.tabs.dashboard', icon: 'dashboard' },
  { id: 'checkin', labelKey: 'worker.tabs.checkin', icon: 'qr_code_scanner' },
  { id: 'find', labelKey: 'worker.tabs.find', icon: 'search' },
  { id: 'calendar', labelKey: 'worker.tabs.calendar', icon: 'calendar_month' },
]

function ResultBanner({ result, selectedEventTitle }: { result: CheckInResult; selectedEventTitle?: string }) {
  const { t } = useTranslation()
  if (result.type === 'success') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-200">
        <span className="material-symbols-outlined text-green-600 text-[28px]">check_circle</span>
        <div>
          <p className="text-sm font-semibold text-green-800">{t('worker.checkedIn', { name: result.attendeeName })}</p>
          <p className="text-sm text-green-700 mt-0.5">{t('worker.pnrLabel', { pnr: result.pnr })}</p>
        </div>
      </div>
    )
  }

  if (result.type === 'wrongEvent') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-200">
        <span className="material-symbols-outlined text-red-600 text-[28px]">block</span>
        <div>
          <p className="text-sm font-semibold text-red-800">{t('worker.deniedTitle')}</p>
          <p className="text-sm text-red-700 mt-0.5">
            {t('worker.deniedBody', { name: result.attendeeName, title: result.ticketEventTitle })}
          </p>
          <p className="text-sm text-red-700 mt-0.5">{t('worker.pnrLabel', { pnr: result.pnr })}</p>
          <p className="text-sm text-red-700 mt-0.5">{t('worker.deniedGate', { title: selectedEventTitle })}</p>
        </div>
      </div>
    )
  }

  if (result.type === 'already') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-orange-50 border border-orange-200">
        <span className="material-symbols-outlined text-orange-500 text-[28px]">warning</span>
        <div>
          <p className="text-sm font-semibold text-slate-900">{t('worker.alreadyCheckedIn', { name: result.attendeeName })}</p>
          <p className="text-sm text-slate-500 mt-0.5">{t('worker.pnrLabel', { pnr: result.pnr })}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-200">
      <span className="material-symbols-outlined text-red-500 text-[28px]">cancel</span>
      <p className="text-sm text-slate-700">{result.message}</p>
    </div>
  )
}

function WorkerConsole({ worker, onLogout }: { worker: CurrentWorker; onLogout: () => void }) {
  const { t } = useTranslation()
  const [tab, setTab] = useState<Tab>('dashboard')

  const [assignedEvents, setAssignedEvents] = useState<AssignedEvent[]>([])
  const [ticketCounts, setTicketCounts] = useState<Record<string, { total: number; checkedIn: number }>>({})
  const [openEvents, setOpenEvents] = useState<OpenEvent[]>([])
  const [unavailableDates, setUnavailableDates] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [actionError, setActionError] = useState('')

  const [selectedEventId, setSelectedEventId] = useState<string>('')
  const [scanning, setScanning] = useState(false)
  const [pnrInput, setPnrInput] = useState('')
  const [result, setResult] = useState<CheckInResult | null>(null)

  async function refreshTicketCounts(eventIds: string[]) {
    if (eventIds.length === 0) {
      setTicketCounts({})
      return
    }
    const { data } = await supabase.from('tickets').select('event_id, checked_in').in('event_id', eventIds)
    const counts: Record<string, { total: number; checkedIn: number }> = {}
    for (const row of data ?? []) {
      const c = counts[row.event_id] ?? { total: 0, checkedIn: 0 }
      c.total += 1
      if (row.checked_in) c.checkedIn += 1
      counts[row.event_id] = c
    }
    setTicketCounts(counts)
  }

  async function loadAssignedEvents() {
    const { data } = await supabase
      .from('worker_event_assignments')
      .select('events(id, title, date_label, start_date, venue, worker_limit)')
      .eq('worker_id', worker.id)

    const events = ((data ?? []) as unknown as { events: AssignedEvent | null }[])
      .map((row) => row.events)
      .filter((e): e is AssignedEvent => Boolean(e))
      .sort((a, b) => a.start_date.localeCompare(b.start_date))

    setAssignedEvents(events)
    setSelectedEventId((current) => current || events[0]?.id || '')
    refreshTicketCounts(events.map((e) => e.id))
  }

  async function loadOpenEvents() {
    // Doğrudan sorgu yerine RPC: `worker_event_assignments` politikası
    // görevlinin yalnızca kendi atandığı etkinliklerin satırlarını görmesine
    // izin verdiği için katılmadığı etkinliklerde sayı hep 0 çıkıyordu.
    const { data } = await supabase.rpc('open_events_for_worker')

    type Row = {
      id: string
      title: string
      date_label: string
      start_date: string
      venue: string
      worker_limit: number
      assigned_count: number
      joined: boolean
    }

    const events: OpenEvent[] = ((data ?? []) as Row[]).map((e) => ({
      id: e.id,
      title: e.title,
      date_label: e.date_label,
      start_date: e.start_date,
      venue: e.venue,
      worker_limit: e.worker_limit,
      assignedCount: e.assigned_count,
      joined: e.joined,
    }))
    setOpenEvents(events)
  }

  async function loadUnavailable() {
    const { data } = await supabase.from('worker_unavailable_dates').select('unavailable_on').eq('worker_id', worker.id)
    setUnavailableDates((data ?? []).map((d) => d.unavailable_on as string))
  }

  async function loadAll() {
    setLoading(true)
    await Promise.all([loadAssignedEvents(), loadOpenEvents(), loadUnavailable()])
    setLoading(false)
  }

  useEffect(() => {
    loadAll()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [worker.id])

  async function joinEvent(eventId: string) {
    setActionError('')
    const { error } = await supabase.from('worker_event_assignments').insert({ worker_id: worker.id, event_id: eventId })
    if (error) {
      setActionError(error.message)
      return
    }
    await Promise.all([loadAssignedEvents(), loadOpenEvents()])
  }

  async function leaveEvent(eventId: string) {
    setActionError('')
    const { error } = await supabase
      .from('worker_event_assignments')
      .delete()
      .eq('worker_id', worker.id)
      .eq('event_id', eventId)
    if (error) {
      setActionError(error.message)
      return
    }
    await Promise.all([loadAssignedEvents(), loadOpenEvents()])
  }

  async function toggleUnavailable(iso: string) {
    if (unavailableDates.includes(iso)) {
      await supabase.from('worker_unavailable_dates').delete().eq('worker_id', worker.id).eq('unavailable_on', iso)
    } else {
      await supabase.from('worker_unavailable_dates').insert({ worker_id: worker.id, unavailable_on: iso })
    }
    loadUnavailable()
  }

  async function processCode(raw: string) {
    // Beklenen etkinlik sunucuya geçiyor: eşleşmezse bilet hiç okutulmadan
    // reddediliyor. Eskiden kontrol istemcide yapılıyordu ve o noktada bilet
    // çoktan "giriş yapıldı" olarak işaretlenmiş oluyordu.
    const { data, error } = await supabase.rpc('check_in_ticket', {
      code: raw,
      expected_event_id: selectedEventId,
    })
    if (error) {
      setResult({ type: 'error', message: error.message })
      return
    }
    const row = data?.[0]
    if (!row) {
      setResult({ type: 'error', message: t('worker.noMatch', { code: raw }) })
      return
    }
    if (row.wrong_event) {
      const ticketEvent = assignedEvents.find((e) => e.id === row.event_id)
      setResult({
        type: 'wrongEvent',
        attendeeName: row.attendee_name,
        pnr: row.pnr,
        ticketEventTitle: ticketEvent?.title ?? row.event_id,
      })
      return
    }
    if (row.already_checked_in) {
      setResult({ type: 'already', attendeeName: row.attendee_name, pnr: row.pnr })
    } else {
      setResult({ type: 'success', attendeeName: row.attendee_name, pnr: row.pnr })
      refreshTicketCounts(assignedEvents.map((e) => e.id))
    }
  }

  function handleDecode(text: string) {
    if (result) return
    processCode(text)
  }

  function handlePnrLookup() {
    if (!pnrInput.trim()) return
    processCode(pnrInput.trim())
    setPnrInput('')
  }

  function goToCheckIn(eventId: string) {
    setSelectedEventId(eventId)
    setResult(null)
    setTab('checkin')
  }

  const selectedEvent = assignedEvents.find((e) => e.id === selectedEventId)
  const selectedCounts = selectedEventId ? ticketCounts[selectedEventId] ?? { total: 0, checkedIn: 0 } : { total: 0, checkedIn: 0 }

  const assignedDates = useMemo(() => assignedEvents.map((e) => parseIsoDate(e.start_date)), [assignedEvents])
  const unavailableDayDates = useMemo(() => unavailableDates.map(parseIsoDate), [unavailableDates])

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="flex items-center justify-between px-margin-mobile md:px-margin-desktop h-16 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-3">
          <Link to="/" aria-label={t('nav.home')} className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
            <LogoMark className="w-5 h-5" />
          </Link>
          <div>
            <p className="text-sm font-semibold text-slate-900 leading-tight">{worker.name}</p>
            <p className="text-xs text-slate-500 leading-tight mt-0.5">{t('worker.console')}</p>
          </div>
        </div>
        {/* Worker aynı zamanda normal kullanıcı; konsoldan kendi profiline
            doğrudan geçebilsin diye (buradaki tek çıkış eskiden Log Out'tu). */}
        <div className="flex items-center gap-4">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors duration-300 hover:text-violet-600"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
            {t('nav.profile')}
          </Link>
          <button type="button" onClick={onLogout} className="text-sm font-medium text-slate-500 transition-colors duration-300 hover:text-violet-600">
            {t('nav.logOut')}
          </button>
        </div>
      </header>

      <div className="flex gap-1 px-margin-mobile md:px-margin-desktop border-b border-slate-200 bg-white overflow-x-auto shrink-0">
        {TABS.map((tabItem) => (
          <button
            key={tabItem.id}
            type="button"
            onClick={() => setTab(tabItem.id)}
            className={`flex items-center gap-1.5 px-4 py-3 text-sm font-semibold border-b-2 transition-all duration-300 whitespace-nowrap ${
              tab === tabItem.id ? 'border-violet-600 text-violet-600' : 'border-transparent text-slate-500 hover:text-violet-600'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{tabItem.icon}</span>
            {t(tabItem.labelKey)}
          </button>
        ))}
      </div>

      <main className={`flex-1 w-full mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl space-y-stack-xl ${tab === 'calendar' ? 'max-w-2xl' : 'max-w-2xl'}`}>
        {actionError && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">{actionError}</div>
        )}

        {tab === 'dashboard' &&
          (loading ? (
            <p className="text-sm text-slate-500 text-center py-stack-xl">{t('events.payment.loading')}</p>
          ) : assignedEvents.length === 0 ? (
            <div className="text-center py-stack-xl">
              <span className="material-symbols-outlined text-[40px] text-slate-400">event_busy</span>
              <p className="text-sm leading-6 text-slate-500 mt-3">
                {t('worker.noAssignedTitle')}
                <span className="font-semibold">{t('worker.noAssignedMid')}</span>
                {t('worker.noAssignedTail')}
              </p>
            </div>
          ) : (
            <div className="space-y-stack-md">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">{t('worker.yourEvents')}</h1>
                <p className="text-sm leading-6 text-slate-500 mt-1">{t('worker.yourEventsSubtitle')}</p>
              </div>

              {assignedEvents.map((ev) => {
                const counts = ticketCounts[ev.id] ?? { total: 0, checkedIn: 0 }
                const percent = counts.total > 0 ? Math.round((counts.checkedIn / counts.total) * 100) : 0
                return (
                  <div key={ev.id} className="bg-white border border-slate-200 rounded-2xl shadow-sm p-stack-lg space-y-stack-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xl font-bold tracking-tight text-slate-900">{ev.title}</p>
                        <p className="text-sm text-slate-500 mt-1">{ev.date_label} • {ev.venue}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => goToCheckIn(ev.id)}
                        className="px-4 py-2 bg-violet-600 text-white rounded-xl text-sm font-semibold transition-all duration-300 hover:bg-violet-700 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/20 shrink-0"
                      >
                        {t('worker.checkIn')}
                      </button>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-medium text-slate-500">{counts.checkedIn} of {counts.total} checked in</span>
                        <span className="text-xs font-semibold text-slate-500">{percent}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className="bg-violet-600 h-2 rounded-full transition-all duration-500" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}

        {tab === 'checkin' &&
          (assignedEvents.length === 0 ? (
            <div className="text-center py-stack-xl">
              <span className="material-symbols-outlined text-[40px] text-slate-400">event_busy</span>
              <p className="text-sm leading-6 text-slate-500 mt-3">{t('worker.noAssignedShort')}</p>
            </div>
          ) : (
            <>
              {assignedEvents.length > 1 && (
                <select
                  className="h-12 w-full px-4 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 outline-none transition focus:border-violet-600 focus:ring-4 focus:ring-violet-600/20"
                  value={selectedEventId}
                  onChange={(e) => {
                    setSelectedEventId(e.target.value)
                    setResult(null)
                  }}
                >
                  {assignedEvents.map((ev) => (
                    <option key={ev.id} value={ev.id}>{ev.title}</option>
                  ))}
                </select>
              )}

              {selectedEvent && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-stack-lg flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xl font-bold tracking-tight text-slate-900">{selectedEvent.title}</p>
                    <p className="text-sm text-slate-500 mt-1">{selectedEvent.date_label} • {selectedEvent.venue}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-4xl font-bold tracking-tight text-violet-600">{selectedCounts.checkedIn}</p>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">of {selectedCounts.total} checked in</p>
                  </div>
                </div>
              )}

              {result && (
                <div className="space-y-stack-sm">
                  <ResultBanner result={result} selectedEventTitle={selectedEvent?.title} />
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="w-full h-12 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-violet-300 hover:text-violet-600 hover:-translate-y-0.5"
                  >
                    {t('worker.scanNext')}
                  </button>
                </div>
              )}

              {!result && (
                <>
                  <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-stack-lg space-y-stack-md">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold tracking-tight text-slate-900">{t('worker.scanQr')}</h2>
                      <button
                        type="button"
                        onClick={() => setScanning((s) => !s)}
                        className="px-4 py-2 bg-violet-600 text-white rounded-xl text-sm font-semibold transition-all duration-300 hover:bg-violet-700 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/20"
                      >
                        {scanning ? t('worker.stopCamera') : t('worker.startCamera')}
                      </button>
                    </div>
                    <QrScanner active={scanning} onDecode={handleDecode} />
                    {!scanning && <p className="text-sm leading-6 text-slate-500 text-center">{t('worker.scanQrHint')}</p>}
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-stack-lg space-y-stack-md">
                    <div>
                      <h2 className="text-xl font-bold tracking-tight text-slate-900">{t('worker.enterPnr')}</h2>
                      <p className="text-sm leading-6 text-slate-500 mt-1">{t('worker.enterPnrHint')}</p>
                    </div>
                    <div className="flex gap-2">
                      <input
                        className="flex-1 h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 uppercase placeholder:normal-case placeholder:text-slate-400 outline-none transition focus:border-violet-600 focus:ring-4 focus:ring-violet-600/20"
                        placeholder={t('worker.pnrPlaceholder')}
                        value={pnrInput}
                        onChange={(e) => setPnrInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') handlePnrLookup() }}
                      />
                      <button
                        type="button"
                        onClick={handlePnrLookup}
                        className="px-5 h-12 bg-violet-600 text-white rounded-xl text-sm font-semibold transition-all duration-300 hover:bg-violet-700 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/20"
                      >
                        {t('worker.checkIn')}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </>
          ))}

        {tab === 'find' && (
          <div className="space-y-stack-md">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">{t('worker.tabs.find')}</h1>
              <p className="text-sm leading-6 text-slate-500 mt-1">{t('worker.openEventsSubtitle')}</p>
            </div>

            {loading ? (
              <p className="text-sm text-slate-500 text-center py-stack-xl">{t('events.payment.loading')}</p>
            ) : openEvents.length === 0 ? (
              <p className="text-sm leading-6 text-slate-500 text-center py-stack-xl">{t('worker.noOpenEvents')}</p>
            ) : (
              openEvents.map((ev) => (
                <div key={ev.id} className="bg-white border border-slate-200 rounded-2xl shadow-sm p-stack-lg flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-bold tracking-tight text-slate-900">{ev.title}</p>
                    <p className="text-sm text-slate-500 mt-1">{ev.date_label} • {ev.venue}</p>
                    <p className="text-xs text-slate-400 mt-1">{ev.assignedCount} / {ev.worker_limit} staff assigned</p>
                  </div>
                  {ev.joined ? (
                    <button type="button" onClick={() => leaveEvent(ev.id)} className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:border-red-300 hover:text-red-600 transition-colors shrink-0">
                      {t('worker.leave')}
                    </button>
                  ) : ev.assignedCount >= ev.worker_limit ? (
                    <span className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-500 text-xs font-semibold shrink-0">{t('worker.full')}</span>
                  ) : (
                    <button type="button" onClick={() => joinEvent(ev.id)} className="px-4 py-2 bg-violet-600 text-white rounded-xl text-sm font-semibold hover:bg-violet-700 transition-colors shrink-0">
                      {t('worker.join')}
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'calendar' && (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-stack-lg space-y-stack-sm">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">{t('worker.availability')}</h2>
              <p className="text-sm leading-6 text-slate-500 mt-1">
                {t('worker.availabilityHint')}
              </p>
            </div>
            <div className="meetpoint-datepicker">
              <DayPicker
                mode="single"
                selected={undefined}
                defaultMonth={assignedDates[0] ?? new Date()}
                modifiers={{ assigned: assignedDates, unavailable: unavailableDayDates }}
                modifiersClassNames={{ assigned: 'rdp-day-assigned', unavailable: 'rdp-day-unavailable' }}
                disabled={assignedDates}
                onDayClick={(day, modifiers) => {
                  if (modifiers.assigned) return
                  toggleUnavailable(formatIsoDate(day))
                }}
              />
            </div>
            <div className="flex flex-wrap gap-stack-md px-2 pb-2">
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <span className="w-3 h-3 rounded-full bg-violet-600" /> {t('worker.assignedLegend')}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <span className="w-3 h-3 rounded-full bg-red-500" /> {t('worker.unavailableLegend')}
              </span>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default WorkerConsole
