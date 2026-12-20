'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FEST } from '@/config/fest'

// Persists across client-side route transitions so navigating away and back shows static text
let hasPlayedTitleReveal = false

const TITLE_CHARS = FEST.name.split('')
const TAGLINE_CHARS = FEST.tagline.split('')

// Pre-computed deterministic ash particles (compositor-only transform + opacity)
const TITLE_ASH_MOTES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  pct: (i / 19) * 100,
  dx: ((i % 5) - 2) * 12,
  dy: -24 - (i % 4) * 14,
  size: 2.5 + (i % 3) * 1.2,
  isBlue: i % 6 === 0,
  delayOffset: (i / 19) * 0.85,
}))

const TAGLINE_ASH_MOTES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  pct: (i / 17) * 100,
  dx: ((i % 5) - 2) * 9,
  dy: -18 - (i % 4) * 11,
  size: 2 + (i % 3),
  isBlue: i % 5 === 0,
  delayOffset: (i / 17) * 0.95,
}))

/**
 * PhoenixTitleReveal
 * 1. Page loads with everything visible except PHOENIX & INFERNO REBORN.
 * 2. Glowing ashes sweep across to write "PHOENIX" character-by-character.
 * 3. Glowing ashes then sweep across to write "INFERNO REBORN" character-by-character.
 * Follows 60fps-animation (transform/opacity only) & accessible-animation (reduced-motion fade).
 */
