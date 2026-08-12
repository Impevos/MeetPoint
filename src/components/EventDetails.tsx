import { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import DigitalTicket from './DigitalTicket'
import { supabase } from '../lib/supabase'
import {
  formatAttendees,
  formatPrice,
  getCapacityInfo,
  getEventById,
} from '../data/events'

function generateTicketCode() {
  return `MP-TKT-${crypto
    .randomUUID()
    .replaceAll('-', '')
    .slice(0, 12)
    .toUpperCase()}`
}

function QuickInfo({
  icon,
  title,
  subtitle,
}: {
  icon: string
  title: string
  subtitle: string
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 12,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.5,
      }}
      transition={{
        duration: 0.5,
      }}
      whileHover={{
        y: -2,
      }}
      className="
        flex
        items-center
        gap-3
        min-w-[180px]
        group
      "
    >
      <div
        className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-violet-50
          text-violet-600
          transition-all
          duration-300
          group-hover:bg-violet-100
          group-hover:scale-105
        "
      >
        <span className="material-symbols-outlined text-[21px]">
          {icon}
        </span>
      </div>

      <div className="min-w-0">
        <p
          className="
            text-sm
            font-semibold
            text-slate-800
            truncate
          "
        >
          {title}
        </p>

        <p
          className="
            mt-0.5
            text-xs
            text-slate-500
            truncate
          "
        >
          {subtitle}
        </p>
      </div>
    </motion.div>
  )
}

function EventNotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff]">
      <TopNavBar />

      <main
        className="
          flex
          flex-1
          items-center
          justify-center
          px-6
          py-20
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="
            flex
            max-w-md
            flex-col
            items-center
            text-center
          "
        >
          <div
            className="
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-3xl
              bg-slate-100
              text-slate-400
              mb-6
            "
          >
            <span className="material-symbols-outlined text-[40px]">
              event_busy
            </span>
          </div>

          <h1
            className="
              text-2xl
              font-bold
              tracking-tight
              text-slate-900
            "
          >
            This event doesn't exist
          </h1>

          <p
            className="
              mt-3
              text-sm
              leading-6
              text-slate-500
            "
          >
            The link may be out of date, or the event was removed by its organizer.
          </p>

          <Link
            to="/events"
            className="
              mt-7
              inline-flex
              h-11
              items-center
              gap-2
              rounded-xl
              bg-violet-600
              px-5
              text-sm
              font-semibold
              text-white
              transition-all
              duration-300
              hover:bg-violet-700
              hover:-translate-y-0.5
              hover:shadow-lg
              hover:shadow-violet-500/20
            "
          >
            <span className="material-symbols-outlined text-[18px]">
              arrow_back
            </span>

            Browse all events
          </Link>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}

