'use client'

import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FEST } from '@/config/fest'

const TAGLINE_CHARS = FEST.tagline.split('')

// Pre-computed deterministic ash particles (compositor-only transform + opacity)
const ASH_MOTES = Array.from({ length: 18 }, (_, i) => ({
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
 * 2. A fast-flying SVG Phoenix streaks left -> right across the headline, revealing "PHOENIX" behind it.
 * 3. Glowing ashes sweep across to write "INFERNO REBORN" character-by-character.
 * Follows 60fps-animation (transform/opacity/clip-path only) & accessible-animation (reduced-motion fade).
 */
export default function PhoenixTitleReveal() {
  const reduced = useReducedMotion()

  const ashParticles = useMemo(() => ASH_MOTES, [])

  if (reduced) {
    return (
      <>
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="glow-phoenix-title bg-gradient-to-r from-fire via-ember via-55% to-bone bg-clip-text font-display text-[clamp(2.65rem,13.5vw,8.8rem)] font-bold leading-[0.95] tracking-[.05em] text-transparent sm:tracking-[.06em]"
        >
          {FEST.name}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.08 }}
          className="mt-3 flex flex-wrap items-center gap-4"
        >
          <p className="font-display text-[clamp(0.92rem,3.2vw,1.65rem)] uppercase tracking-[.26em] text-neon sm:tracking-[.48em]">
            {FEST.tagline}
          </p>
          <span className="hidden h-px w-16 bg-gradient-to-r from-neon to-transparent sm:inline-block" />
        </motion.div>
      </>
    )
  }

  return (
    <>
      {/* Stage 1: Fast Flying Phoenix (L -> R) revealing "PHOENIX" behind it */}
      <div className="relative w-fit overflow-visible">
        <motion.h1
          initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.2 }}
          animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
          transition={{
            clipPath: { duration: 0.92, delay: 0.22, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.25, delay: 0.22 },
          }}
          className="glow-phoenix-title bg-gradient-to-r from-fire via-ember via-55% to-bone bg-clip-text font-display text-[clamp(2.65rem,13.5vw,8.8rem)] font-bold leading-[0.95] tracking-[.05em] text-transparent sm:tracking-[.06em]"
        >
          {FEST.name}
        </motion.h1>

        {/* Fast-flying inline SVG Phoenix streaking left -> right */}
        <motion.div
          aria-hidden="true"
          initial={{ x: '-22%', y: '-42%', opacity: 0, scale: 0.82 }}
          animate={{
            x: ['-22%', '112%'],
            y: ['-42%', '-56%', '-48%'],
            opacity: [0, 1, 1, 0],
            scale: [0.85, 1.08, 0.95],
          }}
          transition={{
            duration: 1.05,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
            opacity: { duration: 1.05, delay: 0.12, times: [0, 0.12, 0.82, 1] },
          }}
          className="pointer-events-none absolute left-0 top-1/2 z-20 w-28 sm:w-40 md:w-48"
          style={{ willChange: 'transform, opacity' }}
        >
          <svg viewBox="0 0 220 120" className="h-auto w-full overflow-visible">
            <defs>
              <linearGradient id="fly-wing-fire" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#176BFF" />
                <stop offset="40%" stopColor="#FF2525" />
                <stop offset="78%" stopColor="#FF4D1A" />
                <stop offset="100%" stopColor="#FFE28A" />
              </linearGradient>
              <linearGradient id="fly-trail" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#FF4D1A" stopOpacity="0" />
                <stop offset="60%" stopColor="#FF2525" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FF7A18" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            {/* Speed flame trail behind the flying bird */}
            <path
              d="M-55 58 C10 48, 55 52, 96 60 C55 68, 12 72, -55 58Z"
              fill="url(#fly-trail)"
            />
            <path
              d="M-32 42 C18 40, 56 46, 88 56"
              stroke="#00BFFF"
              strokeOpacity="0.65"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Sweeping back wing */}
            <path
              d="M110 56 C86 24, 54 10, 22 6 C44 26, 62 36, 78 44 C52 40, 34 34, 16 28 C38 46, 64 54, 92 58Z"
              fill="url(#fly-wing-fire)"
            />
            {/* Main near wing */}
            <path
              d="M114 60 C96 22, 72 6, 36 2 C60 22, 74 36, 88 48 C66 44, 48 40, 26 36 C54 54, 78 62, 104 64Z"
              fill="url(#fly-wing-fire)"
              stroke="#FFFFFF"
              strokeOpacity="0.35"
              strokeWidth="0.9"
            />
            {/* Flowing tail plumes */}
            <path
              d="M92 64 C66 74, 34 86, 4 92 C34 80, 58 70, 82 62Z"
              fill="#FF2525"
            />
            <path
              d="M86 68 C58 84, 28 96, 2 106 C32 94, 58 82, 84 72Z"
              fill="#176BFF"
              opacity="0.85"
            />
            {/* Sleek body, arched neck & sharp beak facing right */}
            <path
              d="M88 64 C108 58, 134 52, 152 48 C164 45, 174 44, 184 48 L198 52 L182 56 C170 59, 156 64, 136 68 C118 72, 100 72, 88 64Z"
              fill="#FF4D1A"
            />
            {/* Flaming crest */}
            <path
              d="M168 46 C154 34, 140 28, 126 26 C142 36, 154 42, 162 47Z"
              fill="#FF7A18"
            />
            {/* Glowing eye */}
            <circle cx="176" cy="50" r="2.2" fill="#FFFFFF" />
          </svg>
        </motion.div>
      </div>

      {/* Stage 2: "INFERNO REBORN" written into appearance by glowing ashes */}
      <div className="relative mt-3 flex flex-wrap items-center gap-4">
        <div className="relative inline-block">
          <p
            aria-label={FEST.tagline}
            className="font-display text-[clamp(0.92rem,3.2vw,1.65rem)] uppercase tracking-[.26em] text-neon sm:tracking-[.48em]"
          >
            {TAGLINE_CHARS.map((ch, idx) => {
              const charDelay = 1.15 + (idx / Math.max(1, TAGLINE_CHARS.length - 1)) * 0.95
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
                delay: 1.12,
                ease: 'linear',
                opacity: { duration: 1.0, delay: 1.12, times: [0, 0.08, 0.9, 1] },
              }}
              style={{ willChange: 'transform, opacity' }}
              className="absolute inset-y-0 left-0 w-full"
            >
              <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-amber-flame shadow-[0_0_14px_3px_#FF4D1A,0_0_24px_4px_#00BFFF]" />
            </motion.div>

            {ashParticles.map((m) => (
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
                  delay: 1.12 + m.delayOffset,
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
                    ? 'bg-neon shadow-[0_0_8px_#00BFFF]'
                    : 'bg-ember shadow-[0_0_8px_#FF4D1A]'
                }`}
              />
            ))}
          </div>
        </div>

        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 2.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left center' }}
          className="hidden h-px w-16 bg-gradient-to-r from-neon to-transparent sm:inline-block"
        />
      </div>
    </>
  )
}
