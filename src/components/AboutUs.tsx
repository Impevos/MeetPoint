import TopNavBar from './TopNavBar'
import Footer from './Footer'

function AboutUs() {
  return (
    <div className="min-h-screen bg-slate-50">
      <TopNavBar />

      <main className="min-h-[calc(100vh-140px)]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">

          {/* HEADER */}
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-600">
              ABOUT MEETPOINT
            </span>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Discover more.
              <br />
              <span className="text-violet-500">
                Experience more.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-500">
              MeetPoint is an event discovery platform that brings people
              and experiences together in one place. We make it easier to
              find events that match your interests and discover something new.
            </p>
          </div>

          {/* CARDS */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {/* WHAT WE DO */}
            <section
              className="
                group
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-7
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-violet-200
                hover:shadow-md
              "
            >
              <div
                className="
                  mb-5
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-violet-50
                  text-violet-600
                  transition-colors
                  duration-300
                  group-hover:bg-violet-100
                "
              >
                <span className="material-symbols-outlined">
                  explore
                </span>
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                What We Do?
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                MeetPoint helps you discover events, explore different
                categories, join experiences, and find opportunities to
                connect with people who share your interests.
              </p>
            </section>

            {/* WHY MEETPOINT */}
            <section
              className="
                group
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-7
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-blue-200
                hover:shadow-md
              "
            >
              <div
                className="
                  mb-5
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-blue-50
                  text-blue-600
                  transition-colors
                  duration-300
                  group-hover:bg-blue-100
                "
              >
                <span className="material-symbols-outlined">
                  groups
                </span>
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                Why MeetPoint?
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Finding the right event shouldn't be complicated. MeetPoint
                brings events and people together to make discovering new
                experiences simpler, easier, and more enjoyable.
              </p>
            </section>

          </div>

          {/* VISION */}
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <span className="material-symbols-outlined">
                  lightbulb
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Our Vision
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                  We believe every event can be the beginning of a new
                  experience, connection, or idea. Our vision is to bring
                  people, communities, and meaningful events together in
                  one place.
                </p>
              </div>

            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AboutUs