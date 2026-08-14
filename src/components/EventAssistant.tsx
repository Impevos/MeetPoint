import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  BUDGET_CHOICES,
  MOOD_CHOICES,
  TIMING_CHOICES,
  moodReply,
  suggestEvents,
  type Answers,
  type Budget,
  type Choice,
  type Mood,
  type Timing,
} from '../data/assistant'
import { formatPrice, type EventItem } from '../data/events'

/** Asistanın anlamlı olmadığı bölümler: yönetim, çalışan ve hesap ekranları */
const HIDDEN_PREFIXES = [
  '/admin',
  '/worker',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/organizer-onboarding',
  '/dashboard',
]

type Message = {
  id: number
  from: 'bot' | 'user'
  text: string
  /** Yalnızca öneri mesajlarında dolu */
  events?: EventItem[]
}

function EventCardMini({ event }: { event: EventItem }) {
  return (
    <Link
      to={`/events/${event.id}`}
      className="flex items-center gap-3 p-3 rounded-xl bg-surface-lowest border border-outline-variant hover:border-primary transition-colors group"
    >
      <div
        className="w-12 h-12 rounded-lg bg-surface-variant bg-cover bg-center shrink-0"
        style={{ backgroundImage: `url('${event.image}')` }}
      />
      <div className="min-w-0 flex-1">
        <p className="font-label-md text-label-md text-on-surface truncate group-hover:text-primary transition-colors">
          {event.title}
        </p>
        <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
          {event.date} · {event.location} · {formatPrice(event.price)}
        </p>
      </div>
      <span className="material-symbols-outlined text-[18px] text-on-surface-variant shrink-0" aria-hidden="true">
        arrow_forward
      </span>
    </Link>
  )
}

function EventAssistant() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'bot', text: t('assistant.greeting') }])
  const [answers, setAnswers] = useState<Answers>({})
  if (HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return null

  function push(...items: Omit<Message, 'id'>[]) {
    setMessages((current) => {
      let nextId = current.length
      return [...current, ...items.map((item) => ({ ...item, id: nextId++ }) as Message)]
    })
  }

  function handleMood(choice: Choice<Mood>) {
    setAnswers({ mood: choice.value })
    push(
      { from: 'user', text: t(choice.labelKey) },
      { from: 'bot', text: moodReply(choice.value) },
      { from: 'bot', text: t('assistant.askBudget') },
    )
  }

  function handleBudget(choice: Choice<Budget>) {
    setAnswers((current) => ({ ...current, budget: choice.value }))
    push({ from: 'user', text: t(choice.labelKey) }, { from: 'bot', text: t('assistant.askTiming') })
  }

  function handleTiming(choice: Choice<Timing>) {
    const complete = { ...answers, timing: choice.value } as Required<Answers>
    setAnswers(complete)

    const { events, relaxed } = suggestEvents(complete)

    push(
      { from: 'user', text: t(choice.labelKey) },
      {
        from: 'bot',
        text: relaxed
          ? t('assistant.noExactMatch')
          : t('assistant.hereIsWhat'),
        events,
      },
    )
  }

  function reset() {
    setAnswers({})
    setMessages([{ id: 0, from: 'bot', text: t('assistant.greeting') }])
  }

  const step = answers.mood === undefined ? 'mood' : answers.budget === undefined ? 'budget' : answers.timing === undefined ? 'timing' : 'done'

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        aria-label={open ? t('assistant.closeAria') : t('assistant.openAria')}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-primary text-on-primary shadow-modal flex items-center justify-center hover:shadow-lifted transition-shadow"
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          {open ? 'close' : 'chat'}
        </span>
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-[min(360px,calc(100vw-3rem))] max-h-[min(560px,calc(100vh-8rem))] flex flex-col bg-surface-lowest border border-outline-variant rounded-2xl shadow-modal overflow-hidden">
          <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-outline-variant bg-surface-container-low">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
                auto_awesome
              </span>
              <span className="font-label-md text-label-md text-on-surface">{t('assistant.title')}</span>
            </div>
            {step === 'done' && (
              <button
                type="button"
                onClick={reset}
                className="font-label-md text-label-md text-primary hover:underline"
              >
                {t('assistant.startOver')}
              </button>
            )}
          </div>

          {/* Liste ters sırada dizilir: flex-col-reverse ile tarayıcı yeni
              mesaj geldiğinde görünümü kendiliğinden altta tutar, JavaScript
              ile kaydırmaya gerek kalmaz. */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col-reverse gap-stack-sm">
            {[...messages].reverse().map((message) => (
              <div key={message.id} className="flex flex-col gap-stack-sm">
                <p
                  className={`font-body-sm text-body-sm px-3 py-2 rounded-xl max-w-[85%] ${
                    message.from === 'bot'
                      ? 'bg-surface-container text-on-surface self-start'
                      : 'bg-primary text-on-primary self-end'
                  }`}
                >
                  {message.text}
                </p>
                {message.events && (
                  <div className="flex flex-col gap-stack-sm">
                    {message.events.map((event) => (
                      <EventCardMini key={event.id} event={event} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {step !== 'done' && (
            <div className="border-t border-outline-variant p-3 flex flex-wrap gap-2 bg-surface-container-low">
              {step === 'mood' &&
                MOOD_CHOICES.map((choice) => (
                  <ChoiceButton key={choice.value} choice={choice} onSelect={() => handleMood(choice)} />
                ))}
              {step === 'budget' &&
                BUDGET_CHOICES.map((choice) => (
                  <ChoiceButton key={choice.value} choice={choice} onSelect={() => handleBudget(choice)} />
                ))}
              {step === 'timing' &&
                TIMING_CHOICES.map((choice) => (
                  <ChoiceButton key={choice.value} choice={choice} onSelect={() => handleTiming(choice)} />
                ))}
            </div>
          )}

          {step === 'done' && (
            <div className="border-t border-outline-variant p-3 bg-surface-container-low">
              <Link
                to="/events"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-1 h-10 rounded-xl border border-primary text-primary font-label-md text-label-md hover:bg-primary/5 transition-colors"
              >
                {t('assistant.browseAll')}
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          )}
        </div>
      )}
    </>
  )
}

function ChoiceButton<T>({ choice, onSelect }: { choice: Choice<T>; onSelect: () => void }) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex items-center gap-1.5 px-3 h-9 rounded-full border border-outline-variant bg-surface-lowest font-label-md text-label-md text-on-surface hover:border-primary hover:text-primary transition-colors"
    >
      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
        {choice.icon}
      </span>
      {t(choice.labelKey)}
    </button>
  )
}

export default EventAssistant
