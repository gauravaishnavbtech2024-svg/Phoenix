'use client'

import Link from 'next/link'
import { FEST, NAV } from '@/config/fest'
import { isHttps } from '@/lib/validate'

const ICONS: Record<string, string> = {
  instagram:
    'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5.5A4.5 4.5 0 1 0 12 16.5 4.5 4.5 0 0 0 12 7.5Zm5.2-2.2a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z',
  linkedin:
    'M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2.5 9h3v12h-3V9Zm6 0h2.9v1.7c.5-.9 1.7-2 3.6-2 3.4 0 4 2.2 4 5.2V21h-3v-6.1c0-1.5 0-3.3-2-3.3s-2.4 1.6-2.4 3.2V21h-3V9Z',
  youtube:
    'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z',
}

export default function Footer() {
  return (
    <footer className="relative z-10 mt-16 overflow-hidden border-t border-white/10 bg-abyss/90 backdrop-blur-md">
      <div className="h-[2px] w-full bg-gradient-to-r from-crimson via-ember via-50% to-volt" />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 pt-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="bg-gradient-to-r from-bone via-fire to-amber-flame bg-clip-text font-display text-3xl font-bold tracking-[.25em] text-transparent">
            {FEST.name}
          </p>
          <p className="mt-1 font-display text-xs tracking-[.5em] text-neon">{FEST.tagline}</p>
          <p className="mt-4 text-sm text-ash">Rise from the ashes. Ignite the future.</p>
          <p className="mt-2 text-xs text-ash/70">{FEST.collegeName}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link className="text-ivory/80 transition hover:text-ember" href={n.to}>
                  {n.label.replace(' Us', '')}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 md:items-end">
          <span className="font-display text-[10px] uppercase tracking-[.35em] text-ash">Connect</span>
          <div className="flex gap-3">
            {Object.entries(ICONS).map(([k, d]) => {
              const url = FEST.social[k]
              const on = isHttps(url)
              const cls =
                'grid h-10 w-10 place-items-center border border-white/15 bg-obsidian/70 text-ivory transition'
              const svg = (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d={d} />
                </svg>
              )
              return on ? (
                <a
                  key={k}
                  href={url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={k}
                  className={`${cls} hover:border-ember hover:text-ember hover:shadow-[0_0_16px_rgb(255_77_26/0.4)]`}
                >
                  {svg}
                </a>
              ) : (
                <span
                  key={k}
                  aria-label={`${k} (link not set)`}
                  className={`${cls} cursor-not-allowed text-white/25`}
                >
                  {svg}
                </span>
              )
            })}
          </div>
        </div>
      </div>

      <p className="relative border-t border-white/5 bg-ink py-4 text-center text-xs text-ash/70">
        © {new Date().getFullYear()} {FEST.name} TechFest · {FEST.collegeName}. All rights reserved.
      </p>
    </footer>
  )
}