function EventDetails() {
  const { eventId } = useParams()
  const navigate = useNavigate()

  const [showLoginWarning, setShowLoginWarning] = useState(false)
  const [showDigitalTicket, setShowDigitalTicket] = useState(false)
  const [ticketCode, setTicketCode] = useState('')

  const event = eventId
    ? getEventById(eventId)
    : undefined

  /*
   * -------------------------------------------------------
   * HERO 3D / PARALLAX
   * -------------------------------------------------------
   */

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [3, -3]),
    {
      stiffness: 180,
      damping: 22,
    },
  )

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-3, 3]),
    {
      stiffness: 180,
      damping: 22,
    },
  )

  const imageX = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-8, 8]),
    {
      stiffness: 120,
      damping: 25,
    },
  )

  const imageY = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [-6, 6]),
    {
      stiffness: 120,
      damping: 25,
    },
  )

  const contentX = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-4, 4]),
    {
      stiffness: 150,
      damping: 24,
    },
  )

  const contentY = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [-3, 3]),
    {
      stiffness: 150,
      damping: 24,
    },
  )

  const glowX = useTransform(mouseX, [-0.5, 0.5], [-20, 20])
  const glowY = useTransform(mouseY, [-0.5, 0.5], [-15, 15])

  if (!event) {
    return <EventNotFound />
  }

  /*
   * EVENT CAPACITY
   */
  const joinedCount = event.attendees
  const { isFull, spotsLeft, filledPercent, almostFull } = getCapacityInfo(event)

  function handleHeroMouseMove(
    mouseEvent: React.MouseEvent<HTMLElement>,
  ) {
    const rect =
      mouseEvent.currentTarget.getBoundingClientRect()

    const x =
      (mouseEvent.clientX - rect.left) /
        rect.width -
      0.5

    const y =
      (mouseEvent.clientY - rect.top) /
        rect.height -
      0.5

    mouseX.set(x)
    mouseY.set(y)
  }

  function handleHeroMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  /*
   * JOIN FLOW WITH AUTH CHECK
   */
  async function handleJoinEvent() {
    if (isFull) return

    // Supabase Auth session & local auth controls
    const {
      data: { session },
    } = await supabase.auth.getSession()

    const isAdmin = sessionStorage.getItem('meetpoint_admin_auth') === 'true'
    const isWorker = !!sessionStorage.getItem('meetpoint_worker_auth')

    if (!session && !isAdmin && !isWorker) {
      setShowLoginWarning(true)
      setTimeout(() => {
        navigate('/login')
      }, 1800)
      return
    }

    // Free event vs Paid event route
    if (event.price === 0) {
      const code = generateTicketCode()
      setTicketCode(code)
      setShowDigitalTicket(true)
      return
    }

    navigate(`/events/${event.id}/tickets`)
  }

  if (showDigitalTicket) {
    return (
      <DigitalTicket
        event={event}
        ticketType="Free Entry"
        ticketCode={ticketCode}
        price={0}
        isPaid={false}
      />
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff]">
      <TopNavBar />

      {/* LOGIN WARNING */}
      {showLoginWarning && (
        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -20,
          }}
          className="
            fixed
            left-1/2
            top-6
            z-[100]
            w-[calc(100%-32px)]
            max-w-md
            -translate-x-1/2
          "
        >
          <div
            className="
              flex
              items-start
              gap-3
              rounded-2xl
              border
              border-violet-200
              bg-white
              px-5
              py-4
              shadow-[0_15px_40px_rgba(15,23,42,0.15)]
            "
          >
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-violet-50
                text-violet-600
              "
            >
              <span className="material-symbols-outlined text-[21px]">
                login
              </span>
            </div>

            <div>
              <p className="text-sm font-bold text-slate-900">
                Please sign in first
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                You need to be logged in to join this event.
                Redirecting you to the login page...
              </p>
            </div>
          </div>
        </motion.div>
      )}

      <main
        className="
          flex-grow
          w-full
          max-w-container-max
          mx-auto
          px-margin-mobile
          md:px-margin-desktop
          pt-6
          pb-20
        "
      >
        {/* BACK */}
        <motion.div
          initial={{
            opacity: 0,
            x: -10,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.45,
          }}
        >
          <Link
            to="/events"
            className="
              group
              inline-flex
              items-center
              gap-1.5
              text-sm
              font-medium
              text-slate-500
              transition-colors
              duration-300
              hover:text-violet-600
              mb-6
            "
          >
            <span
              className="
                material-symbols-outlined
                text-[18px]
                transition-transform
                duration-300
                group-hover:-translate-x-1
              "
            >
              arrow_back
            </span>

            Back to events
          </Link>
        </motion.div>

        {/* HERO */}
        <motion.section
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
          style={{
            perspective: 1200,
          }}
          className="
            relative
            w-full
            rounded-[28px]
            bg-slate-900
            shadow-[0_20px_60px_rgba(15,23,42,0.12)]
          "
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
            }}
            className="
              relative
              w-full
              overflow-hidden
              rounded-[28px]
              transform-gpu
              will-change-transform
            "
          >
            {/* IMAGE */}
            <motion.img
              src={event.image}
              alt={event.title}
              style={{
                x: imageX,
                y: imageY,
                scale: 1.05,
              }}
              initial={{
                scale: 1.08,
              }}
              animate={{
                scale: 1.05,
              }}
              transition={{
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                h-[360px]
                w-[calc(100%+16px)]
                -ml-2
                object-cover
                md:h-[500px]
                md:w-[calc(100%+24px)]
                md:-ml-3
                transform-gpu
              "
            />

            {/* DARK OVERLAY */}
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/80
                via-black/25
                to-black/5
              "
            />

            {/* SOFT LIGHT */}
            <motion.div
              style={{
                x: glowX,
                y: glowY,
              }}
              className="
                pointer-events-none
                absolute
                -top-24
                -right-24
                h-72
                w-72
                rounded-full
                bg-violet-400/20
                blur-3xl
              "
            />

            {/* CONTENT */}
            <motion.div
              style={{
                x: contentX,
                y: contentY,
              }}
              className="
                absolute
                bottom-0
                left-0
                right-0
                p-6
                md:p-10
              "
            >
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
                  delay: 0.25,
                  duration: 0.55,
                }}
              >
                <span
                  className="
                    inline-flex
                    items-center
                    rounded-full
                    border
                    border-white/25
                    bg-white/15
                    px-3.5
                    py-1.5
                    text-[11px]
                    font-bold
                    uppercase
                    tracking-[0.14em]
                    text-white
                    backdrop-blur-md
                    shadow-lg
                  "
                >
                  {event.category}
                </span>
              </motion.div>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.35,
                  duration: 0.65,
                }}
                className="
                  mt-4
                  max-w-4xl
                  text-3xl
                  font-bold
                  leading-tight
                  tracking-tight
                  text-white
                  drop-shadow-lg
                  md:text-5xl
                "
              >
                {event.title}
              </motion.h1>

              <motion.div
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.5,
                  duration: 0.5,
                }}
                className="
                  mt-4
                  flex
                  items-center
                  gap-2
                  text-xs
                  font-medium
                  text-white/80
                "
              >
                <span className="material-symbols-outlined text-[17px]">
                  calendar_month
                </span>

                {event.date}

                <span className="text-white/40">
                  •
                </span>

                {event.time}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* MAIN GRID */}
        <div
          className="
            mt-8
            grid
            grid-cols-1
            items-start
            gap-8
            lg:grid-cols-12
          "
        >
          {/* LEFT */}
          <div
            className="
              lg:col-span-8
              flex
              flex-col
              space-y-10
            "
          >
            {/* QUICK INFO */}
            <div
              className="
                grid
                grid-cols-1
                gap-5
                border-b
                border-slate-200
                pb-8
                sm:grid-cols-3
              "
            >
              <QuickInfo
                icon="calendar_month"
                title={event.date}
                subtitle={event.time}
              />

              <QuickInfo
                icon="location_on"
                title={event.venue}
                subtitle={event.location}
              />

              <QuickInfo
                icon="group"
                title={`${formatAttendees(joinedCount)} joined`}
                subtitle={`${event.capacity} spot limit`}
              />
            </div>

            {/* ABOUT */}
            <motion.section
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 0.55,
              }}
            >
              <p
                className="
                  mb-2
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-violet-600
                "
              >
                About
              </p>

              <h2
                className="
                  text-2xl
                  font-bold
                  tracking-tight
                  text-slate-900
                  md:text-3xl
                "
              >
                About this event
              </h2>

              <p
                className="
                  mt-4
                  max-w-3xl
                  text-[15px]
                  leading-7
                  text-slate-500
                "
              >
                {event.description}
              </p>
            </motion.section>

            {/* ORGANIZER */}
            <motion.section
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.55,
              }}
              className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-sm
              "
            >
              <div
                className="
                  flex
                  flex-col
                  gap-5
                  p-6
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  md:p-7
                "
              >
                <div
                  className="
                    flex
                    items-center
                    gap-4
                  "
                >
                  <motion.img
                    whileHover={{
                      scale: 1.06,
                      rotate: 1,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                    src={event.organizer.avatar}
                    alt={event.organizer.name}
                    className="
                      h-16
                      w-16
                      shrink-0
                      rounded-2xl
                      object-cover
                      border
                      border-slate-200
                    "
                  />

                  <div>
                    <p
                      className="
                        text-[10px]
                        font-bold
                        uppercase
                        tracking-[0.14em]
                        text-slate-400
                      "
                    >
                      Organized by
                    </p>

                    <h3
                      className="
                        mt-1
                        text-lg
                        font-bold
                        text-slate-900
                      "
                    >
                      {event.organizer.name}
                    </h3>

                    <p
                      className="
                        mt-0.5
                        text-sm
                        text-slate-500
                      "
                    >
                      {event.organizer.tagline}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="
                    hidden
                    sm:flex
                    h-10
                    items-center
                    gap-1.5
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    text-sm
                    font-semibold
                    text-slate-700
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:border-violet-300
                    hover:text-violet-600
                    hover:shadow-sm
                  "
                >
                  <span className="material-symbols-outlined text-[17px]">
                    mail
                  </span>

                  Message
                </button>
              </div>

              <div
                className="
                  mx-6
                  mb-6
                  rounded-2xl
                  bg-slate-50
                  p-5
                  md:mx-7
                  md:mb-7
                "
              >
                <p
                  className="
                    mb-2
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.14em]
                    text-violet-600
                  "
                >
                  Message from the organizer
                </p>

                <p
                  className="
                    text-sm
                    leading-6
                    text-slate-600
                  "
                >
                  {event.organizer.message}
                </p>
              </div>
            </motion.section>

            {/* LOCATION */}
            <motion.section
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.55,
              }}
            >
              <p
                className="
                  mb-2
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-violet-600
                "
              >
                Location
              </p>

              <h2
                className="
                  text-2xl
                  font-bold
                  tracking-tight
                  text-slate-900
                  mb-5
                "
              >
                Where it's happening
              </h2>

              <div
                className="
                  overflow-hidden
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                "
              >
                <div
                  className="
                    relative
                    flex
                    h-56
                    items-center
                    justify-center
                    overflow-hidden
                    bg-slate-100
                  "
                >
                  <div
                    className="
                      absolute
                      inset-0
                      opacity-40
                      bg-grid-pattern
                    "
                  />

                  <motion.div
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="
                      relative
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-2xl
                      bg-white
                      text-violet-600
                      shadow-lg
                    "
                  >
                    <span className="material-symbols-outlined text-[28px]">
                      location_on
                    </span>
                  </motion.div>
                </div>

                <div
                  className="
                    flex
                    flex-col
                    gap-4
                    border-t
                    border-slate-200
                    p-5
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                  "
                >
                  <div>
                    <p
                      className="
                        text-sm
                        font-bold
                        text-slate-900
                      "
                    >
                      {event.venue}
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        text-slate-500
                      "
                    >
                      {event.location}
                    </p>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${event.venue}, ${event.location}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      inline-flex
                      items-center
                      gap-1.5
                      text-sm
                      font-semibold
                      text-violet-600
                      transition-colors
                      hover:text-violet-800
                    "
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      directions
                    </span>

                    Get directions
                  </a>
                </div>
              </div>
            </motion.section>
          </div>

          {/* RIGHT / TICKET */}
          <motion.aside
            initial={{
              opacity: 0,
              x: 25,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 0.2,
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              lg:col-span-4
              w-full
              lg:sticky
              lg:top-24
            "
          >
            <div
              className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-[0_15px_45px_rgba(15,23,42,0.08)]
              "
            >
              <div className="p-6 md:p-7">
                {/* PRICE */}
                <div
                  className="
                    flex
                    items-end
                    justify-between
                  "
                >
                  <div>
                    <p
                      className="
                        mb-1
                        text-[10px]
                        font-bold
                        uppercase
                        tracking-[0.15em]
                        text-slate-400
                      "
                    >
                      Admission
                    </p>

                    <h3
                      className="
                        text-3xl
                        font-bold
                        tracking-tight
                        text-slate-900
                      "
                    >
                      {formatPrice(event.price)}
                    </h3>
                  </div>

                  {event.price > 0 && (
                    <span
                      className="
                        pb-1
                        text-xs
                        text-slate-400
                      "
                    >
                      per person
                    </span>
                  )}
                </div>

                {/* PROGRESS */}
                <div
                  className="
                    mt-7
                    border-t
                    border-slate-200
                    pt-6
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      text-xs
                      font-medium
                      text-slate-500
                    "
                  >
                    <span>
                      {joinedCount} of {event.capacity} joined
                    </span>

                    <span className="font-bold text-slate-700">
                      {filledPercent}%
                    </span>
                  </div>

                  <div
                    className="
                      mt-3
                      h-2
                      w-full
                      overflow-hidden
                      rounded-full
                      bg-slate-100
                    "
                  >
                    <motion.div
                      initial={{
                        width: 0,
                      }}
                      animate={{
                        width: `${filledPercent}%`,
                      }}
                      transition={{
                        delay: 0.45,
                        duration: 0.9,
                        ease: [
                          0.16,
                          1,
                          0.3,
                          1,
                        ],
                      }}
                      className={`
                        h-full
                        rounded-full
                        ${
                          isFull
                            ? 'bg-red-500'
                            : 'bg-violet-600'
                        }
                      `}
                    />
                  </div>

                  <div className="mt-3">
                    {isFull ? (
                      <span
                        className="
                          text-xs
                          font-semibold
                          text-red-600
                        "
                      >
                        This event has reached its limit
                      </span>
                    ) : (
                      <span
                        className={`
                          text-xs
                          font-semibold
                          ${
                            almostFull
                              ? 'text-orange-500'
                              : 'text-slate-500'
                          }
                        `}
                      >
                        {spotsLeft}{' '}
                        {spotsLeft === 1
                          ? 'spot'
                          : 'spots'}{' '}
                        left
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA */}
                <motion.button
                  type="button"
                  disabled={isFull}
                  onClick={handleJoinEvent}
                  whileHover={
                    !isFull
                      ? {
                          y: -2,
                        }
                      : undefined
                  }
                  whileTap={
                    !isFull
                      ? {
                          scale: 0.98,
                        }
                      : undefined
                  }
                  className={`
                    mt-6
                    flex
                    h-14
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    text-sm
                    font-bold
                    transition-all
                    duration-300
                    ${
                      isFull
                        ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                        : 'bg-violet-600 text-white hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-500/20'
                    }
                  `}
                >
                  {isFull
                    ? 'Event full'
                    : 'Join this event'}

                  {!isFull && (
                    <motion.span
                      className="material-symbols-outlined text-[18px]"
                      whileHover={{
                        x: 3,
                      }}
                    >
                      arrow_forward
                    </motion.span>
                  )}
                </motion.button>

                <p
                  className="
                    mt-4
                    text-center
                    text-[11px]
                    leading-5
                    text-slate-400
                  "
                >
                  {isFull
                    ? 'Follow the organizer to hear about the next one.'
                    : event.price === 0
                      ? 'Free entry. No payment is required.'
                      : 'Free cancellation any time before the event starts.'}
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default EventDetails