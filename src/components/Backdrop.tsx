'use client'

import type { CSSProperties } from 'react'

const EMBER_COLORS = ['#E51624', '#FF2438', '#8F0A14', '#1E4FA8', '#4D8EFF']

const EMBERS = Array.from({ length: 24 }, (_, i) => ({
  x: `${(i * 47 + 7) % 100}%`,
  s: `${2 + (i % 3)}px`,
  d: `${8 + (i % 7) * 2}s`,
  delay: `${-(i * 1.4)}s`,
  drift: `${(i % 2 ? 1 : -1) * (18 + (i % 5) * 14)}px`,
  c: EMBER_COLORS[i % EMBER_COLORS.length],
}))

export default function Backdrop({ embers = true }: { embers?: boolean }) {
  return (
    <div className="backdrop-phoenix" aria-hidden="true">
      {embers &&
        EMBERS.map((e, i) => (
          <span
            key={i}
            className="ember"
            style={
              {
                '--x': e.x,
                '--s': e.s,
                '--d': e.d,
                '--delay': e.delay,
                '--drift': e.drift,
                '--c': e.c,
              } as CSSProperties
            }
          />
        ))}
    </div>
  )
}
