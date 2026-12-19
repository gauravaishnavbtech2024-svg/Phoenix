'use client'

import Link from 'next/link'
import { ArrowUpRight, Calendar, Flame, MapPin, Sparkles } from 'lucide-react'
import { FEST } from '@/config/fest'
import { EVENTS, whenText } from '@/config/events'
import Countdown from '@/components/Countdown'
import { Counter, Reveal } from '@/components/ui'
import EventVector from '@/components/EventVector'
import PhoenixHeroIntro from '@/components/PhoenixHeroIntro'

const STAT_META = [
  'Across 7 tracks',
  'Non-stop action',
  'Esports & jams',
  'Live stage acts',
]

export default function HomeView() {
  const featured = EVENTS.filter((e) => e.featured)

  return (
    <>
      {/* Full-Bleed Summit-Inspired Hero + Floating Metrics Bar */}
      <section className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-between px-4 pb-8 pt-24 sm:px-8 sm:pt-28">
        <PhoenixHeroIntro />

        <div className="relative z-10 my-auto max-w-3xl py-4 sm:py-6">
          <div className="mb-5 inline-flex max-w-full items-center gap-2.5 border border-white/15 bg-obsidian/80 px-3 py-1.5 backdrop-blur-md sm:px-3.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-neon shadow-[0_0_10px_#00BFFF]" />
            <span className="font-display text-[10px] uppercase tracking-[.16em] text-ivory/90 sm:text-[11px] sm:tracking-[.3em]">
              {FEST.collegeName} · Annual TechFest
            </span>
          </div>

          <h1 className="glow-phoenix-title bg-gradient-to-r from-fire via-ember via-55% to-bone bg-clip-text font-display text-[clamp(2.65rem,13.5vw,8.8rem)] font-bold leading-[0.95] tracking-[.05em] text-transparent sm:tracking-[.06em]">
            {FEST.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <p className="font-display text-[clamp(0.92rem,3.2vw,1.65rem)] uppercase tracking-[.26em] text-neon sm:tracking-[.48em]">
              {FEST.tagline}
            </p>
            <span className="hidden h-px w-16 bg-gradient-to-r from-neon to-transparent sm:inline-block" />
          </div>

          <p className="mt-5 max-w-xl border-l-2 border-ember pl-4 text-base leading-relaxed text-ivory/85 sm:mt-6 sm:text-lg">
            “{FEST.slogan}”
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <Link
              href="/events"
              className="group inline-flex w-full items-center justify-center gap-2 border border-fire bg-gradient-to-r from-fire via-ember to-amber-flame px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[.22em] text-bone shadow-[0_0_28px_rgb(255_77_26/0.4)] transition hover:brightness-110 hover:shadow-[0_0_38px_rgb(255_77_26/0.65)] sm:w-auto sm:px-7"
            >
              Explore Events
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/about"
              className="inline-flex w-full items-center justify-center gap-2 border border-volt/80 bg-royal/45 px-6 py-3.5 font-display text-sm uppercase tracking-[.22em] text-bone shadow-[0_0_24px_rgb(23_107_255/0.22)] backdrop-blur transition hover:bg-volt hover:shadow-[0_0_32px_rgb(23_107_255/0.55)] sm:w-auto sm:px-7"
            >
              Discover Phoenix
            </Link>

            <Link
              href="/schedule"
              className="inline-flex items-center gap-2 px-1 py-2 font-display text-xs uppercase tracking-[.26em] text-ash transition hover:text-neon sm:px-3 sm:py-3"
            >
              <Calendar className="h-3.5 w-3.5 text-ember" />
              View Schedule
            </Link>
          </div>

          <Countdown />
        </div>

        {/* Floating Metrics Bar */}
        <div className="phoenix-card relative z-10 mt-4 border border-white/15 shadow-[0_18px_60px_rgb(0_0_0/0.75)]">
          <div className="pointer-events-none h-[2px] w-full bg-gradient-to-r from-fire via-amber-flame via-50% to-volt" />
          <div className="grid grid-cols-2 md:grid-cols-4">
            {FEST.stats.map((s, i) => {
              const isBlue = i % 2 === 1
              const borderClasses = [
                i % 2 === 0 ? 'border-r border-white/10' : 'md:border-r md:border-white/10',
                i < 2 ? 'border-b border-white/10 md:border-b-0' : '',
                i === FEST.stats.length - 1 ? 'md:border-r-0' : '',
              ].join(' ')
              return (
                <div
                  key={s.label}
                  className={`flex flex-col justify-between px-4 py-3.5 sm:px-5 sm:py-4 ${borderClasses}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[10px] uppercase tracking-[.22em] text-ash sm:text-[11px] sm:tracking-[.28em]">
                      {s.label}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rotate-45 ${
                        isBlue
                          ? 'bg-neon shadow-[0_0_8px_#00BFFF]'
                          : 'bg-ember shadow-[0_0_8px_#FF4D1A]'
                      }`}
                    />
                  </div>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <span className="font-display text-2xl font-bold sm:text-3xl">
                      <Counter to={s.value} suffix={s.suffix} />
                    </span>
                    <span className="hidden text-[11px] text-ash/75 sm:inline">{STAT_META[i] ?? ''}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Summit-Inspired Overview Strip */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="phoenix-card h-full border border-ember/30 p-7 sm:p-9">
              <p className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[.4em] text-ember">
                <Flame className="h-3.5 w-3.5" />
                The Rebirth of Innovation
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-wider text-bone sm:text-3xl">
                Two Days of Code, Machines, Strategy &amp; Stage
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-ivory/75">
                Phoenix is our university&apos;s annual two-day TechFest — bringing together builders,
                gamers, engineers, and performers under one roof at {FEST.collegeName}.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[.28em] text-neon transition hover:text-bone"
              >
                Read our story
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="phoenix-card flex h-full flex-col justify-between border border-volt/35 p-7 sm:p-9">
              <div>
                <p className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-[.4em] text-neon">
                  <Sparkles className="h-3.5 w-3.5" />
                  Campus Arena
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-wider text-bone">
                  {FEST.collegeName}
                </h2>
                <p className="mt-3 text-sm text-ash">
                  {FEST.address ?? 'Jaipur, Rajasthan, India'}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/location"
                  className="inline-flex items-center gap-2 border border-volt/60 bg-volt/15 px-5 py-2.5 font-display text-xs uppercase tracking-[.22em] text-bone transition hover:bg-volt"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Location &amp; Map
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/15 px-5 py-2.5 font-display text-xs uppercase tracking-[.22em] text-ivory transition hover:border-ember hover:text-ember"
                >
                  Contact Team
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured Arenas Showcase */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-4 sm:px-8">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-xs uppercase tracking-[.42em] text-ember">
                Featured Arenas
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-wider text-bone sm:text-3xl">
                Signature Competitions
              </h2>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[.28em] text-neon transition hover:text-bone"
            >
              View all {EVENTS.length} events
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((ev, i) => {
            const isFire = i % 2 === 0
            return (
              <Reveal key={ev.id} delay={i * 0.06}>
                <Link
                  href="/events"
                  className={`phoenix-card group flex h-full flex-col justify-between overflow-hidden border transition duration-300 hover:-translate-y-1.5 ${
                    isFire
                      ? 'border-ember/30 hover:border-ember hover:shadow-[0_12px_36px_rgb(255_77_26/0.25)]'
                      : 'border-volt/30 hover:border-volt hover:shadow-[0_12px_36px_rgb(23_107_255/0.25)]'
                  }`}
                >
                  <div>
                    <div className="relative h-32 overflow-hidden border-b border-white/10 bg-ink">
                      <EventVector
                        id={ev.id}
                        category={ev.category}
                        className="transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-block border px-2.5 py-0.5 font-display text-[10px] uppercase tracking-widest ${
                            isFire ? 'border-ember/60 text-amber-flame' : 'border-neon/60 text-neon'
                          }`}
                        >
                          {ev.category}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ash transition group-hover:text-bone" />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-semibold uppercase tracking-wider text-bone">
                        {ev.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ash">
                        {ev.short === 'placeholder' ? 'Description: placeholder' : ev.short}
                      </p>
                    </div>
                  </div>
                  <div className="mx-5 mb-5 mt-5 border-t border-white/10 pt-4 font-display text-[11px] uppercase tracking-widest text-ivory/70">
                    <p>{whenText(ev)} · {ev.venue}</p>
                    <p className="mt-1 text-neon/90">Fee: {ev.entryFee} · Prize: {ev.prize}</p>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
