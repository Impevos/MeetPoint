import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import EventCard from './EventCard'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import DatePicker from './DatePicker'

import {
  EVENTS,
  EVENT_CATEGORIES,
  loadEventsFromSupabase,
  type EventCategory,
} from '../data/events'

type PriceFilter = 'all' | 'free' | 'paid'
type DateFilter = 'any' | 'week' | 'month'
type SortOption = 'popular' | 'date' | 'price'

const PRICE_OPTIONS: {
  value: PriceFilter
  labelKey: string
}[] = [
  {
    value: 'all',
    labelKey: 'events.browse.anyPrice',
  },
  {
    value: 'free',
    labelKey: 'events.browse.free',
  },
  {
    value: 'paid',
    labelKey: 'events.browse.paid',
  },
]

const DATE_OPTIONS: {
  value: DateFilter
  labelKey: string
}[] = [
  {
    value: 'any',
    labelKey: 'events.browse.anyDate',
  },
  {
    value: 'week',
    labelKey: 'events.browse.next7',
  },
  {
    value: 'month',
    labelKey: 'events.browse.next30',
  },
]

const SORT_OPTIONS: {
  value: SortOption
  labelKey: string
}[] = [
  {
    value: 'popular',
    labelKey: 'events.browse.mostPopular',
  },
  {
    value: 'date',
    labelKey: 'events.browse.soonest',
  },
  {
    value: 'price',
    labelKey: 'events.browse.lowestPrice',
  },
]

const POPULAR_COUNT = 3

function daysFromToday(startDate: string) {
  const start = new Date(
    `${startDate}T00:00:00`,
  ).getTime()

  const today = new Date()

  today.setHours(
    0,
    0,
    0,
    0,
  )

  return Math.round(
    (start - today.getTime()) /
      86_400_000,
  )
}

function FilterSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      className="
        border-t
        border-slate-200/80
        pt-5
        mt-5
      "
      initial={{
        opacity: 0,
        y: 12,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.45,
      }}
    >
      <div
        className="
          mb-3
          text-xs
          font-bold
          uppercase
          tracking-wider
          text-slate-400
        "
      >
        {title}
      </div>

      <div className="space-y-1">
        {children}
      </div>
    </motion.div>
  )
}

