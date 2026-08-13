import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import CapacityMeter from './CapacityMeter'
import {
  type EventCategory,
  type EventItem,
} from '../data/events'
import { useLanguage } from '../i18n/LanguageContext'
import {
  categoryLabel,
  formatAttending,
  formatPriceI18n,
  highlightLabel,
  localizeEvent,
} from '../i18n/localizeEvent'

type EventCardProps = {
  event: EventItem
  large?: boolean
  showAttendees?: boolean
}

const CATEGORY_STYLES: Record<
  EventCategory,
  {
    badge: string
    icon: string
  }
> = {
  Tech: {
    badge: 'bg-violet-100/90 text-violet-700 border-violet-200',
    icon: 'code',
  },
  Workshop: {
    badge: 'bg-blue-100/90 text-blue-700 border-blue-200',
    icon: 'build',
  },
  Music: {
    badge: 'bg-fuchsia-100/90 text-fuchsia-700 border-fuchsia-200',
    icon: 'music_note',
  },
  Business: {
    badge: 'bg-sky-100/90 text-sky-700 border-sky-200',
    icon: 'business_center',
  },
  Art: {
    badge: 'bg-pink-100/90 text-pink-700 border-pink-200',
    icon: 'palette',
  },
  Sports: {
    badge: 'bg-emerald-100/90 text-emerald-700 border-emerald-200',
    icon: 'sports_soccer',
  },
}

