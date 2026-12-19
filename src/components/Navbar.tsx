'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { FEST, NAV } from '@/config/fest'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('keydown', esc)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'border-b border-white/10 bg-ink/90 shadow-[0_8px_32px_rgb(0_0_0/0.55)] backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-ink/85 via-ink/45 to-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8" aria-label="Primary">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="inline-block h-2.5 w-2.5 rotate-45 bg-gradient-to-br from-fire via-ember to-volt shadow-[0_0_12px_#FF4D1A]" />
            <span className="bg-gradient-to-r from-bone via-fire to-ember bg-clip-text font-display text-lg font-bold tracking-[.22em] text-transparent transition group-hover:brightness-125 sm:text-xl sm:tracking-[.26em]">
              {FEST.name}
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map(({ label, to }) => {
              const isActive = to === '/' ? pathname === '/' : pathname.startsWith(to)
              return (
                <li key={to}>
                  <Link
                    href={to}
                    className="relative block px-3.5 py-2 font-display text-xs uppercase tracking-[.2em]"
                  >
                    <span
                      className={`transition-colors duration-300 ${
                        isActive ? 'text-bone' : 'text-ash hover:text-bone'
                      }`}
                    >
                      {label}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-3 -bottom-px h-[2px] bg-gradient-to-r from-fire via-ember to-volt shadow-[0_0_12px_2px_rgb(255_77_26/0.55),0_0_18px_2px_rgb(23_107_255/0.45)]"
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center border border-white/15 bg-obsidian/80 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 h-0.5 w-6 bg-bone transition-all ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-6 bg-ember transition-opacity ${
                  open ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-6 bg-bone transition-all ${
                  open ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Rendered outside <header> so backdrop-blur on <header> doesn't clip fixed inset-0 */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-white/10 bg-ink/95 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex min-h-full flex-col justify-center gap-2 px-6 py-8">
              {NAV.map(({ label, to }, i) => {
                const isActive = to === '/' ? pathname === '/' : pathname.startsWith(to)
                return (
                  <motion.li
                    key={to}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.035 }}
                  >
                    <Link
                      href={to}
                      onClick={() => setOpen(false)}
                      className={`block border-l-2 py-3 pl-5 font-display text-xl uppercase tracking-widest transition sm:text-2xl ${
                        isActive
                          ? 'border-ember bg-gradient-to-r from-fire/15 to-transparent text-bone'
                          : 'border-white/10 text-ash hover:border-volt hover:text-bone'
                      }`}
                    >
                      {label}
                    </Link>
                  </motion.li>
                )
              })}
              <li className="mt-6 pl-5 font-display text-xs uppercase tracking-[.35em] text-neon">
                {FEST.tagline}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
