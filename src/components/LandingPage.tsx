import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

import DatePicker from './DatePicker'
import Footer from './Footer'
import LivingBackground from './LivingBackground'
import TopNavBar from './TopNavBar'
import FeaturedEvents from './FeaturedEvents'

const HERO_EVENTS = [
  {
    id: 'global-dev-summit',
    title: 'Global Dev Summit 2024',
    category: 'Tech',
    location: 'San Francisco, CA',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCenyxvS05REYCmN4wz5isZUCmgWbd8D8Jx-4tDM-iKQE8FK5BehroUbjm4hRZTbPlu17qTcx67eX_h5SawdzpyIZ7jS_CFYsBRg9gyFAKr53x1Du7e4Xwxasn8FzXvan0qAP9VOQvugQ3MuwfqQJhSv5T5bA7lNnQstadI9iJGu5umW9XtCgmYUQz3MQ4XfiRqOlj4bzjFF2vKUmhBUmTptnTEPG3D-z7jB70QIvvAJSXZxtlC_K2n',
  },
  {
    id: 'mastering-ceramics',
    title: 'Mastering Ceramics',
    category: 'Workshop',
    location: 'Portland, OR',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBliC1Ab-r8BrONTNMCVRf_VBrvxz6FDue6TK9qvUhZU_76r1yRrAOUzVT-iv-AY4CKiGj0bYpYLnMfS3KQ5JKrQCVPQfFN255Fq4udUmpIrpcMWAIJWYMkT5zR0XSdAclaXwDNevvkHJYZwbvEFbjw00V0ImxY9Y-_sxj72edL_u-l2P6r3lpu3kIROQz4d5DPri9FnXHzX5MpunD1BBgD4MwS18uAwnbvoJWYAboobDcSpX12xlvv',
  },
  {
    id: 'indie-night-live',
    title: 'Indie Night Live',
    category: 'Music',
    location: 'Brooklyn, NY',
    image:
      'https://picsum.photos/seed/indie-night-live/800/600',
  },
]

const SURPRISE_MESSAGES = [
  {
    title: 'The best experiences',
    highlight: 'are often unexpected.',
    description:
      'You never know which moment might become your next favorite memory.',
  },
  {
    title: 'Maybe your next',
    highlight: 'favorite memory starts here.',
    description:
      'Sometimes all it takes is saying yes to something you have never tried before.',
  },
  {
    title: 'Go somewhere',
    highlight: 'you have never been.',
    description:
      'A new place, a new experience, and maybe a story worth telling later.',
  },
  {
    title: 'Your next adventure',
    highlight: 'might be closer than you think.',
    description:
      'There is always something happening. You just have to discover it.',
  },
  {
    title: 'Do something',
    highlight: 'you did not plan today.',
    description:
      'The unexpected moments are sometimes the ones we remember the longest.',
  },
]

