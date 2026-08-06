import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import EventCard from './EventCard'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { EVENTS, EVENT_CATEGORIES, type EventCategory } from '../data/events'

type PriceFilter = 'all' | 'free' | 'paid'
type DateFilter = 'any' | 'week' | 'month'
type SortOption = 'popular' | 'date' | 'price'

const PRICE_OPTIONS: { value: PriceFilter; label: string }[] = [
  { value: 'all', label: 'Any price' },
  { value: 'free', label: 'Free' },
  { value: 'paid', label: 'Paid' },
]

const DATE_OPTIONS: { value: DateFilter; label: string }[] = [
  { value: 'any', label: 'Any date' },
  { value: 'week', label: 'Next 7 days' },
  { value: 'month', label: 'Next 30 days' },
]

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Most popular' },
  { value: 'date', label: 'Soonest' },
  { value: 'price', label: 'Lowest price' },
]

const POPULAR_COUNT = 3

function daysFromToday(startDate: string) {
  const start = new Date(`${startDate}T00:00:00`).getTime()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((start - today.getTime()) / 86_400_000)
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-stack-sm py-stack-md border-t border-outline-variant/60 first:border-t-0 first:pt-0">
      <span className="font-label-md text-label-md text-on-surface">{title}</span>
      {children}
    </div>
  )
}

