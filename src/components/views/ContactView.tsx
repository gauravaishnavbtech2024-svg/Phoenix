'use client'

import { FormEvent, useState } from 'react'
import { COMMITTEE, FEST } from '@/config/fest'
import { clean, ContactValues, isHttps, validateContact } from '@/lib/validate'
import { Page, Reveal, Title } from '@/components/ui'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured'
const EMPTY: ContactValues = { name: '', email: '', subject: '', message: '' }
const FIELDS: [keyof ContactValues, string, string][] = [
  ['name', 'Name', 'text'],
  ['email', 'Email', 'email'],
  ['subject', 'Subject', 'text'],
  ['message', 'Message', 'textarea'],
]

export default function ContactView() {
  const [v, setV] = useState(EMPTY)
  const [err, setErr] = useState<Partial<Record<keyof ContactValues, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [trap, setTrap] = useState('')

  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    const e = validateContact(v)
    setErr(e)
    if (Object.keys(e).length) return
    if (trap) {
      setStatus('sent')
      return
    }
    if (!isHttps(FEST.formEndpoint)) {
      setStatus('unconfigured')
      return
    }
    setStatus('sending')
    try {
      const r = await fetch(FEST.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: clean(v.name),
          email: v.email.trim(),
          subject: clean(v.subject),
          message: v.message.replace(/[<>]/g, '').trim(),
        }),
      })
      if (!r.ok) throw new Error(String(r.status))
      setStatus('sent')
      setV(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  const inp = (k: keyof ContactValues) =>
    `w-full border bg-ink/70 px-4 py-3 text-bone placeholder:text-ash/50 outline-none transition focus:border-neon ${
      err[k] ? 'border-fire' : 'border-white/15'
    }`

  return (
    <Page>
      <Title kicker="Get in touch">Contact Us</Title>

      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-sm uppercase tracking-[.4em] text-ember">
            Organizing committee
          </h2>
          <ul className="mt-4 space-y-3">
            {COMMITTEE.map((c, i) => (
              <li key={i} className="phoenix-card border border-white/10 p-4">
                <p className="text-[10px] uppercase tracking-widest text-neon">{c.role}</p>
                <p className="mt-1 font-medium text-bone">{c.name}</p>
                {c.phone && (
                  <p className="mt-1 text-sm text-ash">
                    Contact No.:{' '}
                    <a
                      href={`tel:${c.phone}`}
                      className="text-ivory underline-offset-4 transition hover:text-neon hover:underline"
                    >
                      {c.phone}
                    </a>
                  </p>
                )}
              </li>
            ))}
          </ul>

          <dl className="mt-7 space-y-2.5 border border-white/10 bg-obsidian/60 p-5 text-sm">
            <div>
              <dt className="inline text-ash">Email: </dt>
              <dd className="inline text-bone">{FEST.email ?? 'To be announced'}</dd>
            </div>
            <div>
              <dt className="inline text-ash">Phone: </dt>
              <dd className="inline text-bone">{FEST.phone ?? 'To be announced'}</dd>
            </div>
            {(['instagram', 'linkedin', 'youtube'] as const).map((k) => (
              <div key={k}>
                <dt className="inline capitalize text-ash">{k}: </dt>
                <dd className="inline">
                  {isHttps(FEST.social[k]) ? (
                    <a
                      className="text-neon underline transition hover:text-ember"
                      href={FEST.social[k]!}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open
                    </a>
                  ) : (
                    <span className="text-ash">To be announced</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="phoenix-card space-y-5 border border-white/15 p-6 sm:p-8">
            {FIELDS.map(([k, label, type]) => (
              <div key={k}>
                <label htmlFor={k} className="mb-1.5 block text-xs uppercase tracking-widest text-ash">
                  {label}
                </label>
                {type === 'textarea' ? (
                  <textarea
                    id={k}
                    rows={5}
                    value={v[k]}
                    onChange={(e) => setV({ ...v, [k]: e.target.value })}
                    aria-invalid={!!err[k]}
                    aria-describedby={`${k}-e`}
                    className={inp(k)}
                  />
                ) : (
                  <input
                    id={k}
                    type={type}
                    value={v[k]}
                    onChange={(e) => setV({ ...v, [k]: e.target.value })}
                    aria-invalid={!!err[k]}
                    aria-describedby={`${k}-e`}
                    className={inp(k)}
                    autoComplete={k === 'name' ? 'name' : k === 'email' ? 'email' : 'off'}
                  />
                )}
                <p id={`${k}-e`} className="mt-1 min-h-4 text-xs text-fire">
                  {err[k]}
                </p>
              </div>
            ))}

            <input
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
              name="website"
            />

            <button
              disabled={status === 'sending'}
              className="w-full border border-fire bg-gradient-to-r from-fire/25 to-ember/20 px-8 py-3 font-display text-sm uppercase tracking-widest text-bone transition hover:from-fire hover:to-ember hover:shadow-[0_0_24px_rgb(255_77_26/0.45)] disabled:opacity-50 sm:w-auto"
            >
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>

            <div aria-live="polite" className="text-sm">
              {status === 'sent' && (
                <p className="border border-neon/50 bg-volt/15 px-4 py-3 text-neon">
                  Thank you! Your message has been sent. We&apos;ll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="border border-fire/50 bg-fire/15 px-4 py-3 text-fire">
                  Something went wrong sending your message. Please try again later.
                </p>
              )}
              {status === 'unconfigured' && (
                <p className="border border-amber-flame/45 bg-amber-flame/10 px-4 py-3 text-amber-200">
                  Your message is valid, but sending isn&apos;t set up yet (no form endpoint configured). Nothing was sent.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Page>
  )
}
