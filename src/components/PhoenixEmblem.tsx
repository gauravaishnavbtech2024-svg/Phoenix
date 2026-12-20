'use client'

import { motion, useReducedMotion } from 'framer-motion'

/**
 * Displays the background-removed Phoenix emblem on the right side of the Home hero,
 * framed with a subtle crimson + royal-blue radial aura so its navy outlines and
 * scarlet plumage blend seamlessly with the dark #040917 theme.
 */
export default function PhoenixEmblem() {
  const reduced = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      initial={reduced ? { opacity: 0.9 } : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduced ? 0.2 : 0.9, delay: reduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className="pointer-events-none absolute right-[-14%] top-[44%] z-[1] w-[290px] -translate-y-1/2 opacity-25 sm:right-[-4%] sm:w-[360px] sm:opacity-35 lg:right-4 lg:top-[47%] lg:w-[400px] lg:opacity-95 xl:right-8 xl:w-[465px]"
    >
      <motion.div
        animate={reduced ? undefined : { y: [0, -10, 0] }}
        transition={reduced ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ willChange: 'transform' }}
        className="relative"
      >
        {/* Soft crimson + cobalt aura behind the emblem so dark-navy feather edges pop cleanly */}
        <div
          className="pointer-events-none absolute inset-2 -z-10 rounded-full opacity-75 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(229, 22, 36, 0.32) 0%, rgba(30, 79, 168, 0.38) 52%, transparent 76%)',
          }}
        />
        <img
          src="/phoenix-emblem.png"
          alt=""
          className="h-auto w-full select-none object-contain drop-shadow-[0_0_24px_rgba(229,22,36,0.28)] drop-shadow-[0_0_48px_rgba(77,142,255,0.26)]"
        />
      </motion.div>
    </motion.div>
  )
}