function BrowseEvents() {

  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')

  const normalizedCategory = EVENT_CATEGORIES.find(
  (category) =>
    category.toLowerCase() === categoryFromUrl?.toLowerCase()
);


  const [categories, setCategories] = useState<EventCategory[]>(
    normalizedCategory
      ? [normalizedCategory]
      : []
  );
  const [price, setPrice] = useState<PriceFilter>('all')
  const [dateRange, setDateRange] = useState<DateFilter>('any')
  const [sort, setSort] = useState<SortOption>('popular')

  const hasActiveFilters =
    search !== '' || location !== '' || categories.length > 0 || price !== 'all' || dateRange !== 'any'

  function toggleCategory(category: EventCategory) {
    setCategories((current) =>
      current.includes(category) ? current.filter((item) => item !== category) : [...current, category],
    )
  }

  function clearFilters() {
    setSearch('')
    setLocation('')
    setCategories([])
    setPrice('all')
    setDateRange('any')
  }

  const popularEvents = useMemo(
    () => [...EVENTS].sort((a, b) => b.attendees - a.attendees).slice(0, POPULAR_COUNT),
    [],
  )

  const visibleEvents = useMemo(() => {
    const query = search.trim().toLowerCase()
    const locationQuery = location.trim().toLowerCase()

    const filtered = EVENTS.filter((event) => {
      if (query && !`${event.title} ${event.description}`.toLowerCase().includes(query)) return false
      if (locationQuery && !event.location.toLowerCase().includes(locationQuery)) return false
      if (categories.length > 0 && !categories.includes(event.category)) return false
      if (price === 'free' && event.price !== 0) return false
      if (price === 'paid' && event.price === 0) return false
      if (dateRange !== 'any') {
        const days = daysFromToday(event.startDate)
        const limit = dateRange === 'week' ? 7 : 30
        if (days < 0 || days > limit) return false
      }
      return true
    })

    return filtered.sort((a, b) => {
      if (sort === 'date') return a.startDate.localeCompare(b.startDate)
      if (sort === 'price') return a.price - b.price
      return b.attendees - a.attendees
    })
  }, [search, location, categories, price, dateRange, sort])

  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow flex flex-col items-center w-full">
        {/* Page header + search */}
        <section className="w-full relative flex flex-col items-center px-margin-mobile md:px-margin-desktop pt-stack-xl pb-stack-lg bg-surface-container-low overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-50" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-container-max w-full flex flex-col space-y-stack-md">
            <div className="flex flex-col space-y-stack-xs">
              <h1 className="font-headline-lg text-headline-lg text-on-surface">Browse Events</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Explore what's happening — filter by category, date, and location to find your next experience.
              </p>
            </div>

            <div className="w-full bg-surface-lowest rounded-2xl shadow-modal p-2 flex flex-col md:flex-row items-center gap-2 border border-outline-variant">
              <div className="flex-1 w-full flex items-center px-4 h-12 rounded-xl bg-surface hover:bg-surface-variant/50 transition-colors border border-transparent focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                <span className="material-symbols-outlined text-outline mr-2">search</span>
                <input
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md text-on-surface placeholder:text-outline font-body-md h-full"
                  placeholder="Search events by name..."
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
              <div className="hidden md:block w-[1px] h-8 bg-outline-variant" />
              <div className="flex-1 w-full flex items-center px-4 h-12 rounded-xl bg-surface hover:bg-surface-variant/50 transition-colors border border-transparent focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                <span className="material-symbols-outlined text-outline mr-2">location_on</span>
                <input
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md text-on-surface placeholder:text-outline font-body-md h-full"
                  placeholder="Location"
                  type="text"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="w-full max-w-container-max px-margin-mobile md:px-margin-desktop py-stack-lg grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-gutter items-start">
          {/* Filters */}
          <aside className="w-full bg-surface-lowest border border-outline-variant rounded-2xl shadow-glow p-6 lg:sticky lg:top-20">
            <div className="flex items-center justify-between pb-stack-md">
              <span className="font-headline-md text-headline-md text-on-surface">Filters</span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-label-md text-label-md text-primary hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>

            <FilterSection title="Category">
              {EVENT_CATEGORIES.map((category) => (
                <label
                  key={category}
                  className="flex items-center gap-stack-sm font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={categories.includes(category)}
                    onChange={() => toggleCategory(category)}
                    className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary accent-primary"
                  />
                  {category}
                </label>
              ))}
            </FilterSection>

            <FilterSection title="Price">
              {PRICE_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-stack-sm font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <input
                    type="radio"
                    name="price"
                    checked={price === option.value}
                    onChange={() => setPrice(option.value)}
                    className="w-4 h-4 border-outline-variant text-primary focus:ring-primary accent-primary"
                  />
                  {option.label}
                </label>
              ))}
            </FilterSection>

            <FilterSection title="Date">
              {DATE_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-stack-sm font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <input
                    type="radio"
                    name="date"
                    checked={dateRange === option.value}
                    onChange={() => setDateRange(option.value)}
                    className="w-4 h-4 border-outline-variant text-primary focus:ring-primary accent-primary"
                  />
                  {option.label}
                </label>
              ))}
            </FilterSection>
          </aside>

          <div className="flex flex-col space-y-stack-xl">
            {/* Popular events — yalnızca filtresiz görünümde */}
            {!hasActiveFilters && (
              <section className="flex flex-col space-y-stack-lg">
                <div className="flex items-end justify-between border-b border-outline-variant pb-4">
                  <div>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface">Popular right now</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                      The events most people are booking this week.
                    </p>
                  </div>
                  <span className="hidden md:flex items-center gap-1 font-label-md text-label-md text-primary">
                    <span className="material-symbols-outlined text-[18px]">trending_up</span> Trending
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
                  {popularEvents.map((event) => (
                    <EventCard key={event.id} event={event} showAttendees />
                  ))}
                </div>
              </section>
            )}

            {/* All events */}
            <section className="flex flex-col space-y-stack-lg">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-stack-sm border-b border-outline-variant pb-4">
                <div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">All events</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                    {visibleEvents.length} {visibleEvents.length === 1 ? 'event' : 'events'} found
                  </p>
                </div>
                <label className="flex items-center gap-stack-sm font-body-sm text-body-sm text-on-surface-variant">
                  Sort by
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value as SortOption)}
                    className="h-10 px-3 rounded-lg bg-surface-lowest border border-outline-variant font-label-md text-label-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {visibleEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
                  {visibleEvents.map((event) => (
                    <EventCard key={event.id} event={event} showAttendees />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center text-center gap-stack-sm bg-surface-lowest border border-outline-variant border-dashed rounded-2xl py-stack-xl px-6">
                  <span className="material-symbols-outlined text-[40px] text-outline">event_busy</span>
                  <h3 className="font-headline-md text-headline-md text-on-surface">No events match your filters</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
                    Try widening your search — remove a category or switch the date range back to any date.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-stack-sm px-6 h-12 bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all"
                  >
                    Clear all filters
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
