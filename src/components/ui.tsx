'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export const Page = ({ children }: { children: ReactNode }) => (
  <section className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-8 sm:pb-24 sm:pt-28">{children}</section>
)

export const Title = ({ kicker, children }: { kicker?: string; children: ReactNode }) => (
  <header className="mb-10 sm:mb-12">
    {kicker && (
      <p className="mb-3 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[.3em] text-neon sm:tracking-[.45em]">
        <span className="inline-block h-1.5 w-1.5 rotate-45 bg-ember shadow-[0_0_8px_#E51624]" />
        {kicker}
      </p>
    )}
    <h1 className="bg-gradient-to-r from-bone via-bone to-ivory/80 bg-clip-text font-display text-[clamp(1.85rem,5.8vw,4rem)] font-bold uppercase leading-tight tracking-wider text-transparent">
      {children}
    </h1>
    <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-fire via-amber-flame to-volt shadow-[0_0_14px_rgb(229_22_36/0.5)] sm:mt-5 sm:w-28" />
  </header>
)

export const Reveal = ({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.55, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

export const Notice = ({ children }: { children: ReactNode }) => (
  <p className="mb-8 border border-amber-flame/40 bg-amber-flame/10 px-4 py-3 text-sm text-amber-200 shadow-[0_0_20px_rgb(255_122_24/0.12)]">
    {children}
  </p>
)

export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setV(to)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400)
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])

  return (
    <span ref={ref} className="text-bone">
      {v.toLocaleString()}
      {suffix}
    </span>
  )
}
