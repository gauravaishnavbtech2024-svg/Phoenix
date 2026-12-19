'use client'

import { useState } from 'react'
import { EVENTS } from '@/config/events'
import { FEST } from '@/config/fest'
import { Notice, Page, Title } from '@/components/ui'

const days = [1, 2]

export default function ScheduleView() {
  const [day, setDay] = useState(days[0])
  const items = EVENTS.filter((e) => e.days.includes(day))
  const unscheduled = EVENTS.filter((e) => e.days.length === 0)

  return (
    <Page>
      <Title kicker="Timeline">Schedule</Title>
      {FEST.placeholderContent && (
        <Notice>
          Event timings are yet to be announced. Multi-day events appear on both Day 1 and Day 2; events with
          missing dates are listed under Schedule TBA (placeholder).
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
                {e.when}
                {e.featured && <span className="ml-3 text-amber-flame">★ Featured</span>}
              </p>
              <h2 className="mt-1.5 font-display text-xl uppercase tracking-wider text-bone">
                {e.name}
              </h2>
              <p className="mt-1 text-sm text-ash">
                Category: {e.category} · Venue: {e.venue}
              </p>
              <p className="mt-1 text-xs text-ivory/70">
                Entry Fee: {e.entryFee} · Prize: {e.prize} · Coordinator: {e.coordinator}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {unscheduled.length > 0 && (
        <div className="mt-14 border-t border-white/10 pt-10">
          <h2 className="mb-6 font-display text-lg uppercase tracking-[.28em] text-amber-flame">
            Date Pending (placeholder)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {unscheduled.map((e) => (
              <div key={e.id} className="phoenix-card border border-white/10 p-5">
                <p className="font-display text-xs uppercase tracking-widest text-amber-200">
                  When: {e.when}
                </p>
                <h3 className="mt-1.5 font-display text-lg uppercase tracking-wider text-bone">
                  {e.name}
                </h3>
                <p className="mt-1 text-sm text-ash">
                  Category: {e.category} · Venue: {e.venue}
                </p>
                <p className="mt-1 text-xs text-ivory/70">
                  Entry Fee: {e.entryFee} · Coordinator: {e.coordinator}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Page>
  )
}
