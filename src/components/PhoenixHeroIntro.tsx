'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * PhoenixHeroIntro
 * 1. On homepage startup, displays the recolored Phoenix in front at center stage
 *    while blurring the entire page behind it.
 * 2. After ~1.2s, clears the blur and smoothly arcs the Phoenix to the right side
 *    of the hero section, where it remains in the background.
 */
export default function PhoenixHeroIntro() {
  const [phase, setPhase] = useState<'intro' | 'moving' | 'settled'>('intro')
  const [isDesktop, setIsDesktop] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setPhase('settled')
      return () => mq.removeEventListener('change', sync)
    }

    const t1 = setTimeout(() => setPhase('moving'), 1150)
    const t2 = setTimeout(() => setPhase('settled'), 2350)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      mq.removeEventListener('change', sync)
    }
  }, [])

  const isIntro = phase === 'intro'
  const isMoving = phase === 'moving'
  const isSettled = phase === 'settled'

  return (
    <>
      {/* Full-screen blur overlay over navbar + hero content during the intro */}
      <AnimatePresence>
        {isIntro && (
          <motion.div
            key="phoenix-blur-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="pointer-events-none fixed inset-0 z-[55] bg-ink/55 backdrop-blur-xl"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Phoenix image: starts front-and-center (1), arcs smoothly to the right (2) */}
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute w-[270px] sm:w-[350px] lg:w-[440px] xl:w-[500px] ${
          isSettled ? 'z-[1]' : 'z-[60]'
        }`}
        style={{ x: '-50%', y: '-50%' }}
        initial={{
          left: '50%',
          top: '48%',
          scale: 0.84,
          opacity: 0,
        }}
        animate={
          isIntro
            ? {
                left: '50%',
                top: '48%',
                scale: 1.06,
                opacity: 1,
              }
            : {
                left: isDesktop ? '75%' : '68%',
                top: isMoving ? ['48%', '40%', '47%'] : '47%',
                scale: isDesktop ? 1 : 0.88,
                opacity: isDesktop ? 0.96 : 0.36,
              }
        }
        transition={{
          duration: isIntro ? 0.7 : 1.15,
          ease: [0.22, 1, 0.36, 1],
          top: isMoving
            ? { duration: 1.15, ease: 'easeInOut', times: [0, 0.45, 1] }
            : { duration: 0.6 },
        }}
      >
        <motion.div
          animate={
            isSettled
              ? { y: [0, -10, 0] }
              : { y: 0 }
          }
          transition={
            isSettled
              ? { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.3 }
          }
          className="relative"
        >
          {/* Ambient red-orange + electric-blue aura behind the Phoenix */}
          <div
            className="pointer-events-none absolute inset-4 -z-10 rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 45% 45%, rgba(255,77,26,0.45), rgba(23,107,255,0.35) 55%, transparent 75%)',
            }}
          />
          <img
            src="/phoenix-hero.png"
            alt=""
            className="h-auto w-full select-none object-contain drop-shadow-[0_0_32px_rgba(255,77,26,0.45)]"
          />
        </motion.div>
      </motion.div>
    </>
  )
}
