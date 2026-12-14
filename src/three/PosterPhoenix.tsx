'use client'

import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Center, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

function PosterPhoenixModel({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null)
  const { scene } = useGLTF('/models/phoenix27_bird_3d.glb')

  useFrame((_, delta) => {
    if (!group.current) return
    const p = scrollProgress.current
    const targetYaw = THREE.MathUtils.lerp(-0.22, 0.22, p)
    const targetPitch = Math.sin(p * Math.PI) * 0.08
    const targetRoll = THREE.MathUtils.lerp(-0.035, 0.035, p)

    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetYaw, 4, delta)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetPitch, 4, delta)
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, targetRoll, 4, delta)
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      Math.sin(p * Math.PI * 2) * 0.045,
      3,
      delta
    )
  })

  return (
    <group ref={group}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  )
}

export default function PosterPhoenixCanvas() {
  const progress = useRef(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateProgress = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const travel = window.innerHeight + rect.height
      const travelled = window.innerHeight - rect.top
      progress.current = THREE.MathUtils.clamp(travelled / travel, 0, 1)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div
      ref={sectionRef}
      aria-label="Poster Phoenix 3D scroll sequence"
      className="relative rounded-none border border-white/10 bg-obsidian/40"
      style={{ height: '240vh' }}
    >
      <div
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden pointer-events-none"
      >
        <div
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255,77,26,0.45) 0%, rgba(23,107,255,0.35) 55%, transparent 75%)',
          }}
        />
        <Canvas
          camera={{ position: [0, 0, 3.8], fov: 38 }}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 4, 5]} intensity={2.2} />
          <directionalLight position={[-3, 1, -2]} intensity={0.9} color="#176BFF" />
          <pointLight position={[0, -1, 2]} intensity={0.8} color="#FF4D1A" />

          <Suspense fallback={null}>
            <PosterPhoenixModel scrollProgress={progress} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  )
}

useGLTF.preload('/models/phoenix27_bird_3d.glb')
