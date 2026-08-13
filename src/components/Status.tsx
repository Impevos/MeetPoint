import TopNavBar from './TopNavBar'
import Footer from './Footer'

function Status() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <TopNavBar />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-6 py-14 md:px-8 md:py-20">

          {/* HEADER */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-violet-600">
              MeetPoint Status
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Everything is ready.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">
              Check the current availability of MeetPoint's main features
              and services.
            </p>
          </div>

          {/* OVERALL STATUS */}
          <div className="mx-auto mt-10 max-w-4xl">
            <div
              className="
                rounded-3xl
                border border-green-200
                bg-white
                p-5
                shadow-sm
                transition-all
                duration-300
                hover:shadow-md
                sm:p-6
              "
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50">
                    <span className="material-symbols-outlined text-[24px] text-green-600">
                      check_circle
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      All systems operational
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      MeetPoint's main features are currently available.
                    </p>
                  </div>
                </div>

                <span
                  className="
                    inline-flex
                    w-fit
                    items-center
                    gap-2
                    rounded-full
                    bg-green-50
                    px-3.5
                    py-2
                    text-xs
                    font-bold
                    text-green-700
                  "
                >
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  Operational
                </span>
              </div>
            </div>
          </div>

          {/* SERVICES */}
          <div className="mx-auto mt-6 max-w-4xl">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

              {/* SECTION TITLE */}
              <div className="border-b border-slate-100 px-6 py-5">
                <p className="text-sm font-bold text-slate-900">
                  MeetPoint Services
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Current status of the main platform features
                </p>
              </div>

              {/* MEETPOINT PLATFORM */}
              <div
                className="
                  group
                  flex
                  flex-col
                  gap-4
                  border-b
                  border-slate-100
                  px-6
                  py-5
                  transition-colors
                  duration-200
                  hover:bg-slate-50/70
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-transform duration-200 group-hover:scale-105">
                    <span className="material-symbols-outlined text-[20px]">
                      dashboard
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      MeetPoint Platform
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Core platform experience
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-[60px] sm:pl-0">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-semibold text-green-600">
                    Operational
                  </span>
                </div>
              </div>

              {/* EVENT DISCOVERY */}
              <div
                className="
                  group
                  flex
                  flex-col
                  gap-4
                  border-b
                  border-slate-100
                  px-6
                  py-5
                  transition-colors
                  duration-200
                  hover:bg-slate-50/70
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-transform duration-200 group-hover:scale-105">
                    <span className="material-symbols-outlined text-[20px]">
                      event
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Event Discovery
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Search and explore available events
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-[60px] sm:pl-0">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-semibold text-green-600">
                    Operational
                  </span>
                </div>
              </div>

              {/* ACCOUNT & AUTHENTICATION */}
              <div
                className="
                  group
                  flex
                  flex-col
                  gap-4
                  border-b
                  border-slate-100
                  px-6
                  py-5
                  transition-colors
                  duration-200
                  hover:bg-slate-50/70
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-transform duration-200 group-hover:scale-105">
                    <span className="material-symbols-outlined text-[20px]">
                      lock
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Account & Authentication
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Secure account access and sign-in
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-[60px] sm:pl-0">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-semibold text-green-600">
                    Operational
                  </span>
                </div>
              </div>

              {/* TICKETS & PAYMENTS */}
              <div
                className="
                  group
                  flex
                  flex-col
                  gap-4
                  px-6
                  py-5
                  transition-colors
                  duration-200
                  hover:bg-slate-50/70
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 transition-transform duration-200 group-hover:scale-105">
                    <span className="material-symbols-outlined text-[20px]">
                      confirmation_number
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Tickets & Payments
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Ticket booking and payment services
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-[60px] sm:pl-0">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-semibold text-green-600">
                    Operational
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* FOOTNOTE */}
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="text-xs leading-5 text-slate-400">
              MeetPoint is designed to keep your event experience simple
              and seamless.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Status