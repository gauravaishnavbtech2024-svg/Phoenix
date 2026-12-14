'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { env, HERO_POSE, INTRO_END, introPose, lerp, sm, store } from './store'

/**
 * IntroPhoenix - Single continuous GLB phoenix from intro center stage to hero background.
 * Never swaps models or alters colors between intro and background states.
 */
export default function IntroPhoenix() {
  const { viewport, size } = useThree()
  const root = useRef<THREE.Group>(null)
  const { scene } = useGLTF('/models/phoenix27_bird_3d.glb')

  const modelInfo = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene)
    const boxSize = new THREE.Vector3()
    box.getSize(boxSize)
    const center = new THREE.Vector3()
    box.getCenter(center)
    return { size: boxSize, center }
  }, [scene])

  const phase = useRef(0)
  const dimCur = useRef(1)
  const tmp = useMemo(() => new THREE.Vector3(), [])
  const modelRef = useRef<THREE.Group | null>(null)
  const baseScaleRef = useRef(1)

  useEffect(() => {
    const parent = root.current
    if (!parent) return

    const cloned = scene.clone()
    cloned.position.sub(modelInfo.center)
    const baseScale = 2.0 / Math.max(modelInfo.size.x, modelInfo.size.y, modelInfo.size.z)
    baseScaleRef.current = baseScale
    cloned.scale.setScalar(baseScale)

    // Keep original embedded poster artwork intact, only enable smooth opacity control
    cloned.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        const nextMats = mats.map((mat) => {
          const newMat = mat.clone()
          newMat.transparent = true
          return newMat
        })
        obj.material = Array.isArray(obj.material) ? nextMats : nextMats[0]
      }
    })

    parent.add(cloned)
    modelRef.current = cloned

    return () => {
      parent.remove(cloned)
      modelRef.current = null
    }
  }, [scene, modelInfo])

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05)
    const it = store.introActive
      ? store.introStart
        ? (performance.now() - store.introStart) / 1000
        : 0
      : 99
    const p = it < INTRO_END ? introPose(it) : HERO_POSE
    const settled = p.settle
    const wide = size.width > 900
    const R = env.reduced ? 0.25 : 1

    store.scrollV *= Math.pow(0.05, d)
    if (!modelRef.current) return

    phase.current += d * p.freq * (1 + store.scrollV * 2.2) * (env.reduced ? 0.3 : 1)
    const breatheAmp = (0.11 + store.scrollV * 0.16) * R
    const verticalOffset = Math.sin(phase.current) * breatheAmp * 0.65

    // Subtle restrained 2.5D rotation
    const targetYaw = Math.sin(store.scrollP * Math.PI * 2) * 0.24 * settled
    const targetPitch =
      Math.sin(phase.current * 0.7) * 0.04 * R + Math.sin(store.scrollP * Math.PI * 3) * 0.06 * settled
    const targetRoll = Math.sin(store.scrollP * Math.PI * 2) * 0.05 * settled

    modelRef.current.rotation.y = THREE.MathUtils.damp(modelRef.current.rotation.y, targetYaw, 4, d)
    modelRef.current.rotation.x = THREE.MathUtils.damp(modelRef.current.rotation.x, targetPitch, 4, d)
    modelRef.current.rotation.z = THREE.MathUtils.damp(modelRef.current.rotation.z, targetRoll, 4, d)

    // Smooth continuous glide from center (x=0) to hero right background
    const heroX = wide ? viewport.width * 0.24 : 0
    const targetX = heroX * settled + Math.sin(store.scrollP * Math.PI * 2) * 0.45 * settled
    const targetY = p.y + verticalOffset

    if (store.introActive && it < 0.1) {
      modelRef.current.position.set(0, targetY, 0)
    } else {
      modelRef.current.position.x = THREE.MathUtils.damp(modelRef.current.position.x, targetX, 4.5, d)
      modelRef.current.position.y = THREE.MathUtils.damp(modelRef.current.position.y, targetY, 4.5, d)
    }

    const responsiveScale = Math.min(1.08, viewport.width / 8.2) * (wide ? 1.0 : 0.88)
    const targetScale = baseScaleRef.current * responsiveScale * p.scale
    const newScale =
      store.introActive && it < 0.1
        ? targetScale
        : THREE.MathUtils.damp(modelRef.current.scale.x, targetScale, 4.5, d)
    modelRef.current.scale.setScalar(newScale)

    // Smoothly dim slightly only on scroll or non-home pages so the same bird stays in background
    const heroBgAlpha = wide ? 0.92 : 0.48
    const targetDim =
      store.page === '/'
        ? heroBgAlpha * (1 - 0.45 * sm(0.05, 0.22, store.scrollP))
        : 0.32 * (wide ? 1 : 0.7)
    dimCur.current += (targetDim - dimCur.current) * (1 - Math.exp(-4 * d))
    const finalOpacity = p.vis * (it < INTRO_END ? lerp(1, targetDim, settled) : dimCur.current)

    modelRef.current.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach((mat) => {
          mat.opacity = finalOpacity
        })
      }
    })

    state.camera.position.y = p.camY
    state.camera.lookAt(0, p.camY, 0)

    store.flame = p.flame * R
    modelRef.current.getWorldPosition(tmp)
    store.emit.x = tmp.x
    store.emit.y = tmp.y - 0.55
    store.emit.z = tmp.z
  })

  return <group ref={root} />
}

useGLTF.preload('/models/phoenix27_bird_3d.glb')
