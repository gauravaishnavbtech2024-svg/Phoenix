'use client'

// Shared mutable state read inside the R3F render loop (no React re-renders).
const isBrowser = typeof window !== 'undefined'

export const env = {
  get webgl() {
    if (!isBrowser) return true
    try {
      const c = document.createElement('canvas')
      return !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      return false
    }
  },
  get reduced() {
    if (!isBrowser) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  },
  get low() {
    if (!isBrowser) return false
    return window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4
  },
}

export const store = {
  introActive: false,
  introStart: 0,
  scrollP: 0,
  scrollV: 0,
  dim: 1,
  page: '/',
  flame: 0,
  emit: { x: 0, y: 0, z: 0 },
}

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const sm = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a))
  return x * x * (3 - 2 * x)
}

export const INTRO_END = 2.6

/**
 * Intro timeline (seconds):
 * 0.0 - 1.0s: 3D Phoenix awakens at center stage with embers
 * 1.0 - 2.6s: Same 3D Phoenix glides smoothly to the right background position
 */
export function introPose(t: number) {
  const awaken = sm(0, 0.75, t)
  const settle = sm(1.0, INTRO_END, t)
  const arc = Math.sin(settle * Math.PI)
  return {
    vis: 0.15 + 0.85 * awaken,
    settle,
    flame: 0.9 * awaken * (1 - settle * 0.65) + 0.25 * settle,
    y: 0.35 * arc,
    scale: lerp(1.22, 1.0, settle),
    freq: lerp(2.4, 1.5, settle),
    camY: 0,
  }
}

export const HERO_POSE = {
  vis: 1,
  settle: 1,
  flame: 0.25,
  y: 0,
  scale: 1,
  freq: 1.5,
  camY: 0,
}