function formatDateForUrl(date: Date) {
  const year = date.getFullYear()

  const month = String(
    date.getMonth() + 1,
  ).padStart(2, '0')

  const day = String(
    date.getDate(),
  ).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export default function LandingPage() {
  const navigate = useNavigate()

  const [showMessage, setShowMessage] =
    useState(false)

  // -------------------------------------------------------
  // SEARCH FILTERS
  // -------------------------------------------------------

  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')

  const [selectedDate, setSelectedDate] =
    useState<Date | undefined>(undefined)

  const [selectedMessage, setSelectedMessage] =
    useState(SURPRISE_MESSAGES[0])

  // -------------------------------------------------------
  // EXPLORE
  // -------------------------------------------------------

  const handleExplore = () => {
    const params = new URLSearchParams()

    const trimmedSearch = search.trim()
    const trimmedLocation = location.trim()

    if (trimmedSearch) {
      params.set(
        'search',
        trimmedSearch,
      )
    }

    if (trimmedLocation) {
      params.set(
        'location',
        trimmedLocation,
      )
    }

    if (selectedDate) {
      params.set(
        'date',
        formatDateForUrl(selectedDate),
      )
    }

    const queryString = params.toString()

    if (queryString) {
      navigate(`/events?${queryString}`)
    } else {
      navigate('/events')
    }
  }

  // -------------------------------------------------------
  // SURPRISE
  // -------------------------------------------------------

  const handleSurprise = () => {
    const randomIndex = Math.floor(
      Math.random() *
        SURPRISE_MESSAGES.length,
    )

    setSelectedMessage(
      SURPRISE_MESSAGES[randomIndex],
    )

    setShowMessage(true)
  }

  const handleAgain = () => {
    let randomIndex = Math.floor(
      Math.random() *
        SURPRISE_MESSAGES.length,
    )

    while (
      SURPRISE_MESSAGES.length > 1 &&
      SURPRISE_MESSAGES[randomIndex] ===
        selectedMessage
    ) {
      randomIndex = Math.floor(
        Math.random() *
          SURPRISE_MESSAGES.length,
      )
    }

    setSelectedMessage(
      SURPRISE_MESSAGES[randomIndex],
    )
  }

  const closeMessage = () => {
    setShowMessage(false)
  }

  return (
    <>
      <TopNavBar />

      <main>
        {/* =====================================================
            HERO
        ===================================================== */}

        <section
          className="
            relative
            flex
            min-h-[720px]
            w-full
            items-center
            overflow-hidden
            px-5
            pb-24
            pt-16
            sm:px-8
            lg:min-h-[780px]
            lg:px-10
            lg:pt-20
          "
        >
          <LivingBackground />

          <div
            className="
              relative
              z-10
              mx-auto
              grid
              w-full
              max-w-7xl
              items-center
              gap-14
              lg:grid-cols-[1fr_0.9fr]
              lg:gap-10
            "
          >
            {/* =================================================
                HERO TEXT
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                y: 35,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-w-2xl"
            >
              {/* Badge */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  delay: 0.15,
                  duration: 0.5,
                }}
                className="
                  mb-6
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-violet-200
                  bg-white/75
                  px-4
                  py-2
                  text-xs
                  font-bold
                  text-violet-700
                  shadow-sm
                  backdrop-blur-xl
                  sm:text-sm
                "
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span
                    className="
                      absolute
                      inline-flex
                      h-full
                      w-full
                      animate-ping
                      rounded-full
                      bg-violet-400
                      opacity-60
                    "
                  />

                  <span
                    className="
                      relative
                      inline-flex
                      h-2.5
                      w-2.5
                      rounded-full
                      bg-violet-500
                    "
                  />
                </span>

                Discover something worth remembering
              </motion.div>

              {/* Heading */}

              <h1
                className="
                  font-display
                  text-5xl
                  font-bold
                  leading-[0.98]
                  tracking-[-0.045em]
                  text-slate-950
                  sm:text-6xl
                  lg:text-[76px]
                "
              >
                Discover your

                <br />

                <span
                  className="
                    bg-gradient-to-r
                    from-violet-600
                    via-purple-500
                    to-blue-500
                    bg-clip-text
                    text-transparent
                  "
                >
                  next experience.
                </span>
              </h1>

              {/* Description */}

              <p
                className="
                  mt-7
                  max-w-xl
                  text-base
                  leading-7
                  text-slate-500
                  sm:text-lg
                "
              >
                Find events worth remembering.
                Explore technology, music, art,
                workshops, business and more —
                all in one place.
              </p>

              {/* =================================================
                  SEARCH
              ================================================= */}

              <motion.div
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
                  duration: 0.7,
                }}
                className="
                  mt-9
                  rounded-[26px]
                  border
                  border-white
                  bg-white/85
                  p-2
                  shadow-[0_25px_70px_rgba(84,66,150,0.13)]
                  backdrop-blur-xl
                "
              >
                <div className="flex flex-col gap-2 lg:flex-row">
                  {/* SEARCH */}

                  <div
                    className="
                      flex
                      h-12
                      min-w-0
                      flex-1
                      items-center
                      rounded-xl
                      bg-[#f7f6fb]
                      px-4
                      transition-all
                      focus-within:bg-white
                      focus-within:ring-2
                      focus-within:ring-violet-200
                    "
                  >
                    <span className="material-symbols-outlined mr-2 text-slate-400">
                      search
                    </span>

                    <input
                      type="text"
                      placeholder="Search events..."
                      autoComplete="off"
                      value={search}
                      onChange={(event) =>
                        setSearch(
                          event.target.value,
                        )
                      }
                      onKeyDown={(event) => {
                        if (
                          event.key === 'Enter'
                        ) {
                          handleExplore()
                        }
                      }}
                      className="
                        h-full
                        w-full
                        border-none
                        bg-transparent
                        text-sm
                        text-slate-800
                        outline-none
                        placeholder:text-slate-400
                        focus:ring-0
                      "
                    />
                  </div>

                  {/* LOCATION */}

                  <div
                    className="
                      flex
                      h-12
                      min-w-0
                      flex-1
                      items-center
                      rounded-xl
                      bg-[#f7f6fb]
                      px-4
                      transition-all
                      focus-within:bg-white
                      focus-within:ring-2
                      focus-within:ring-violet-200
                    "
                  >
                    <span className="material-symbols-outlined mr-2 text-slate-400">
                      location_on
                    </span>

                    <input
                      type="text"
                      placeholder="Location"
                      autoComplete="off"
                      value={location}
                      onChange={(event) =>
                        setLocation(
                          event.target.value,
                        )
                      }
                      onKeyDown={(event) => {
                        if (
                          event.key === 'Enter'
                        ) {
                          handleExplore()
                        }
                      }}
                      className="
                        h-full
                        w-full
                        border-none
                        bg-transparent
                        text-sm
                        text-slate-800
                        outline-none
                        placeholder:text-slate-400
                        focus:ring-0
                      "
                    />
                  </div>

                  {/* DATE */}

                  <div
                    className="
                      flex
                      h-9
                      min-w-0
                      flex-1
                      items-center
                      rounded-xl
                      bg-[#f7f6fb]
                      px-4
                      transition-all
                      focus-within:bg-white
                      focus-within:ring-2
                      focus-within:ring-violet-200
                    "
                  >
                    <span className="material-symbols-outlined mr-2 text-slate-400">
                      calendar_today
                    </span>

                    <div className="min-w-0 flex-1">
                      <DatePicker
                        selected={selectedDate}
                        onSelect={
                          setSelectedDate
                        }
                      />
                    </div>
                  </div>

                  {/* EXPLORE */}

                  <button
                    type="button"
                    onClick={handleExplore}
                    className="
                      flex
                      h-12
                      items-center
                      justify-center
                      rounded-xl
                      bg-gradient-to-r
                      from-violet-600
                      to-blue-500
                      px-7
                      text-sm
                      font-bold
                      text-white
                      shadow-lg
                      shadow-violet-500/20
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:shadow-xl
                      hover:shadow-violet-500/30
                    "
                  >
                    Explore

                    <span className="material-symbols-outlined ml-1.5 text-[18px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </motion.div>

              {/* Popular categories */}

              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                <span className="mr-1">
                  Popular:
                </span>

                {[
                  'Tech',
                  'Music',
                  'Workshop',
                  'Art',
                ].map((category) => (
                  <Link
                    key={category}
                    to={`/events?search=${encodeURIComponent(
                      category,
                    )}`}
                    className="
                      rounded-full
                      border
                      border-slate-200
                      bg-white/60
                      px-3
                      py-1.5
                      text-xs
                      font-semibold
                      text-slate-600
                      transition-all
                      hover:border-violet-200
                      hover:bg-violet-50
                      hover:text-violet-700
                    "
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* =================================================
                FLOATING EVENT CARDS
            ================================================= */}

            <div className="relative hidden h-[540px] lg:block">
              <motion.div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[420px]
                  w-[420px]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-violet-300/20
                  blur-[100px]
                "
                animate={{
                  scale: [1, 1.12, 1],
                  opacity: [0.4, 0.65, 0.4],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {HERO_EVENTS.map(
                (event, index) => {
                  const positions = [
                    'left-2 top-20 rotate-[-7deg]',
                    'right-0 top-3 rotate-[6deg]',
                    'left-28 bottom-3 rotate-[-2deg]',
                  ]

                  return (
                    <motion.div
                      key={event.id}
                      className={`absolute w-[250px] ${positions[index]}`}
                      initial={{
                        opacity: 0,
                        y: 50,
                        filter: 'blur(8px)',
                      }}
                      animate={{
                        opacity: 1,
                        y: [0, -12, 0],
                        filter: 'blur(0px)',
                      }}
                      transition={{
                        opacity: {
                          delay:
                            0.35 +
                            index * 0.15,
                          duration: 0.7,
                        },
                        filter: {
                          delay:
                            0.35 +
                            index * 0.15,
                          duration: 0.7,
                        },
                        y: {
                          delay:
                            1 +
                            index * 0.2,
                          duration:
                            5 + index,
                          repeat:
                            Infinity,
                          ease: 'easeInOut',
                        },
                      }}
                      whileHover={{
                        scale: 1.06,
                        rotate: 0,
                        zIndex: 30,
                      }}
                    >
                      <Link
                        to={`/events/${event.id}`}
                      >
                        <div
                          className="
                            overflow-hidden
                            rounded-[26px]
                            border
                            border-white/80
                            bg-white/85
                            p-2
                            shadow-[0_25px_70px_rgba(73,58,140,0.18)]
                            backdrop-blur-xl
                          "
                        >
                          <div className="relative h-40 overflow-hidden rounded-[20px]">
                            <motion.img
                              src={event.image}
                              alt={event.title}
                              className="h-full w-full object-cover"
                              whileHover={{
                                scale: 1.08,
                              }}
                              transition={{
                                duration: 0.6,
                              }}
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                            <span
                              className="
                                absolute
                                left-3
                                top-3
                                rounded-full
                                border
                                border-white/40
                                bg-white/80
                                px-2.5
                                py-1
                                text-[10px]
                                font-bold
                                uppercase
                                tracking-wider
                                text-violet-700
                                backdrop-blur-md
                              "
                            >
                              {event.category}
                            </span>
                          </div>

                          <div className="p-3">
                            <div className="font-display text-base font-bold leading-tight text-slate-900">
                              {event.title}
                            </div>

                            <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                              <span className="material-symbols-outlined text-[15px]">
                                location_on
                              </span>

                              <span className="truncate">
                                {event.location}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  )
                },
              )}
            </div>
          </div>
        </section>

        {/* =====================================================
            FEATURED EVENTS
        ===================================================== */}

        <FeaturedEvents />

        {/* =====================================================
            INTERACTIVE MESSAGE CTA
        ===================================================== */}

        <section className="w-full px-5 py-24 sm:px-8 lg:px-10">
          <motion.div
            layout
            initial={{
              opacity: 0,
              y: 35,
              filter: 'blur(10px)',
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
            }}
            className="
              relative
              mx-auto
              max-w-7xl
              overflow-hidden
              rounded-[36px]
              bg-gradient-to-br
              from-violet-600
              via-purple-600
              to-blue-500
              px-7
              py-16
              text-center
              shadow-[0_30px_80px_rgba(92,72,190,0.25)]
              sm:px-12
              md:py-20
            "
          >
            <div className="bg-grid-pattern absolute inset-0 opacity-10" />

            <motion.div
              className="
                absolute
                -right-24
                -top-24
                h-72
                w-72
                rounded-full
                bg-white/20
                blur-3xl
              "
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.25, 0.45, 0.25],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <motion.div
              className="
                absolute
                -bottom-32
                -left-20
                h-64
                w-64
                rounded-full
                bg-blue-300/20
                blur-3xl
              "
              animate={{
                scale: [1, 1.2, 1],
                x: [0, 30, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <AnimatePresence>
              {showMessage &&
                Array.from({
                  length: 14,
                }).map(
                  (_, index) => (
                    <motion.span
                      key={index}
                      initial={{
                        opacity: 0,
                        scale: 0,
                        x: 0,
                        y: 0,
                      }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [
                          0,
                          1,
                          0.5,
                        ],
                        x:
                          Math.cos(
                            index * 2.1,
                          ) *
                          (100 +
                            index * 8),
                        y:
                          Math.sin(
                            index * 2.1,
                          ) *
                          (80 +
                            index * 7),
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0,
                      }}
                      transition={{
                        duration: 0.8,
                        delay:
                          index * 0.015,
                        ease: 'easeOut',
                      }}
                      className="
                        absolute
                        left-1/2
                        top-1/2
                        z-20
                        text-xl
                        text-white
                      "
                    >
                      {index % 2 === 0
                        ? '✦'
                        : '·'}
                    </motion.span>
                  ),
                )}
            </AnimatePresence>

            <motion.div
              layout
              className="relative z-10 mx-auto max-w-3xl"
            >
              <AnimatePresence mode="wait">
                {!showMessage ? (
                  <motion.div
                    key="default"
                    initial={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.92,
                      filter: 'blur(5px)',
                    }}
                    transition={{
                      duration: 0.15,
                    }}
                  >
                    <motion.div
                      animate={{
                        y: [-4, 4, -4],
                        rotate: [
                          -3,
                          3,
                          -3,
                        ],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="mb-5 text-4xl"
                    >
                      ✦
                    </motion.div>

                    <h2
                      className="
                        font-display
                        text-3xl
                        font-bold
                        tracking-tight
                        text-white
                        sm:text-4xl
                        md:text-5xl
                      "
                    >
                      Don't know what to
                      do next?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                      Sometimes the best
                      experiences are the ones
                      you didn't plan for.
                    </p>

                    <motion.button
                      type="button"
                      onClick={handleSurprise}
                      whileHover={{
                        scale: 1.05,
                      }}
                      whileTap={{
                        scale: 0.94,
                      }}
                      animate={{
                        boxShadow: [
                          '0 10px 30px rgba(255,255,255,0.15)',
                          '0 15px 45px rgba(255,255,255,0.30)',
                          '0 10px 30px rgba(255,255,255,0.15)',
                        ],
                      }}
                      transition={{
                        boxShadow: {
                          duration: 2.5,
                          repeat:
                            Infinity,
                          ease: 'easeInOut',
                        },
                      }}
                      className="
                        group
                        relative
                        mt-8
                        inline-flex
                        items-center
                        gap-2
                        overflow-hidden
                        rounded-full
                        bg-white
                        px-7
                        py-3.5
                        text-sm
                        font-bold
                        text-violet-700
                        shadow-xl
                      "
                    >
                      <motion.span
                        className="
                          absolute
                          inset-y-0
                          -left-10
                          w-8
                          rotate-[20deg]
                          bg-violet-100/80
                          blur-sm
                        "
                        animate={{
                          x: [0, 180],
                        }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          repeatDelay: 1.2,
                          ease: 'easeInOut',
                        }}
                      />

                      <motion.span
                        animate={{
                          rotate: [
                            0,
                            15,
                            -15,
                            0,
                          ],
                          scale: [
                            1,
                            1.15,
                            1,
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="relative z-10"
                      >
                        ✨
                      </motion.span>

                      <span className="relative z-10">
                        Show me something
                      </span>

                      <motion.span
                        className="
                          material-symbols-outlined
                          relative
                          z-10
                          text-[18px]
                        "
                        animate={{
                          x: [0, 4, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        arrow_forward
                      </motion.span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="message"
                    initial={{
                      opacity: 0,
                      scale: 0.82,
                      y: 12,
                      filter: 'blur(6px)',
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      filter: 'blur(0px)',
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.94,
                      filter: 'blur(5px)',
                    }}
                    transition={{
                      duration: 0.32,
                      ease: [
                        0.16,
                        1,
                        0.3,
                        1,
                      ],
                    }}
                    className="relative"
                  >
                    <motion.div
                      className="
                        pointer-events-none
                        absolute
                        left-1/2
                        top-1/2
                        h-64
                        w-64
                        -translate-x-1/2
                        -translate-y-1/2
                        rounded-full
                        bg-white/20
                        blur-[80px]
                      "
                      animate={{
                        scale: [
                          1,
                          1.2,
                          1,
                        ],
                        opacity: [
                          0.2,
                          0.4,
                          0.2,
                        ],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />

                    <motion.div
                      initial={{
                        scale: 0.5,
                        rotate: -30,
                      }}
                      animate={{
                        scale: 1,
                        rotate: 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: 'backOut',
                      }}
                      className="
                        relative
                        z-10
                        mb-6
                        text-5xl
                      "
                    >
                      ✦
                    </motion.div>

                    <motion.h2
                      initial={{
                        opacity: 0,
                        y: 8,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: 0.04,
                        duration: 0.22,
                      }}
                      className="
                        relative
                        z-10
                        font-display
                        text-3xl
                        font-bold
                        leading-tight
                        tracking-[-0.03em]
                        text-white
                        sm:text-4xl
                        md:text-5xl
                      "
                    >
                      {selectedMessage.title}

                      <br />

                      <span className="text-white/70">
                        {
                          selectedMessage.highlight
                        }
                      </span>
                    </motion.h2>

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
                        duration: 0.22,
                      }}
                      className="
                        relative
                        z-10
                        mx-auto
                        mt-5
                        max-w-xl
                        text-sm
                        leading-7
                        text-white/75
                        sm:text-base
                      "
                    >
                      {
                        selectedMessage.description
                      }
                    </motion.p>

                    <div
                      className="
                        relative
                        z-10
                        mt-8
                        flex
                        items-center
                        justify-center
                        gap-3
                      "
                    >
                      <motion.button
                        type="button"
                        onClick={handleAgain}
                        whileHover={{
                          scale: 1.05,
                        }}
                        whileTap={{
                          scale: 0.95,
                        }}
                        className="
                          rounded-full
                          border
                          border-white/25
                          bg-white/10
                          px-5
                          py-2.5
                          text-xs
                          font-semibold
                          text-white
                          backdrop-blur-md
                          transition-all
                          hover:bg-white/20
                        "
                      >
                        ✦ Again
                      </motion.button>

                      <motion.button
                        type="button"
                        onClick={closeMessage}
                        whileHover={{
                          scale: 1.05,
                        }}
                        whileTap={{
                          scale: 0.95,
                        }}
                        className="
                          rounded-full
                          border
                          border-white/20
                          px-5
                          py-2.5
                          text-xs
                          font-semibold
                          text-white/60
                          transition-all
                          hover:text-white
                        "
                      >
                        Close
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  )
}