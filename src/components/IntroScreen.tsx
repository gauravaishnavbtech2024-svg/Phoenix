'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { INTRO_END } from '@/three/store'

interface IntroScreenProps {
  onComplete: () => void
  reducedMotion?: boolean
}

/**
 * Lightweight HUD overlay during the 3D Phoenix intro.
 * The 3D Phoenix itself renders behind this HUD and glides directly into the background
 * without swapping visuals.
 */
export default function IntroScreen({ onComplete, reducedMotion = false }: IntroScreenProps) {
  useEffect(() => {
    const totalMs = reducedMotion ? 120 : INTRO_END * 1000
    const timer = setTimeout(onComplete, totalMs)
    return () => clearTimeout(timer)
  }, [onComplete, reducedMotion])

  return (
    <div className="pointer-events-none fixed inset-0 z-[40] flex flex-col items-center justify-end pb-14">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        className="text-center"
      >
        <p className="font-display text-xs uppercase tracking-[.55em] text-neon">
          The ICFAI University, Jaipur
        </p>
        <p className="mt-2 font-display text-lg uppercase tracking-[.45em] text-ivory/90">
          Inferno Reborn
        </p>
      </motion.div>

      <button
        type="button"
        onClick={onComplete}
        className="pointer-events-auto fixed bottom-6 right-6 z-[60] border border-white/20 bg-obsidian/80 px-4 py-2 font-display text-xs uppercase tracking-[.25em] text-ash backdrop-blur transition hover:border-ember hover:text-bone"
      >
        Skip Intro
      </button>
    </div>
  )
}
