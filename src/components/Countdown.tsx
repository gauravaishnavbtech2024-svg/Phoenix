'use client'

import { useEffect, useState } from 'react'
import { FEST } from '@/config/fest'

export default function Countdown() {
  const target = FEST.startDate ? new Date(FEST.startDate).getTime() : NaN
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    if (isNaN(target)) return
    const i = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(i)
  }, [target])

  if (isNaN(target)) {
    return (
      <div className="mx-auto mt-7 inline-flex w-fit items-center gap-3 border border-white/15 bg-obsidian/75 px-4 py-2 backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-ember shadow-[0_0_10px_#E51624]" />
        <p className="font-display text-[11px] uppercase tracking-[.32em] text-ivory/85">
          Festival dates to be announced
        </p>
      </div>
    )
  }

  const ms = Math.max(0, target - (now ?? target))
  const p = (n: number) => String(n).padStart(2, '0')
  const parts = [
    ['Days', Math.floor(ms / 864e5)],
    ['Hours', Math.floor(ms / 36e5) % 24],
    ['Min', Math.floor(ms / 6e4) % 60],
    ['Sec', Math.floor(ms / 1e3) % 60],
  ] as const

  return (
    <div className="mt-7 flex flex-col items-center gap-4">
      <div className="inline-flex w-fit items-center gap-3 border border-white/15 bg-obsidian/75 px-4 py-2 backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-ember shadow-[0_0_10px_#E51624]" />
        <p className="font-display text-xs uppercase tracking-[.32em] text-ivory">
          {FEST.dateDisplay}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4" role="timer" aria-label="Countdown to the festival">
        {parts.map(([l, n], i) => (
          <div
            key={l}
            className={`min-w-[72px] border bg-obsidian/80 px-3.5 py-2.5 text-center backdrop-blur ${
              i % 2
                ? 'border-volt/50 shadow-[0_0_24px_rgb(30_79_168/0.25)]'
                : 'border-ember/50 shadow-[0_0_24px_rgb(229_22_36/0.25)]'
            }`}
          >
            <div className="font-display text-2xl font-bold text-bone sm:text-3xl">{p(n)}</div>
            <div className="mt-0.5 text-[10px] uppercase tracking-[.26em] text-ash">{l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