export default function EventCard({
  event,
  large = false,
  showAttendees = false,
}: EventCardProps) {
  const { lang, app: t } = useLanguage()
  const localized = localizeEvent(event, lang)
  const categoryStyle = CATEGORY_STYLES[event.category]

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 45,
        scale: 0.96,
        filter: 'blur(10px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -8,
        scale: 1.012,
        rotateX: 0.8,
        rotateY: -0.8,
      }}
      whileTap={{
        scale: 0.985,
      }}
      style={{
        transformPerspective: 1200,
      }}
      className={`
        group
        relative
        h-full
        overflow-hidden
        rounded-3xl
        border
        border-slate-200/80
        bg-white
        shadow-sm
        transition-shadow
        duration-500
        hover:border-violet-200
        hover:shadow-[0_25px_60px_rgba(76,29,149,0.16)]
        motion-reduce:transform-none
        ${large ? 'md:col-span-2' : ''}
      `}
    >
      <Link
        to={`/events/${event.id}`}
        className="block h-full"
      >
        {/* IMAGE */}
        <div
          className={`
            relative
            overflow-hidden
            ${large ? 'h-80' : 'h-60'}
          `}
        >
          <motion.img
            src={event.image}
            alt={event.title}
            className="
              h-full
              w-full
              object-cover
              transition-[filter]
              duration-700
              group-hover:brightness-[1.04]
            "
            initial={{ scale: 1.03 }}
            whileHover={{
              scale: 1.09,
            }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
          />

          {/* Image overlay */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/60
              via-black/10
              to-transparent
            "
          />

          {/* Animated image glow */}
          <motion.div
            className="
              pointer-events-none
              absolute
              -inset-[30%]
              bg-[radial-gradient(circle,rgba(139,92,246,0.22),transparent_55%)]
              opacity-0
              blur-2xl
            "
            animate={{
              x: ['-8%', '8%', '-8%'],
              y: ['-4%', '5%', '-4%'],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Hover light sweep */}
          <motion.div
            className="
              pointer-events-none
              absolute
              inset-y-0
              -left-1/2
              w-1/2
              rotate-12
              bg-gradient-to-r
              from-transparent
              via-white/20
              to-transparent
              opacity-0
              blur-md
              group-hover:opacity-100
            "
            animate={{
              x: ['0%', '380%'],
            }}
            transition={{
              duration: 1.4,
              ease: 'easeInOut',
            }}
          />

          {/* Category badge */}
          <div className="absolute left-4 top-4">
            <motion.span
              className={`
                inline-flex
                items-center
                gap-1.5
                rounded-full
                border
                px-3
                py-1.5
                text-xs
                font-bold
                shadow-sm
                backdrop-blur-md
                transition-all
                duration-300
                group-hover:shadow-lg
                ${categoryStyle.badge}
              `}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.15,
                duration: 0.45,
              }}
              whileHover={{
                scale: 1.06,
                y: -2,
              }}
            >
              <motion.span
                className="material-symbols-outlined text-[15px]"
                whileHover={{
                  rotate: 12,
                  scale: 1.15,
                }}
              >
                {categoryStyle.icon}
              </motion.span>

              {categoryLabel(event.category, t)}
            </motion.span>
          </div>

          {/* Highlight */}
          {event.highlight && (
            <motion.div
              className="absolute right-4 top-4"
              initial={{
                opacity: 0,
                x: 12,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                delay: 0.25,
                duration: 0.5,
              }}
              animate={{
                y: [0, -3, 0],
              }}
            >
              <span
                className="
                  inline-flex
                  items-center
                  gap-1
                  rounded-full
                  border
                  border-white/60
                  bg-white/85
                  px-3
                  py-1.5
                  text-xs
                  font-bold
                  text-violet-700
                  shadow-lg
                  backdrop-blur-md
                  transition-all
                  duration-300
                  group-hover:shadow-xl
                "
              >
                <motion.span
                  animate={{
                    rotate: [0, 12, -12, 0],
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  ✦
                </motion.span>

                {highlightLabel(localized.highlight, t)}
              </span>
            </motion.div>
          )}

          {/* Bottom image information */}
          <div
            className="
              absolute
              bottom-4
              left-4
              right-4
              flex
              items-end
              justify-between
              gap-3
            "
          >
            <motion.div
              className="min-w-0"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.2,
                duration: 0.5,
              }}
            >
              <div
                className="
                  flex
                  items-center
                  gap-1.5
                  text-sm
                  font-medium
                  text-white/90
                  drop-shadow-sm
                "
              >
                <motion.span
                  className="material-symbols-outlined text-[17px]"
                  whileHover={{
                    scale: 1.15,
                    rotate: -5,
                  }}
                >
                  calendar_month
                </motion.span>

                {localized.date}
              </div>
            </motion.div>

            <motion.span
              className="
                shrink-0
                rounded-full
                border
                border-white/30
                bg-black/35
                px-3
                py-1.5
                text-sm
                font-bold
                text-white
                shadow-sm
                backdrop-blur-md
                transition-all
                duration-300
                group-hover:bg-black/45
                group-hover:border-white/50
              "
              whileHover={{
                scale: 1.06,
                y: -2,
              }}
            >
              {formatPriceI18n(event.price, t)}
            </motion.span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex flex-1 flex-col p-5 md:p-6">
          {/* Title + arrow */}
          <div className="flex items-start justify-between gap-4">
            <motion.h3
              className={`
                font-display
                font-bold
                leading-tight
                tracking-tight
                text-slate-900
                transition-colors
                duration-300
                group-hover:text-violet-700
                ${large ? 'text-2xl md:text-[27px]' : 'text-xl'}
              `}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: 0.12,
                duration: 0.5,
              }}
            >
              {localized.title}
            </motion.h3>

            <motion.div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-slate-200
                bg-slate-50
                text-slate-500
                transition-all
                duration-300
                group-hover:border-violet-500
                group-hover:bg-violet-600
                group-hover:text-white
                group-hover:shadow-md
                group-hover:shadow-violet-500/20
              "
              whileHover={{
                x: 4,
                scale: 1.08,
                rotate: 2,
              }}
              whileTap={{
                scale: 0.92,
              }}
            >
              <motion.span
                className="
                  material-symbols-outlined
                  text-[19px]
                "
                whileHover={{
                  x: 2,
                }}
              >
                arrow_forward
              </motion.span>
            </motion.div>
          </div>

          {/* Description */}
          <motion.p
            className="
              mt-3
              line-clamp-2
              text-sm
              leading-6
              text-slate-500
            "
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.2,
              duration: 0.5,
            }}
          >
            {localized.description}
          </motion.p>

          {/* Details */}
          <div className="mt-5 space-y-2.5">
            <motion.div
              className="flex items-center gap-2 text-sm text-slate-500"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: 0.25,
                duration: 0.45,
              }}
            >
              <motion.span
                className="
                  material-symbols-outlined
                  text-[18px]
                  text-violet-500
                "
                whileHover={{
                  scale: 1.18,
                  y: -2,
                }}
              >
                location_on
              </motion.span>

              <span className="truncate">
                {localized.location}
              </span>
            </motion.div>

            <motion.div
              className="flex items-center gap-2 text-sm text-slate-500"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: 0.32,
                duration: 0.45,
              }}
            >
              <motion.span
                className="
                  material-symbols-outlined
                  text-[18px]
                  text-blue-500
                "
                whileHover={{
                  scale: 1.18,
                  y: -2,
                }}
              >
                schedule
              </motion.span>

              <span className="truncate">
                {localized.time}
              </span>
            </motion.div>
          </div>

          {/* Bottom row */}
          <motion.div
            className="mt-auto flex items-center justify-between gap-4 pt-5"
            initial={{
              opacity: 0,
              y: 8,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              delay: 0.38,
              duration: 0.45,
            }}
          >
            {showAttendees ? (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <motion.span
                  className="
                    material-symbols-outlined
                    text-[17px]
                    text-violet-500
                  "
                  whileHover={{
                    scale: 1.15,
                  }}
                >
                  group
                </motion.span>

                <span>
                  {formatAttending(event.attendees, t)}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <motion.span
                  className="material-symbols-outlined text-[17px]"
                  whileHover={{
                    scale: 1.15,
                  }}
                >
                  place
                </motion.span>

                <span>{localized.venue}</span>
              </div>
            )}
          </motion.div>

          {/* Capacity */}
          <motion.div
            className="
              mt-4
              border-t
              border-slate-100
              pt-4
            "
            initial={{
              opacity: 0,
            }}
            whileInView={{
              opacity: 1,
            }}
            viewport={{ once: true }}
            transition={{
              delay: 0.44,
              duration: 0.45,
            }}
          >
            <CapacityMeter event={event} />
          </motion.div>
        </div>

        {/* Animated bottom line */}
        <motion.div
          className="
            absolute
            bottom-0
            left-0
            h-1
            w-full
            origin-left
            bg-gradient-to-r
            from-violet-500
            via-purple-500
            to-blue-500
          "
          initial={{
            scaleX: 0,
            opacity: 0.5,
          }}
          whileHover={{
            scaleX: 1,
            opacity: 1,
          }}
          transition={{
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
          }}
        />

        {/* Bottom glow */}
        <motion.div
          className="
            pointer-events-none
            absolute
            -bottom-8
            left-1/2
            h-16
            w-2/3
            -translate-x-1/2
            rounded-full
            bg-violet-500/20
            opacity-0
            blur-2xl
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
          animate={{
            scaleX: [0.9, 1.1, 0.9],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </Link>
    </motion.article>
  )
}