'use client'

import dynamic from 'next/dynamic'
import { Page, Reveal, Title } from '@/components/ui'

const PosterPhoenixCanvas = dynamic(() => import('@/three/PosterPhoenix'), {
  ssr: false,
  loading: () => (
    <div className="flex aspect-video items-center justify-center border border-volt/25 bg-obsidian/60">
      <p className="font-display text-sm uppercase tracking-widest text-ash">Loading 3D model…</p>
    </div>
  ),
})

export default function PosterPhoenixView() {
  return (
    <Page>
      <Title kicker="Phoenix'27 Poster Asset">Poster-Derived 3D Phoenix</Title>

      <Reveal>
        <div className="mb-12 max-w-3xl space-y-4 text-ivory/80">
          <p className="text-lg leading-relaxed">
            This interactive 3D model was reconstructed directly from the Phoenix&apos;27 festival poster illustration.
            It preserves the exact geometric artwork — crimson, electric blue and obsidian tones, dark enamel-style
            backing, and thin side walls for depth.
          </p>
          <p className="leading-relaxed text-ash">
            <strong className="text-bone">Technical note:</strong> This is a layered extruded 2.5D model with 24 mesh
            objects across 8 artwork regions. It looks best front-on or at modest camera angles — the scroll animation
            below keeps rotation deliberately subtle to maintain the illusion.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <PosterPhoenixCanvas />
      </Reveal>

      <Reveal delay={0.2} className="mt-16">
        <div className="phoenix-card border border-volt/35 p-6 sm:p-8">
          <h2 className="mb-4 font-display text-lg uppercase tracking-widest text-neon">
            Integration Details
          </h2>
          <ul className="space-y-2.5 text-sm text-ivory/75">
            <li>
              • <strong className="text-bone">Model:</strong>{' '}
              <code className="text-amber-flame">phoenix27_bird_3d.glb</code> (embedded texture, no external files)
            </li>
            <li>
              • <strong className="text-bone">Renderer:</strong> React Three Fiber + @react-three/drei
            </li>
            <li>
              • <strong className="text-bone">Animation:</strong> Scroll-driven yaw, pitch, roll, and vertical
              oscillation
            </li>
            <li>
              • <strong className="text-bone">Performance:</strong> Lazy-loaded, adaptive DPR (1–1.75), reduced-motion
              support
            </li>
            <li>
              • <strong className="text-bone">Limitation:</strong> Not a fully sculpted 360° bird — avoid unrestricted
              full spins
            </li>
          </ul>
        </div>
      </Reveal>
    </Page>
  )
}
