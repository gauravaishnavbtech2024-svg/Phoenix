'use client'

import { useState } from 'react'
import { EVENTS } from '@/config/events'
import { FEST } from '@/config/fest'
import { Notice, Page, Title } from '@/components/ui'

const days = [...new Set(EVENTS.map((e) => e.day))].sort()

export default function ScheduleView() {
  const [day, setDay] = useState(days[0])
  const items = EVENTS.filter((e) => e.day === day).sort((a, b) => a.start.localeCompare(b.start))

  return (
    <Page>
      <Title kicker="Timeline">Schedule</Title>
      {FEST.placeholderContent && (
        <Notice>
          Draft schedule — the Day 1 / Day 2 split is tentative, and timings, venues and dates will be announced.
        </Notice>
      )}

      <div className="mb-10 flex gap-3" role="tablist" aria-label="Festival days">
        {days.map((d) => (
          <button
            key={d}
            role="tab"
            aria-selected={day === d}
            onClick={() => setDay(d)}
            className={`border px-6 py-2.5 font-display text-sm uppercase tracking-widest transition ${
              day === d
                ? 'border-ember bg-gradient-to-r from-fire/25 to-ember/20 text-bone shadow-[0_0_20px_rgb(255_77_26/0.4)]'
                : 'border-white/15 bg-obsidian/60 text-ash hover:border-volt/70 hover:text-bone'
            }`}
          >
            Day {d}
          </button>
        ))}
      </div>

      <ol className="relative ml-2 border-l border-white/15 pl-6 sm:ml-4 sm:pl-10">
        {items.map((e, i) => (
          <li key={e.id} className="relative pb-8 last:pb-0">
            <span
              className={`absolute -left-[31px] top-2 h-3 w-3 rounded-full sm:-left-[47px] ${
                i % 2
                  ? 'bg-neon shadow-[0_0_14px_#00BFFF]'
                  : 'bg-ember shadow-[0_0_14px_#FF4D1A]'
              }`}
            />
            <div
              className={`phoenix-card border p-5 transition ${
                e.featured
                  ? 'border-ember/60 shadow-[0_0_28px_rgb(255_77_26/0.2)]'
                  : 'border-white/10 hover:border-volt/50'
              }`}
            >
              <p className="font-display text-sm tracking-widest text-neon">
                {e.start === 'TBA' ? 'Time TBA' : `${e.start} – ${e.end}`}
                {e.featured && <span className="ml-3 text-amber-flame">★ Featured</span>}
              </p>
              <h2 className="mt-1.5 font-display text-xl uppercase tracking-wider text-bone">
                {e.name}
              </h2>
              <p className="mt-1 text-sm text-ash">
                {e.category} · {e.venue}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Page>
  )
}
