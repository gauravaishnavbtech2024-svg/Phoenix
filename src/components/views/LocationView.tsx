'use client'

import { FEST } from '@/config/fest'
import { isHttps } from '@/lib/validate'
import { Page, Reveal, Title } from '@/components/ui'

export default function LocationView() {
  const q = FEST.address ? encodeURIComponent(FEST.address) : null
  const embed = isHttps(FEST.mapEmbedUrl)
    ? FEST.mapEmbedUrl
    : q
      ? `https://www.google.com/maps?q=${q}&output=embed`
      : null
  const dir = isHttps(FEST.directionsUrl)
    ? FEST.directionsUrl
    : q
      ? `https://www.google.com/maps/dir/?api=1&destination=${q}`
      : null

  return (
    <Page>
      <Title kicker="Location">Find your way to the Inferno</Title>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <div className="phoenix-card border border-white/10 p-7">
            <p className="font-display text-[11px] uppercase tracking-[.35em] text-ember">Venue</p>
            <h2 className="mt-2 font-display text-2xl uppercase tracking-wider text-bone">
              {FEST.collegeName}
            </h2>
            <p className="mt-3 text-ivory/75">{FEST.address ?? 'Jaipur, Rajasthan, India'}</p>

            {dir ? (
              <a
                href={dir}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block w-full border border-volt bg-volt/20 px-8 py-3 text-center font-display text-sm uppercase tracking-widest text-bone transition hover:bg-volt hover:shadow-[0_0_26px_rgb(23_107_255/0.5)] sm:w-auto"
              >
                Get directions
              </a>
            ) : (
              <>
                <span
                  aria-disabled="true"
                  className="mt-8 inline-block cursor-not-allowed border border-white/15 px-8 py-3 font-display text-sm uppercase tracking-widest text-ash/40"
                >
                  Get directions
                </span>
                <p className="mt-2 text-xs text-ash/60">
                  Directions will be enabled once the college address is configured.
                </p>
              </>
            )}

            {isHttps(FEST.mapsPlaceUrl) && (
              <p className="mt-5 text-sm">
                <a
                  className="text-neon underline transition hover:text-ember"
                  href={FEST.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                </a>
              </p>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="aspect-[4/3] overflow-hidden border border-volt/35 bg-obsidian shadow-[0_0_45px_rgb(23_107_255/0.2)]">
            {embed ? (
              <iframe
                title="College location map"
                src={embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 brightness-90 contrast-110 grayscale-[.25] invert-[.9] hue-rotate-180"
              />
            ) : (
              <div className="grid h-full place-items-center p-6 text-center text-sm text-ash">
                Map placeholder — set <code className="mx-1 text-neon">address</code> in{' '}
                <code className="mx-1 text-neon">src/config/fest.ts</code> to show the map.
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </Page>
  )
}
