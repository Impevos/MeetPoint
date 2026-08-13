import { motion } from 'motion/react'

export default function LivingBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Large lavender glow */}
      <motion.div
        className="
          absolute
          -left-40
          -top-40
          h-[520px]
          w-[520px]
          rounded-full
          bg-violet-300/30
          blur-[110px]
        "
        animate={{
          x: [0, 70, 0],
          y: [0, 50, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Large blue glow */}
      <motion.div
        className="
          absolute
          -right-32
          top-10
          h-[460px]
          w-[460px]
          rounded-full
          bg-blue-300/25
          blur-[110px]
        "
        animate={{
          x: [0, -60, 0],
          y: [0, 80, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Small center glow */}
      <motion.div
        className="
          absolute
          left-[42%]
          top-[32%]
          h-32
          w-32
          rounded-full
          bg-purple-300/20
          blur-[70px]
        "
        animate={{
          opacity: [0.3, 0.7, 0.3],
          scale: [0.9, 1.2, 0.9],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Soft cyan glow */}
      <motion.div
        className="
          absolute
          bottom-10
          right-[30%]
          h-40
          w-40
          rounded-full
          bg-cyan-300/15
          blur-[90px]
        "
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Subtle grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-40" />

      {/* Bottom fade */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          h-48
          bg-gradient-to-b
          from-transparent
          to-[#f8f7ff]
        "
      />
    </div>
  )
}