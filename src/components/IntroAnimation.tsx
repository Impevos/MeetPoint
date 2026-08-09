import { motion } from 'motion/react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'

type IntroAnimationProps = {
  onComplete: () => void
}

export default function IntroAnimation({
  onComplete,
}: IntroAnimationProps) {
  return (
    <motion.div
      initial={{
        opacity: 1,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(8px)',
      }}
      transition={{
        duration: 0.5,
        ease: 'easeInOut',
      }}
      className="
        fixed
        inset-0
        z-[99999]
        flex
        items-center
        justify-center
        overflow-hidden
        bg-gradient-to-br
        from-violet-400
        via-purple-500
        to-blue-500
      "
    >
      {/* ================================================
          MAIN LIGHT
      ================================================= */}

      <motion.div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-white/20
          blur-[140px]
        "
        initial={{
          scale: 0.55,
          opacity: 0,
        }}
        animate={{
          scale: [0.55, 1.15, 1],
          opacity: [0, 0.6, 0.3],
        }}
        transition={{
          duration: 2.1,
          ease: [0.16, 1, 0.3, 1],
        }}
      />

      {/* ================================================
          PURPLE GLOW
      ================================================= */}

      <motion.div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[420px]
          w-[420px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-purple-300/25
          blur-[100px]
        "
        animate={{
          scale: [0.8, 1.25, 0.9],
          opacity: [0.2, 0.5, 0.25],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* ================================================
          PARTICLES
      ================================================= */}

      {Array.from({ length: 20 }).map(
        (_, index) => (
          <motion.span
            key={index}
            className="
              pointer-events-none
              absolute
              left-1/2
              top-1/2
              text-lg
              text-white/70
            "
            initial={{
              opacity: 0,
              scale: 0,
              x: 0,
              y: 0,
            }}
            animate={{
              opacity: [0, 0.9, 0],
              scale: [0, 1.2, 0],
              x:
                Math.cos(index * 1.7) *
                (140 + index * 13),
              y:
                Math.sin(index * 1.7) *
                (110 + index * 11),
            }}
            transition={{
              duration: 2.1,
              delay: index * 0.035,
              repeat: Infinity,
              repeatDelay: 0.2,
              ease: 'easeOut',
            }}
          >
            ✦
          </motion.span>
        ),
      )}

      {/* ================================================
          MAIN CONTENT
      ================================================= */}

      <div
        className="
          relative
          z-10
          flex
          -translate-y-6
          flex-col
          items-center
          text-center
          sm:-translate-y-8
        "
      >
        {/* ============================================
            LOTTIE
        ============================================= */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.55,
            y: 15,
          }}
          animate={{
            opacity: 1,
            scale: [0.55, 1.12, 1],
            y: [15, -8, 0],
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            mb-[-4px]
            h-60
            w-60
            sm:mb-[-6px]
            sm:h-72
            sm:w-72
            md:h-80
            md:w-80
          "
        >
          <DotLottieReact
            src="/animations/loading.lottie"
            loop
            autoplay
          />
        </motion.div>

        {/* ============================================
            MEETPOINT
        ============================================= */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.8,
            filter: 'blur(8px)',
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: [0.8, 1.08, 1],
            filter: 'blur(0px)',
          }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            font-display
            text-6xl
            font-bold
            tracking-[-0.055em]
            text-white
            drop-shadow-[0_8px_30px_rgba(255,255,255,0.2)]
            sm:text-7xl
            md:text-8xl
          "
        >
          MeetPoint
        </motion.h1>

        {/* ============================================
            SUBTITLE
        ============================================= */}

        <motion.p
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.65,
            duration: 0.5,
            ease: 'easeOut',
          }}
          className="
            mt-3
            text-xs
            font-semibold
            uppercase
            tracking-[0.32em]
            text-white/80
            sm:text-sm
          "
        >
          Find your next experience
        </motion.p>

        {/* ============================================
            LOADING DOTS
        ============================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.85,
            duration: 0.35,
          }}
          className="
            mt-7
            flex
            items-center
            gap-2
          "
        >
          {[0, 1, 2].map((index) => (
            <motion.span
              key={index}
              className="
                h-2
                w-2
                rounded-full
                bg-white
              "
              animate={{
                opacity: [0.25, 1, 0.25],
                scale: [0.75, 1.3, 0.75],
              }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: index * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* ================================================
          BOTTOM TEXT
      ================================================= */}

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
          delay: 0.95,
          duration: 0.45,
        }}
        className="
          absolute
          bottom-8
          left-0
          right-0
          text-center
          text-[10px]
          font-medium
          uppercase
          tracking-[0.3em]
          text-white/50
        "
      >
        Discover • Connect • Experience
      </motion.div>
    </motion.div>
  )
}