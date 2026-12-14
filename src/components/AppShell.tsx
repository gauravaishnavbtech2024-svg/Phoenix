'use client'

import { ReactNode, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Backdrop from './Backdrop'
import Navbar from './Navbar'
import Footer from './Footer'

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    if (!first.current) mainRef.current?.focus({ preventScroll: true })
    first.current = false
  }, [pathname])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only fixed left-4 top-4 z-[80] border border-ember bg-obsidian px-4 py-2 font-display text-sm text-bone focus:not-sr-only"
      >
        Skip to content
      </a>

      <Backdrop embers />

      <Navbar />
      <main ref={mainRef} id="main" tabIndex={-1} className="relative z-10 min-h-svh outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </MotionConfig>
  )
}
