'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CATEGORIES, EVENTS, FestEvent, whenText } from '@/config/events'
import { FEST } from '@/config/fest'
import { isHttps } from '@/lib/validate'
import { Notice, Page, Reveal, Title } from '@/components/ui'

const isFireCategory = (c: string) => ['Technical', 'Cultural'].includes(c)

const Badge = ({ c }: { c: string }) => (
  <span
    className={`inline-block border px-2.5 py-0.5 font-display text-[10px] uppercase tracking-widest ${
      c === 'placeholder'
        ? 'border-amber-flame/50 bg-amber-flame/10 text-amber-200'
        : isFireCategory(c)
          ? 'border-ember/60 bg-fire/10 text-amber-flame'
          : 'border-neon/60 bg-volt/10 text-neon'
    }`}
  >
    {c}
  </span>
)

function Modal({ ev, onClose }: { ev: FestEvent; onClose: () => void }) {
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    btn.current?.focus()
    document.body.style.overflow = 'hidden'
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => {
      window.removeEventListener('keydown', k)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const Row = ({ k, v }: { k: string; v: string }) => (
    <div className="border border-white/10 bg-ink/50 p-3">
      <dt className="text-[10px] uppercase tracking-widest text-ash">{k}</dt>
      <dd className="mt-1 text-bone">{v}</dd>
    </div>
  )

  return (
    <motion.div
      className="fixed inset-0 z-[70] grid place-items-center bg-ink/85 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={ev.name}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 30, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 20, opacity: 0 }}
        className="max-h-[90svh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-obsidian p-6 shadow-[0_0_70px_rgb(255_77_26/0.25),0_0_90px_rgb(23_107_255/0.2)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge c={ev.category} />
            <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-wider text-bone sm:text-3xl">
              {ev.name}
            </h2>
          </div>
          <button
            ref={btn}
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 shrink-0 place-items-center border border-white/20 text-bone transition hover:border-ember hover:text-ember"
          >
            ✕
          </button>
        </div>

        <p className="mt-4 whitespace-pre-line leading-relaxed text-ivory/80">
          {ev.description === 'placeholder' ? 'Description: placeholder' : ev.description}
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <Row k="When" v={ev.when} />
          <Row k="Venue" v={ev.venue} />
          <Row k="Entry Fee" v={ev.entryFee} />
          <Row k="Prize" v={ev.prize} />
          <Row k="Category" v={ev.category} />
          <Row k="Student Coordinator" v={ev.coordinator} />
        </dl>

        <h3 className="mt-6 font-display text-sm uppercase tracking-widest text-neon">
          Rules &amp; regulations
        </h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ivory/75">
          {ev.rules.map((r, idx) => (
            <li key={idx}>{r}</li>
          ))}
        </ul>

        {isHttps(ev.registerUrl) ? (
          <a
            href={ev.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block border border-fire bg-gradient-to-r from-fire/25 to-ember/25 px-7 py-3 font-display text-sm uppercase tracking-widest text-bone transition hover:from-fire hover:to-ember"
          >
            Register Now
          </a>
        ) : (
          <p className="mt-8 border border-white/15 bg-ink/50 px-4 py-3 text-sm text-ash">
            Registration Link: <span className="text-amber-200">placeholder</span>
          </p>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function EventsView() {
  const [cat, setCat] = useState<string>('All')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<FestEvent | null>(null)

  const list = useMemo(
    () =>
      EVENTS.filter(
        (e) =>
          (cat === 'All' || e.category === cat) &&
          (e.name + e.short + e.category).toLowerCase().includes(q.trim().toLowerCase())
      ),
    [cat, q]
  )

  return (
    <Page>
      <Title kicker="Compete · Create · Conquer">Events</Title>
      {FEST.placeholderContent && (
        <Notice>
          Event descriptions, rules, prizes, venues and timings are being finalised and will be updated soon.
        </Notice>
      )}

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
          role="group"
          aria-label="Filter by category"
        >
          {['All', ...CATEGORIES].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`shrink-0 border px-3.5 py-2 font-display text-xs uppercase tracking-widest transition ${
                cat === c
                  ? 'border-volt bg-volt/20 text-bone shadow-[0_0_16px_rgb(23_107_255/0.45)]'
                  : 'border-white/15 bg-obsidian/60 text-ash hover:border-ember/60 hover:text-bone'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value.slice(0, 60))}
          placeholder="Search events…"
          aria-label="Search events"
          className="w-full border border-white/15 bg-obsidian/80 px-4 py-2.5 text-sm text-bone placeholder:text-ash/60 outline-none transition focus:border-neon md:w-64"
        />
      </div>

      {list.length === 0 && (
        <p className="py-16 text-center text-ash">No events match your filters.</p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((e, i) => {
          const fire = isFireCategory(e.category)
          return (
            <Reveal key={e.id} delay={(i % 3) * 0.06}>
              <button
                onClick={() => setOpen(e)}
                className={`phoenix-card group block h-full w-full overflow-hidden border text-left transition duration-300 hover:-translate-y-1.5 ${
                  fire
                    ? 'border-white/10 hover:border-ember/70 hover:shadow-[0_12px_40px_rgb(255_77_26/0.25)]'
                    : 'border-white/10 hover:border-volt/70 hover:shadow-[0_12px_40px_rgb(23_107_255/0.25)]'
                }`}
              >
                <div
                  className={`relative grid h-36 place-items-center overflow-hidden bg-gradient-to-br ${
                    fire
                      ? 'from-crimson/55 via-ember/20 to-obsidian'
                      : 'from-royal/75 via-volt/20 to-obsidian'
                  }`}
                >
                  <span
                    className={`font-display text-7xl font-bold transition duration-500 group-hover:scale-125 ${
                      fire
                        ? 'text-ember/20 group-hover:text-ember/35'
                        : 'text-neon/20 group-hover:text-neon/35'
                    }`}
                  >
                    {e.name.slice(0, 2).toUpperCase()}
                  </span>
                  {e.featured && (
                    <span className="absolute right-3 top-3 border border-amber-flame/50 bg-ink/80 px-2 py-0.5 font-display text-[10px] uppercase tracking-widest text-amber-flame">
                      ★ Featured
                    </span>
                  )}
                  <span
                    className={`absolute bottom-0 h-px w-full bg-gradient-to-r from-transparent ${
                      fire ? 'via-ember' : 'via-neon'
                    } to-transparent`}
                  />
                </div>

                <div className="p-5">
                  <Badge c={e.category} />
                  <h2 className="mt-3 font-display text-xl uppercase tracking-wider text-bone">
                    {e.name}
                  </h2>
                  <p className="mt-2 text-sm text-ivory/70">
                    {e.short === 'placeholder' ? 'Description: placeholder' : e.short}
                  </p>
                  <p className="mt-4 font-display text-xs uppercase tracking-widest text-ash">
                    {whenText(e)} · {e.venue}
                  </p>
                  <p className="mt-1.5 font-display text-[11px] uppercase tracking-widest text-neon/90">
                    Fee: {e.entryFee} · Prize: {e.prize}
                  </p>
                </div>
              </button>
            </Reveal>
          )
        })}
      </div>

      <AnimatePresence>{open && <Modal ev={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Page>
  )
}
