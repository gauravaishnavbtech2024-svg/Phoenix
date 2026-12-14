'use client'

import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { store } from './store'
import { glowTexture } from './glow'

/** One GPU Points object. Embers rise in Phoenix red, dark-orange, and university electric blue. */
export default function Embers({ count }: { count: number }) {
  const d = useMemo(
    () => ({
      pos: new Float32Array(count * 3),
      col: new Float32Array(count * 3),
      base: new Float32Array(count * 3),
      vel: new Float32Array(count * 3),
      life: new Float32Array(count),
      max: new Float32Array(count),
      acc: 0,
      cur: 0,
      red: new THREE.Color('#FF2525'),
      orange: new THREE.Color('#FF5A1F'),
      blue: new THREE.Color('#176BFF'),
    }),
    [count]
  )

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(d.pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(d.col, 3))
    return g
  }, [d])

  const map = useMemo(() => glowTexture(), [])

  useFrame((_, dt) => {
    const s = Math.min(dt, 0.05)
    const r = Math.random
    d.acc += (14 + store.flame * (store.flame > 0.5 ? 260 : 65)) * s
    while (d.acc >= 1) {
      d.acc--
      const i = d.cur
      d.cur = (d.cur + 1) % count
      const k = i * 3
      d.pos[k] = store.emit.x + (r() - 0.5) * 1.4
      d.pos[k + 1] = store.emit.y + (r() - 0.5) * 0.7
      d.pos[k + 2] = store.emit.z + (r() - 0.5) * 0.6
      d.vel[k] = (r() - 0.5) * 0.65
      d.vel[k + 1] = 0.25 + r() * 0.9
      d.vel[k + 2] = (r() - 0.5) * 0.3
      d.max[i] = d.life[i] = 1.4 + r() * 1.5
      const roll = r()
      const c = roll < 0.42 ? d.red : roll < 0.72 ? d.orange : d.blue
      d.base.set([c.r, c.g, c.b], k)
    }

    for (let i = 0; i < count; i++) {
      const k = i * 3
      if (d.life[i] <= 0) {
        d.col[k] = d.col[k + 1] = d.col[k + 2] = 0
        continue
      }
      d.life[i] -= s
      const f = Math.max(0, d.life[i] / d.max[i])
      d.pos[k] += d.vel[k] * s
      d.pos[k + 1] += d.vel[k + 1] * s
      d.pos[k + 2] += d.vel[k + 2] * s
      d.col[k] = d.base[k] * f
      d.col[k + 1] = d.base[k + 1] * f
      d.col[k + 2] = d.base[k + 2] * f
    }
    geo.attributes.position.needsUpdate = true
    geo.attributes.color.needsUpdate = true
  })

  return (
    <points geometry={geo} frustumCulled={false}>
      <pointsMaterial
        size={0.14}
        map={map ?? undefined}
        vertexColors
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