function BrowseEvents() {
  const { t } = useTranslation()
  // =========================================================
  // URL PARAMS
  // =========================================================

  const [searchParams] =
    useSearchParams()

  const initialSearch =
    searchParams.get('search') ?? ''

  const initialLocation =
    searchParams.get('location') ?? ''

  const initialDate =
    searchParams.get('date')

  // =========================================================
  // INITIAL DATE
  // =========================================================

  const initialSelectedDate =
    initialDate
      ? (() => {
          const parsedDate =
            new Date(
              `${initialDate}T00:00:00`,
            )

          return Number.isNaN(
            parsedDate.getTime(),
          )
            ? undefined
            : parsedDate
        })()
      : undefined

  // =========================================================
  // FILTER STATES
  // =========================================================

  const [search, setSearch] =
    useState(initialSearch)

  const [location, setLocation] =
    useState(initialLocation)

  const [categories, setCategories] =
    useState<EventCategory[]>([])

  const [price, setPrice] =
    useState<PriceFilter>('all')

  const [dateRange, setDateRange] =
    useState<DateFilter>(
      initialSelectedDate
        ? 'any'
        : 'any',
    )

  const [selectedDate, setSelectedDate] =
    useState<Date | undefined>(
      initialSelectedDate,
    )

  const [sort, setSort] =
    useState<SortOption>('popular')

  // =========================================================
  // REFRESH FROM SUPABASE
  // =========================================================
  // App boot already fetched events once, but that cache can go stale —
  // e.g. an organizer publishes a new event after the app already loaded.
  // Re-fetch every time this page is visited so newly published events show up.

  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let cancelled = false

    loadEventsFromSupabase().then(() => {
      if (!cancelled) setRefreshKey((key) => key + 1)
    })

    return () => {
      cancelled = true
    }
  }, [])

  // =========================================================
  // ACTIVE FILTERS
  // =========================================================

  const hasActiveFilters =
    search.trim() !== '' ||
    location.trim() !== '' ||
    categories.length > 0 ||
    price !== 'all' ||
    dateRange !== 'any' ||
    selectedDate !== undefined

  // =========================================================
  // CATEGORY
  // =========================================================

  function toggleCategory(
    category: EventCategory,
  ) {
    setCategories((current) =>
      current.includes(category)
        ? current.filter(
            (item) =>
              item !== category,
          )
        : [...current, category],
    )
  }

  // =========================================================
  // CLEAR
  // =========================================================

  function clearFilters() {
    setSearch('')
    setLocation('')
    setCategories([])
    setPrice('all')
    setDateRange('any')
    setSelectedDate(undefined)
    setSort('popular')
  }

  // =========================================================
  // POPULAR EVENTS
  // =========================================================

  const popularEvents =
    useMemo(
      () =>
        [...EVENTS]
          .sort(
            (a, b) =>
              b.attendees -
              a.attendees,
          )
          .slice(
            0,
            POPULAR_COUNT,
          ),
      [refreshKey],
    )

  // =========================================================
  // FILTER EVENTS
  // =========================================================

  const visibleEvents =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase()

      const locationQuery =
        location
          .trim()
          .toLowerCase()

      const filtered =
        EVENTS.filter(
          (event) => {
            // -----------------------------------------------
            // SEARCH
            // -----------------------------------------------

            if (
              query &&
              !`${event.title} ${event.description} ${event.category}`
                .toLowerCase()
                .includes(query)
            ) {
              return false
            }

            // -----------------------------------------------
            // LOCATION
            // -----------------------------------------------

            if (
              locationQuery &&
              !event.location
                .toLowerCase()
                .includes(
                  locationQuery,
                )
            ) {
              return false
            }

            // -----------------------------------------------
            // CATEGORY
            // -----------------------------------------------

            if (
              categories.length >
                0 &&
              !categories.includes(
                event.category,
              )
            ) {
              return false
            }

            // -----------------------------------------------
            // PRICE
            // -----------------------------------------------

            if (
              price === 'free' &&
              event.price !== 0
            ) {
              return false
            }

            if (
              price === 'paid' &&
              event.price === 0
            ) {
              return false
            }

            // -----------------------------------------------
            // EXACT DATE FROM CALENDAR
            // -----------------------------------------------

            if (selectedDate) {
              const year =
                selectedDate.getFullYear()

              const month =
                String(
                  selectedDate.getMonth() +
                    1,
                ).padStart(2, '0')

              const day =
                String(
                  selectedDate.getDate(),
                ).padStart(2, '0')

              const selectedDateString =
                `${year}-${month}-${day}`

              if (
                event.startDate !==
                selectedDateString
              ) {
                return false
              }
            }

            // -----------------------------------------------
            // DATE RANGE
            // -----------------------------------------------

            if (
              !selectedDate &&
              dateRange !== 'any'
            ) {
              const days =
                daysFromToday(
                  event.startDate,
                )

              const limit =
                dateRange ===
                'week'
                  ? 7
                  : 30

              if (
                days < 0 ||
                days > limit
              ) {
                return false
              }
            }

            return true
          },
        )

      // =====================================================
      // SORT
      // =====================================================

      return filtered.sort(
        (a, b) => {
          if (
            sort === 'date'
          ) {
            return a.startDate.localeCompare(
              b.startDate,
            )
          }

          if (
            sort === 'price'
          ) {
            return (
              a.price -
              b.price
            )
          }

          return (
            b.attendees -
            a.attendees
          )
        },
      )
    }, [
      search,
      location,
      categories,
      price,
      dateRange,
      selectedDate,
      sort,
      refreshKey,
    ])

  return (
    <div className="min-h-screen flex flex-col">
      {/* ===================================================
          NAVBAR
      =================================================== */}

      <TopNavBar />

      <main className="flex-grow flex flex-col items-center w-full">
        {/* ===================================================
            HEADER
        =================================================== */}

        <section
          className="
            w-full
            relative
            flex
            flex-col
            items-center
            px-margin-mobile
            md:px-margin-desktop
            pt-stack-xl
            pb-stack-lg
            bg-surface-container-low
            overflow-hidden
          "
        >
          <div className="absolute inset-0 bg-grid-pattern opacity-50" />

          <div
            className="
              absolute
              -top-24
              -right-24
              w-96
              h-96
              bg-primary/10
              rounded-full
              blur-3xl
              pointer-events-none
            "
          />

          <div
            className="
              relative
              z-10
              max-w-container-max
              w-full
              flex
              flex-col
              space-y-stack-md
            "
          >
            <div className="flex flex-col space-y-stack-xs">
              <motion.h1
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.55,
                }}
                className="
                  font-headline-lg
                  text-headline-lg
                  text-on-surface
                "
              >
                {t('events.browse.title')}
              </motion.h1>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.08,
                  duration: 0.5,
                }}
                className="
                  font-body-md
                  text-body-md
                  text-on-surface-variant
                "
              >
                {t('events.browse.subtitle')}
              </motion.p>
            </div>

            {/* =================================================
                SEARCH
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.15,
                duration: 0.55,
              }}
              className="
                w-full
                bg-surface-lowest
                rounded-2xl
                shadow-modal
                p-2
                flex
                flex-col
                md:flex-row
                items-center
                gap-2
                border
                border-outline-variant
              "
            >
              {/* SEARCH */}

              <div
                className="
                  flex-1
                  w-full
                  flex
                  items-center
                  px-4
                  h-12
                  rounded-xl
                  bg-surface
                  hover:bg-surface-variant/50
                  transition-colors
                  border
                  border-transparent
                  focus-within:border-primary
                  focus-within:ring-1
                  focus-within:ring-primary
                "
              >
                <span
                  className="
                    material-symbols-outlined
                    text-outline
                    mr-2
                  "
                >
                  search
                </span>

                <input
                  className="
                    w-full
                    bg-transparent
                    border-none
                    focus:ring-0
                    text-body-md
                    text-on-surface
                    placeholder:text-outline
                    font-body-md
                    h-full
                  "
                  placeholder={t('events.browse.searchPlaceholder')}
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value,
                    )
                  }
                />
              </div>

              <div className="hidden md:block w-[1px] h-8 bg-outline-variant" />

              {/* LOCATION */}

              <div
                className="
                  flex-1
                  w-full
                  flex
                  items-center
                  px-4
                  h-12
                  rounded-xl
                  bg-surface
                  hover:bg-surface-variant/50
                  transition-colors
                  border
                  border-transparent
                  focus-within:border-primary
                  focus-within:ring-1
                  focus-within:ring-primary
                "
              >
                <span
                  className="
                    material-symbols-outlined
                    text-outline
                    mr-2
                  "
                >
                  location_on
                </span>

                <input
                  className="
                    w-full
                    bg-transparent
                    border-none
                    focus:ring-0
                    text-body-md
                    text-on-surface
                    placeholder:text-outline
                    font-body-md
                    h-full
                  "
                  placeholder={t('events.browse.locationPlaceholder')}
                  type="text"
                  value={location}
                  onChange={(event) =>
                    setLocation(
                      event.target.value,
                    )
                  }
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===================================================
            CONTENT
        =================================================== */}

        <div
          className="
            w-full
            max-w-container-max
            px-margin-mobile
            md:px-margin-desktop
            py-stack-lg
            grid
            grid-cols-1
            lg:grid-cols-[280px_1fr]
            gap-gutter
            items-start
          "
        >
          {/* =================================================
              FILTER SIDEBAR
          ================================================= */}

          <motion.aside
            initial={{
              opacity: 0,
              x: -25,
              filter: 'blur(6px)',
            }}
            animate={{
              opacity: 1,
              x: 0,
              filter: 'blur(0px)',
            }}
            transition={{
              duration: 0.65,
              ease: [
                0.16,
                1,
                0.3,
                1,
              ],
            }}
            className="
              group
              relative
              w-full
              lg:sticky
              lg:top-20
              max-h-[calc(100vh-110px)]
              overflow-y-auto
              overflow-x-hidden
              bg-white
              border
              border-slate-200/80
              rounded-3xl
              shadow-sm
              p-6
              [&::-webkit-scrollbar]:w-1.5
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-violet-200
              hover:[&::-webkit-scrollbar-thumb]:bg-violet-400
            "
          >
            <div
              className="
                pointer-events-none
                absolute
                -top-20
                -right-20
                h-40
                w-40
                rounded-full
                bg-violet-500/10
                blur-3xl
                transition-all
                duration-700
                group-hover:bg-violet-500/15
              "
            />

            <div className="relative z-10">
              {/* FILTER HEADER */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  pb-1
                "
              >
                <motion.div
                  className="
                    flex
                    items-center
                    gap-2
                  "
                  whileHover={{
                    x: 2,
                  }}
                >
                  <motion.span
                    className="
                      material-symbols-outlined
                      text-[19px]
                      text-violet-600
                    "
                    animate={{
                      rotate: [
                        0,
                        8,
                        -8,
                        0,
                      ],
                      scale: [
                        1,
                        1.08,
                        1,
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    tune
                  </motion.span>

                  <span
                    className="
                      font-headline-md
                      text-headline-md
                      text-on-surface
                    "
                  >
                    {t('events.browse.filters')}
                  </span>
                </motion.div>

                {hasActiveFilters && (
                  <motion.button
                    type="button"
                    onClick={
                      clearFilters
                    }
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    whileHover={{
                      x: 2,
                      scale: 1.04,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="
                      text-[11px]
                      font-bold
                      text-violet-600
                      transition-colors
                      hover:text-violet-800
                    "
                  >
                    {t('events.browse.clearAll')}
                  </motion.button>
                )}
              </div>

              {/* =================================================
                  CATEGORY
              ================================================= */}

              <FilterSection title={t('events.browse.category')}>
                {EVENT_CATEGORIES.map(
                  (
                    category,
                    index,
                  ) => {
                    const selected =
                      categories.includes(
                        category,
                      )

                    return (
                      <motion.label
                        key={
                          category
                        }
                        initial={{
                          opacity: 0,
                          x: -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay:
                            0.08 +
                            index *
                              0.045,
                          duration: 0.35,
                        }}
                        whileHover={{
                          x: 4,
                        }}
                        className={`group/item relative flex items-center gap-3 cursor-pointer rounded-xl px-3 py-2.5 text-sm transition-all duration-300 ${
                          selected
                            ? 'bg-violet-50 text-violet-700'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <span
                          className={`absolute left-0 h-5 w-[3px] rounded-full bg-violet-500 transition-all duration-300 ${
                            selected
                              ? 'opacity-100 scale-y-100'
                              : 'opacity-0 scale-y-0'
                          }`}
                        />

                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-md border transition-all duration-300 ${
                            selected
                              ? 'border-violet-500 bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.3)]'
                              : 'border-slate-300 bg-white group-hover/item:border-violet-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={
                              selected
                            }
                            onChange={() =>
                              toggleCategory(
                                category,
                              )
                            }
                            className="sr-only"
                          />

                          {selected && (
                            <motion.span
                              initial={{
                                opacity: 0,
                                scale: 0,
                              }}
                              animate={{
                                opacity: 1,
                                scale: 1,
                              }}
                              className="
                                material-symbols-outlined
                                text-[12px]
                                font-bold
                                text-white
                              "
                            >
                              check
                            </motion.span>
                          )}
                        </span>

                        <span>
                          {t(`events.categories.${category}`)}
                        </span>
                      </motion.label>
                    )
                  },
                )}
              </FilterSection>

              {/* =================================================
                  PRICE
              ================================================= */}

              <FilterSection title={t('events.browse.price')}>
                {PRICE_OPTIONS.map(
                  (
                    option,
                    index,
                  ) => {
                    const selected =
                      price ===
                      option.value

                    return (
                      <motion.label
                        key={
                          option.value
                        }
                        initial={{
                          opacity: 0,
                          x: -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay:
                            0.08 +
                            index *
                              0.06,
                          duration: 0.35,
                        }}
                        whileHover={{
                          x: 4,
                        }}
                        className={`group/item relative flex items-center gap-3 cursor-pointer rounded-xl px-3 py-2.5 text-sm transition-all duration-300 ${
                          selected
                            ? 'bg-violet-50 text-violet-700'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <span
                          className={`absolute left-0 h-5 w-[3px] rounded-full bg-violet-500 transition-all duration-300 ${
                            selected
                              ? 'opacity-100 scale-y-100'
                              : 'opacity-0 scale-y-0'
                          }`}
                        />

                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 ${
                            selected
                              ? 'border-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.25)]'
                              : 'border-slate-300 group-hover/item:border-violet-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="price"
                            checked={
                              selected
                            }
                            onChange={() =>
                              setPrice(
                                option.value,
                              )
                            }
                            className="sr-only"
                          />

                          {selected && (
                            <motion.span
                              initial={{
                                scale: 0,
                              }}
                              animate={{
                                scale: 1,
                              }}
                              className="
                                h-2
                                w-2
                                rounded-full
                                bg-violet-500
                              "
                            />
                          )}
                        </span>

                        <span>
                          {t(option.labelKey)}
                        </span>
                      </motion.label>
                    )
                  },
                )}
              </FilterSection>

              {/* =================================================
                  DATE
              ================================================= */}

              <FilterSection title={t('events.browse.date')}>
                {DATE_OPTIONS.map(
                  (
                    option,
                    index,
                  ) => {
                    const selected =
                      dateRange ===
                      option.value

                    return (
                      <motion.label
                        key={
                          option.value
                        }
                        initial={{
                          opacity: 0,
                          x: -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay:
                            0.08 +
                            index *
                              0.06,
                          duration: 0.35,
                        }}
                        whileHover={{
                          x: 4,
                        }}
                        className={`group/item relative flex items-center gap-3 cursor-pointer rounded-xl px-3 py-2.5 text-sm transition-all duration-300 ${
                          selected
                            ? 'bg-violet-50 text-violet-700'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <span
                          className={`absolute left-0 h-5 w-[3px] rounded-full bg-violet-500 transition-all duration-300 ${
                            selected
                              ? 'opacity-100 scale-y-100'
                              : 'opacity-0 scale-y-0'
                          }`}
                        />

                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 ${
                            selected
                              ? 'border-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.25)]'
                              : 'border-slate-300 group-hover/item:border-violet-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="date"
                            checked={
                              selected
                            }
                            onChange={() => {
                              setDateRange(
                                option.value,
                              )

                              setSelectedDate(
                                undefined,
                              )
                            }}
                            className="sr-only"
                          />

                          {selected && (
                            <motion.span
                              initial={{
                                scale: 0,
                              }}
                              animate={{
                                scale: 1,
                              }}
                              className="
                                h-2
                                w-2
                                rounded-full
                                bg-violet-500
                              "
                            />
                          )}
                        </span>

                        <span>
                          {t(option.labelKey)}
                        </span>
                      </motion.label>
                    )
                  },
                )}

                {/* DATE PICKER */}

                <div className="mt-3">
                  <DatePicker
                    selected={
                      selectedDate
                    }
                    onSelect={(
                      date,
                    ) => {
                      setSelectedDate(
                        date,
                      )

                      if (date) {
                        setDateRange(
                          'any',
                        )
                      }
                    }}
                  />
                </div>
              </FilterSection>
            </div>
          </motion.aside>

          {/* =================================================
              EVENTS
          ================================================= */}

          <div className="flex flex-col space-y-stack-xl">
            {/* POPULAR */}

            {!hasActiveFilters && (
              <section className="flex flex-col space-y-stack-lg">
                <div
                  className="
                    flex
                    items-end
                    justify-between
                    border-b
                    border-outline-variant
                    pb-4
                  "
                >
                  <div>
                    <h2
                      className="
                        font-headline-lg
                        text-headline-lg
                        text-on-surface
                      "
                    >
                      {t('events.browse.popularTitle')}
                    </h2>

                    <p
                      className="
                        font-body-md
                        text-body-md
                        text-on-surface-variant
                        mt-1
                      "
                    >
                      {t('events.browse.popularSubtitle')}
                    </p>
                  </div>

                  <span
                    className="
                      hidden
                      md:flex
                      items-center
                      gap-1
                      font-label-md
                      text-label-md
                      text-primary
                    "
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      trending_up
                    </span>

                    {t('events.browse.trending')}
                  </span>
                </div>

                <div
                  className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    xl:grid-cols-3
                    gap-gutter
                  "
                >
                  {popularEvents.map(
                    (event) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        showAttendees
                      />
                    ),
                  )}
                </div>
              </section>
            )}

            {/* ALL EVENTS */}

            <section className="flex flex-col space-y-stack-lg">
              <div
                className="
                  flex
                  flex-col
                  sm:flex-row
                  sm:items-end
                  sm:justify-between
                  gap-stack-sm
                  border-b
                  border-outline-variant
                  pb-4
                "
              >
                <div>
                  <h2
                    className="
                      font-headline-lg
                      text-headline-lg
                      text-on-surface
                    "
                  >
                    {t('events.browse.allEvents')}
                  </h2>

                  <p
                    className="
                      font-body-md
                      text-body-md
                      text-on-surface-variant
                      mt-1
                    "
                  >
                    {visibleEvents.length}{' '}
                    {visibleEvents.length ===
                    1
                      ? 'event'
                      : 'events'}{' '}
                    found
                  </p>
                </div>

                <label
                  className="
                    flex
                    items-center
                    gap-stack-sm
                    font-body-sm
                    text-body-sm
                    text-on-surface-variant
                  "
                >
                  {t('events.browse.sortBy')}

                  <select
                    value={sort}
                    onChange={(event) =>
                      setSort(
                        event.target
                          .value as SortOption,
                      )
                    }
                    className="
                      h-10
                      px-3
                      rounded-lg
                      bg-surface-lowest
                      border
                      border-outline-variant
                      font-label-md
                      text-label-md
                      text-on-surface
                      focus:border-primary
                      focus:ring-1
                      focus:ring-primary
                    "
                  >
                    {SORT_OPTIONS.map(
                      (option) => (
                        <option
                          key={
                            option.value
                          }
                          value={
                            option.value
                          }
                        >
                          {
                            t(option.labelKey)
                          }
                        </option>
                      ),
                    )}
                  </select>
                </label>
              </div>

              {visibleEvents.length >
              0 ? (
                <div
                  className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    xl:grid-cols-3
                    gap-gutter
                  "
                >
                  {visibleEvents.map(
                    (event) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        showAttendees
                      />
                    ),
                  )}
                </div>
              ) : (
                <div
                  className="
                    flex
                    flex-col
                    items-center
                    text-center
                    gap-stack-sm
                    bg-surface-lowest
                    border
                    border-outline-variant
                    border-dashed
                    rounded-2xl
                    py-stack-xl
                    px-6
                  "
                >
                  <span
                    className="
                      material-symbols-outlined
                      text-[40px]
                      text-outline
                    "
                  >
                    event_busy
                  </span>

                  <h3
                    className="
                      font-headline-md
                      text-headline-md
                      text-on-surface
                    "
                  >
                    {t('events.browse.emptyTitle')}
                  </h3>

                  <p
                    className="
                      font-body-sm
                      text-body-sm
                      text-on-surface-variant
                      max-w-sm
                    "
                  >
                    {t('events.browse.emptySubtitle')}
                  </p>

                  <button
                    type="button"
                    onClick={
                      clearFilters
                    }
                    className="
                      mt-stack-sm
                      px-6
                      h-12
                      bg-primary
                      text-on-primary
                      rounded-xl
                      font-label-md
                      text-label-md
                      hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)]
                      transition-all
                    "
                  >
                    {t('events.browse.clearFilters')}
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default BrowseEvents