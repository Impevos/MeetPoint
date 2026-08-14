
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { useMemo } from 'react'

import EventCard from './EventCard'
import { EVENTS } from '../data/events'

const cardVariants = [
  {
    hidden: {
      opacity: 0,
      x: -120,
      y: 40,
      rotate: -8,
      scale: 0.88,
      filter: 'blur(10px)',
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: -2,
      scale: 1,
      filter: 'blur(0px)',
    },
  },
  {
    hidden: {
      opacity: 0,
      x: 120,
      y: 40,
      rotate: 8,
      scale: 0.88,
      filter: 'blur(10px)',
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 2,
      scale: 1,
      filter: 'blur(0px)',
    },
  },
]

export default function FeaturedEvents() {
  const { t } = useTranslation()
  const featuredEvents = useMemo(() => {
    const shuffled = [...EVENTS].sort(() => Math.random() - 0.5)

    return shuffled.slice(0, 2)
  }, [])

  return (
    <section className="relative w-full overflow-hidden px-5 py-24 sm:px-8 lg:px-10">
      {/* =====================================================
          BACKGROUND ATMOSPHERE
      ===================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-violet-200/20
          blur-[120px]
        "
      />

      <motion.div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[35%]
          h-40
          w-40
          -translate-x-1/2
          rounded-full
          bg-blue-300/20
          blur-[80px]
        "
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* =================================================
            HEADER
        ================================================= */}

        <motion.div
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
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            className="
              mb-5
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-violet-200
              bg-violet-50/80
              px-4
              py-2
              text-xs
              font-bold
              uppercase
              tracking-[0.18em]
              text-violet-600
            "
            animate={{
              y: [0, -3, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <motion.span
              animate={{
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              ✦
            </motion.span>

            {t('featured.badge')}
          </motion.div>

          <h2
            className="
              font-display
              text-4xl
              font-bold
              leading-tight
              tracking-[-0.035em]
              text-slate-950
              sm:text-5xl
              lg:text-6xl
            "
          >
            {t('featured.titleLead')}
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
              {t('featured.titleTail')}
            </span>
          </h2>

          <motion.p
            initial={{
              opacity: 0,
            }}
            whileInView={{
              opacity: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.3,
              duration: 0.6,
            }}
            className="
              mx-auto
              mt-5
              max-w-xl
              text-sm
              leading-7
              text-slate-500
              sm:text-base
            "
          >
            {t('featured.subtitle')}
            <br className="hidden sm:block" />
            {t('featured.subtitleAlt')}
          </motion.p>
        </motion.div>

        {/* =================================================
            ANIMATED DISCOVERY LINE
        ================================================= */}

        <div className="relative mx-auto mt-16 hidden h-12 max-w-3xl md:block">
          <motion.div
            className="
              absolute
              left-0
              top-1/2
              h-px
              w-[42%]
              origin-right
              bg-gradient-to-l
              from-violet-300
              to-transparent
            "
            initial={{
              scaleX: 0,
            }}
            whileInView={{
              scaleX: 1,
            }}
            viewport={{
              once: true,
              amount: 0.5,
            }}
            transition={{
              duration: 1,
              ease: 'easeOut',
            }}
          />

          <motion.div
            className="
              absolute
              right-0
              top-1/2
              h-px
              w-[42%]
              origin-left
              bg-gradient-to-r
              from-blue-300
              to-transparent
            "
            initial={{
              scaleX: 0,
            }}
            whileInView={{
              scaleX: 1,
            }}
            viewport={{
              once: true,
              amount: 0.5,
            }}
            transition={{
              delay: 0.15,
              duration: 1,
              ease: 'easeOut',
            }}
          />

          <motion.div
            className="
              absolute
              left-1/2
              top-1/2
              flex
              h-12
              w-12
              -translate-x-1/2
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              border
              border-violet-200
              bg-white
              shadow-[0_8px_30px_rgba(124,92,255,0.15)]
            "
            initial={{
              opacity: 0,
              scale: 0,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.45,
              duration: 0.6,
              type: 'spring',
              stiffness: 200,
            }}
            animate={{
              boxShadow: [
                '0 8px 30px rgba(124,92,255,0.12)',
                '0 8px 45px rgba(124,92,255,0.28)',
                '0 8px 30px rgba(124,92,255,0.12)',
              ],
            }}
          >
            <span
              className="
                bg-gradient-to-r
                from-violet-500
                to-blue-500
                bg-clip-text
                text-xl
                text-transparent
              "
            >
              ✦
            </span>
          </motion.div>
        </div>

        {/* =================================================
            EVENT CARDS
        ================================================= */}

        <div className="relative mt-14 md:mt-8">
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
              bg-violet-300/10
              blur-[90px]
            "
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.2, 0.45, 0.2],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-10">
            {featuredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                variants={cardVariants[index]}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 1,
                  delay: 0.45 + index * 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <motion.div
                  className="
                    absolute
                    -top-4
                    z-20
                    flex
                    h-9
                    min-w-9
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white
                    bg-white
                    px-2
                    text-xs
                    font-bold
                    text-violet-600
                    shadow-lg
                  "
                  style={{
                    [index === 0 ? 'right' : 'left']: '18px',
                  }}
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 3 + index,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  0{index + 1}
                </motion.div>

                <EventCard
                  event={event}
                  large={index === 0}
                  showAttendees
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* =================================================
            BOTTOM MESSAGE
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.4,
          }}
          transition={{
            delay: 0.5,
            duration: 0.7,
          }}
          className="
            mt-16
            text-center
          "
        >
          <p
            className="
              font-display
              text-lg
              font-semibold
              tracking-tight
              text-slate-700
              sm:text-xl
            "
          >
            {t('featured.subtitleThird')}
          </p>

          <Link
            to="/events"
            className="
              mt-4
              inline-flex
              items-center
              gap-2
              text-sm
              font-bold
              text-violet-600
              transition-all
              hover:gap-3
              hover:text-violet-700
            "
          >
            {t('featured.exploreAll')}

            <span className="material-symbols-outlined text-[17px]">
              arrow_forward
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}