export default function PhoenixTitleReveal() {
  const reduced = useReducedMotion()
  const [skipAnimation] = useState(() => hasPlayedTitleReveal)

  const titleAsh = useMemo(() => TITLE_ASH_MOTES, [])
  const taglineAsh = useMemo(() => TAGLINE_ASH_MOTES, [])

  useEffect(() => {
    if (skipAnimation) return
    const mountedAt = performance.now()
    const timer = setTimeout(() => {
      hasPlayedTitleReveal = true
    }, 2150)
    return () => {
      clearTimeout(timer)
      // Avoid marking played during immediate React StrictMode dev remount
      if (performance.now() - mountedAt > 200) {
        hasPlayedTitleReveal = true
      }
    }
  }, [skipAnimation])

  if (skipAnimation) {
    return (
      <>
        <div className="relative mx-auto w-fit">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-4 -z-10 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(229, 22, 36, 0.55) 0%, rgba(255, 36, 56, 0.24) 48%, transparent 74%)',
            }}
          />
          <h1 className="font-phoenix text-[clamp(2.85rem,13.5vw,8.8rem)] font-bold leading-[0.95] tracking-[.01em]">
            <span className="relative inline-block">
              <span aria-hidden="true" className="phoenix-letter-glow">
                {FEST.name}
              </span>
              <span className="phoenix-letter-metal absolute inset-0">{FEST.name}</span>
            </span>
          </h1>
        </div>
        <div className="relative mt-3 flex flex-wrap items-center justify-center gap-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-3 -z-10 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(77, 142, 255, 0.48) 0%, rgba(30, 79, 168, 0.26) 52%, transparent 76%)',
            }}
          />
          <p className="glow-inferno-subtitle pl-[.12em] font-display text-[clamp(1.2rem,4vw,2.25rem)] font-bold uppercase tracking-[.12em] sm:pl-[.2em] sm:tracking-[.2em]">
            {FEST.tagline}
          </p>
        </div>
      </>
    )
  }

  if (reduced) {
    return (
      <>
        <div className="relative mx-auto w-fit">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-4 -z-10 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(229, 22, 36, 0.5) 0%, rgba(255, 36, 56, 0.22) 48%, transparent 74%)',
            }}
          />
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="font-phoenix text-[clamp(2.85rem,13.5vw,8.8rem)] font-bold leading-[0.95] tracking-[.01em]"
          >
            <span className="relative inline-block">
              <span aria-hidden="true" className="phoenix-letter-glow">
                {FEST.name}
              </span>
              <span className="phoenix-letter-metal absolute inset-0">{FEST.name}</span>
            </span>
          </motion.h1>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.08 }}
          className="relative mt-3 flex flex-wrap items-center justify-center gap-4"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-3 -z-10 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(77, 142, 255, 0.45) 0%, rgba(30, 79, 168, 0.24) 52%, transparent 76%)',
            }}
          />
          <p className="glow-inferno-subtitle pl-[.12em] font-display text-[clamp(1.2rem,4vw,2.25rem)] font-bold uppercase tracking-[.12em] sm:pl-[.2em] sm:tracking-[.2em]">
            {FEST.tagline}
          </p>
        </motion.div>
      </>
    )
  }

  return (
    <>
      {/* Stage 1: "PHOENIX" written into appearance by glowing ashes */}
      <div className="relative mx-auto w-fit overflow-visible">
        {/* Ambient crimson/scarlet halo behind PHOENIX */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.2, ease: 'easeOut' }}
          className="pointer-events-none absolute -inset-x-10 -inset-y-4 -z-10 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(229, 22, 36, 0.55) 0%, rgba(255, 36, 56, 0.24) 48%, transparent 74%)',
          }}
        />

        <h1
          aria-label={FEST.name}
          className="font-phoenix text-[clamp(2.85rem,13.5vw,8.8rem)] font-bold leading-[0.95] tracking-[.01em]"
        >
          {TITLE_CHARS.map((ch, idx) => {
            const charDelay = 0.16 + (idx / Math.max(1, TITLE_CHARS.length - 1)) * 0.78
            return (
              <motion.span
                key={`${ch}-${idx}`}
                initial={{ opacity: 0, y: 10, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.28,
                  delay: charDelay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ willChange: 'transform, opacity' }}
                className="relative inline-block"
              >
                <span aria-hidden="true" className="phoenix-letter-glow">
                  {ch}
                </span>
                <span className="phoenix-letter-metal absolute inset-0">{ch}</span>
              </motion.span>
            )
          })}
        </h1>

        {/* Sweeping ash-writing ember nib (pure transform) + rising ash motes for PHOENIX */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
          <motion.div
            initial={{ x: '-100%', opacity: 0 }}
            animate={{
              x: ['-100%', '0%'],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 0.92,
              delay: 0.14,
              ease: 'linear',
              opacity: { duration: 0.92, delay: 0.14, times: [0, 0.08, 0.88, 1] },
            }}
            style={{ willChange: 'transform, opacity' }}
            className="absolute inset-y-0 left-0 w-full"
          >
            <span className="absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-ember shadow-[0_0_20px_5px_#E51624,0_0_34px_6px_#FF2438]" />
          </motion.div>

          {titleAsh.map((m) => (
            <motion.span
              key={m.id}
              initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
              animate={{
                opacity: [0, 0.95, 0],
                x: m.dx,
                y: m.dy,
                scale: [1, 1.25, 0.25],
              }}
              transition={{
                duration: 0.85,
                delay: 0.14 + m.delayOffset,
                ease: 'easeOut',
              }}
              style={{
                left: `${m.pct}%`,
                top: '54%',
                width: `${m.size}px`,
                height: `${m.size}px`,
                willChange: 'transform, opacity',
              }}
              className={`absolute rounded-full ${
                m.isBlue
                  ? 'bg-neon shadow-[0_0_8px_#4D8EFF]'
                  : 'bg-fire shadow-[0_0_10px_#E51624]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Stage 2: "INFERNO REBORN" written into appearance by glowing ashes */}
      <div className="relative mt-3 flex flex-wrap items-center justify-center gap-4">
        <div className="relative inline-block">
          {/* Ambient royal/electric-blue halo behind INFERNO REBORN */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 1.15, ease: 'easeOut' }}
            className="pointer-events-none absolute -inset-x-8 -inset-y-3 -z-10 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(77, 142, 255, 0.48) 0%, rgba(30, 79, 168, 0.26) 52%, transparent 76%)',
            }}
          />

          <p
            aria-label={FEST.tagline}
            className="glow-inferno-subtitle pl-[.12em] font-display text-[clamp(1.2rem,4vw,2.25rem)] font-bold uppercase tracking-[.12em] sm:pl-[.2em] sm:tracking-[.2em]"
          >
            {TAGLINE_CHARS.map((ch, idx) => {
              const charDelay = 1.12 + (idx / Math.max(1, TAGLINE_CHARS.length - 1)) * 0.95
              return (
                <motion.span
                  key={`${ch}-${idx}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: charDelay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              )
            })}
          </p>

          {/* Sweeping ash-writing ember nib (pure transform) + rising ash motes */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{
                x: ['-100%', '0%'],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 1.0,
                delay: 1.1,
                ease: 'linear',
                opacity: { duration: 1.0, delay: 1.1, times: [0, 0.08, 0.9, 1] },
              }}
              style={{ willChange: 'transform, opacity' }}
              className="absolute inset-y-0 left-0 w-full"
            >
              <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-ember shadow-[0_0_14px_3px_#E51624,0_0_24px_4px_#4D8EFF]" />
            </motion.div>

            {taglineAsh.map((m) => (
              <motion.span
                key={m.id}
                initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
                animate={{
                  opacity: [0, 0.95, 0],
                  x: m.dx,
                  y: m.dy,
                  scale: [1, 1.2, 0.3],
                }}
                transition={{
                  duration: 0.75,
                  delay: 1.1 + m.delayOffset,
                  ease: 'easeOut',
                }}
                style={{
                  left: `${m.pct}%`,
                  top: '50%',
                  width: `${m.size}px`,
                  height: `${m.size}px`,
                  willChange: 'transform, opacity',
                }}
                className={`absolute rounded-full ${
                  m.isBlue
                    ? 'bg-neon shadow-[0_0_8px_#4D8EFF]'
                    : 'bg-fire shadow-[0_0_8px_#E51624]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
