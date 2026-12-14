'use client'

import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import UploadedPhoenix from './UploadedPhoenix'
import Embers from './Embers'
import ErrorBoundary from '@/components/ErrorBoundary'
import PhoenixFallback from '@/components/PhoenixFallback'
import { env } from './store'

/** Lowers pixel ratio if average frame time stays above ~34ms. */
function Guard({ start }: { start: number }) {
  const setDpr = useThree((s) => s.setDpr)
  const a = useRef({ t: 0, n: 0, dpr: start })
  useFrame((_, dt) => {
    const s = a.current
    s.t += dt
    s.n++
    if (s.t > 2) {
      if (s.t / s.n > 0.034 && s.dpr > 1) {
        s.dpr = Math.max(1, s.dpr - 0.25)
        setDpr(s.dpr)
      }
      s.t = 0
      s.n = 0
    }
  })
  return null
}

export default function PhoenixCanvas({ dimFallback = false }: { dimFallback?: boolean }) {
  const [failed, setFailed] = useState(false)
  const max =
    typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, env.low ? 1.25 : 2) : 1.5

  if (failed || !env.webgl) {
    return <PhoenixFallback dim={dimFallback} />
  }

  return (
    <ErrorBoundary onError={() => setFailed(true)}>
      <div className="pointer-events-none fixed inset-0 z-[2]" aria-hidden="true">
        <Canvas
          flat
          camera={{ position: [0, 0, 10], fov: 45 }}
          dpr={[1, max]}
          gl={{ alpha: true, antialias: !env.low }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault()
              setFailed(true)
            })
          }}
        >
          <ambientLight intensity={1.45} />
          <directionalLight position={[4, 5, 6]} intensity={2.1} color="#ffffff" />
          <directionalLight position={[-4, 1, 3]} intensity={1.25} color="#176BFF" />
          <pointLight position={[2, -1.5, 4]} intensity={1.4} color="#FF4D1A" />
          <Suspense fallback={null}>
            <UploadedPhoenix />
            <Embers count={env.low ? 240 : 700} />
          </Suspense>
          <Guard start={max} />
        </Canvas>
      </div>
    </ErrorBoundary>
  )
}
