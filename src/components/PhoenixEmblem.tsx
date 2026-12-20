'use client'

import { motion, useReducedMotion } from 'framer-motion'

/**
 * Displays the background-removed Phoenix emblem centered in the hero background
 * as a large watermark at 50% opacity.
 */
export default function PhoenixEmblem() {
  const reduced = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      initial={reduced ? { opacity: 0.5 } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 0.5, scale: 1 }}
      transition={{ duration: reduced ? 0.2 : 0.85, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className="pointer-events-none absolute left-1/2 top-1/2 z-[1] w-[min(94vw,520px)] -translate-x-1/2 -translate-y-1/2 sm:w-[min(80vw,640px)] lg:w-[min(60vw,740px)] xl:w-[780px]"
    >
      <motion.div
        animate={reduced ? undefined : { y: [0, -8, 0] }}
        transition={reduced ? undefined : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ willChange: 'transform' }}
        className="relative"
      >
        <div
          className="pointer-events-none absolute inset-6 -z-10 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(229, 22, 36, 0.26) 0%, rgba(30, 79, 168, 0.32) 52%, transparent 76%)',
          }}
        />
        <img
          src="/phoenix-emblem.png"
          alt=""
          className="h-auto w-full select-none object-contain drop-shadow-[0_0_28px_rgba(229,22,36,0.22)] drop-shadow-[0_0_52px_rgba(77,142,255,0.2)]"
        />
      </motion.div>
    </motion.div>
  )
}
