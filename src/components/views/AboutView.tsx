'use client'

import { FEST } from '@/config/fest'
import { Counter, Page, Reveal, Title } from '@/components/ui'

const BLOCKS = [
  [
    'What is Phoenix?',
    "Phoenix is our university's annual two-day TechFest -- a celebration of technology, creativity and healthy competition. (Placeholder text: replace with the official description.)",
  ],
  [
    'Why we do it',
    'To give students a stage: a place to build, compete, learn from peers and industry, and turn ideas into something real. (Placeholder.)',
  ],
  [
    'The vision',
    'Like the phoenix, we believe talent rises again and again -- stronger each time. Innovation, creativity, technology and competition, all under one flame. (Placeholder.)',
  ],
  [
    'Your moment',
    'Whether you code, build robots, play, design or pitch, Phoenix is where you showcase your talent and meet people who push you further. (Placeholder.)',
  ],
]

export default function AboutView() {
  return (
    <Page>
      <Title kicker="About Us">The Rebirth of Innovation</Title>

      <div className="grid gap-6 md:grid-cols-2">
        {BLOCKS.map(([h, p], i) => {
          const isBlue = i % 2 === 1
          return (
            <Reveal key={h} delay={i * 0.08}>
              <article
                className={`phoenix-card h-full border p-7 transition duration-300 ${
                  isBlue
                    ? 'border-volt/30 hover:border-volt/80 hover:shadow-[0_0_32px_rgb(23_107_255/0.22)]'
                    : 'border-ember/30 hover:border-ember/80 hover:shadow-[0_0_32px_rgb(255_77_26/0.22)]'
                }`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span
                    className={`h-2 w-2 rotate-45 ${
                      isBlue
                        ? 'bg-neon shadow-[0_0_10px_#00BFFF]'
                        : 'bg-ember shadow-[0_0_10px_#FF4D1A]'
                    }`}
                  />
                  <h2 className="font-display text-xl uppercase tracking-widest text-bone">{h}</h2>
                </div>
                <p className="leading-relaxed text-ivory/75">{p}</p>
              </article>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
        {FEST.stats.map((s, i) => (
          <div
            key={s.label}
            className={`phoenix-card border-t-2 p-6 ${
              i % 2
                ? 'border-volt shadow-[0_0_24px_rgb(23_107_255/0.12)]'
                : 'border-ember shadow-[0_0_24px_rgb(255_77_26/0.12)]'
            }`}
          >
            <div className="font-display text-4xl font-bold sm:text-5xl">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-1.5 text-xs uppercase tracking-[.3em] text-ash">{s.label}</div>
          </div>
        ))}
      </Reveal>
    </Page>
  )
}
