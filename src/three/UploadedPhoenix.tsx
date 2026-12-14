'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js'
import { env, HERO_POSE, INTRO_END, introPose, lerp, sm, store } from './store'
import { glowTexture } from './glow'

const TRANSPARENT_1PX =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='

const TEXTURE_PATHS = {
  diffuseA: '/models/phoenix-bird/textures/Tex_Ride_FengHuang_01a_D_A.tga.png',
  emissiveA: '/models/phoenix-bird/textures/Tex_Ride_FengHuang_01a_E.tga.png',
  diffuseB: '/models/phoenix-bird/textures/Tex_Ride_FengHuang_01b_D_A.tga.png',
  emissiveB: '/models/phoenix-bird/textures/Tex_Ride_FengHuang_01b_E.tga.png',
}

/**
 * UploadedPhoenix - Loads the user-supplied animated FBX phoenix (`fly.fbx`)
 * with its diffuse+alpha and emissive PNG textures, plays its skeletal flight clip,
 * and glides smoothly from intro center into the hero background.
 */
export default function UploadedPhoenix() {
  const { viewport, size } = useThree()

  const root = useRef<THREE.Group>(null)
  const modelHolder = useRef<THREE.Group>(null)
  const auraOrange = useRef<THREE.Sprite>(null)
  const auraBlue = useRef<THREE.Sprite>(null)

  const mixerRef = useRef<THREE.AnimationMixer | null>(null)
  const materialsRef = useRef<THREE.MeshPhongMaterial[]>([])
  const pointer = useRef({ x: 0, y: 0 })
  const dimCur = useRef(1)
  const tmpVec = useMemo(() => new THREE.Vector3(), [])
  const glow = useMemo(() => glowTexture(), [])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    let cancelled = false
    const loadedTextures: THREE.Texture[] = []
    const createdMaterials: THREE.MeshPhongMaterial[] = []
    let loadedFbx: THREE.Group | null = null

    const texLoader = new THREE.TextureLoader()
    const loadTex = (url: string) => {
      const t = texLoader.load(url)
      t.colorSpace = THREE.SRGBColorSpace
      t.needsUpdate = true
      loadedTextures.push(t)
      return t
    }

    const diffA = loadTex(TEXTURE_PATHS.diffuseA)
    const emisA = loadTex(TEXTURE_PATHS.emissiveA)
    const diffB = loadTex(TEXTURE_PATHS.diffuseB)
    const emisB = loadTex(TEXTURE_PATHS.emissiveB)

    // Prevent FBXLoader from requesting missing .tga paths over HTTP
    const manager = new THREE.LoadingManager()
    manager.setURLModifier((url) => (url.toLowerCase().endsWith('.tga') ? TRANSPARENT_1PX : url))

    const loader = new FBXLoader(manager)
    loader.load(
      '/models/phoenix-bird/fly.fbx',
      (fbx) => {
        if (cancelled || !modelHolder.current) return

        // Normalize centimeter-scale FBX so the bird spans ~5 units and pivots near its chest
        const baseScale = 0.0056
        fbx.scale.setScalar(baseScale)
        fbx.position.set(0.25, -0.82, 0)

        fbx.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.frustumCulled = false
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
            const mapped = mats.map((m) => {
              const isB = (m?.name || '').toLowerCase().includes('01b')
              const mat = new THREE.MeshPhongMaterial({
                name: m?.name || 'PhoenixMat',
                map: isB ? diffB : diffA,
                emissiveMap: isB ? emisB : emisA,
                emissive: new THREE.Color('#ffffff'),
                emissiveIntensity: 1.35,
                specular: new THREE.Color('#ff8a4c'),
                shininess: 35,
                transparent: true,
                alphaTest: 0.3,
                side: THREE.DoubleSide,
              })
              createdMaterials.push(mat)
              return mat
            })
            obj.material = Array.isArray(obj.material) ? mapped : mapped[0]
          }
        })

        materialsRef.current = createdMaterials
        loadedFbx = fbx
        modelHolder.current.add(fbx)

        if (fbx.animations && fbx.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(fbx)
          const action = mixer.clipAction(fbx.animations[0])
          action.reset().play()
          mixerRef.current = mixer
        }
      },
      undefined,
      (err) => {
        console.error('Failed to load phoenix-bird/fly.fbx:', err)
      }
    )

    return () => {
      cancelled = true
      if (mixerRef.current) {
        mixerRef.current.stopAllAction()
        mixerRef.current = null
      }
      if (loadedFbx && modelHolder.current) {
        modelHolder.current.remove(loadedFbx)
        loadedFbx.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose()
          }
        })
      }
      createdMaterials.forEach((m) => m.dispose())
      loadedTextures.forEach((t) => t.dispose())
      materialsRef.current = []
    }
  }, [])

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

    // Advance skeletal flight animation
    if (mixerRef.current) {
      const animSpeed = env.reduced ? 0.3 : 0.95 + store.scrollV * 1.15
      mixerRef.current.update(d * animSpeed)
    }

    if (root.current) {
      const heroX = wide ? viewport.width * 0.21 : 0
      const cursorDriftX = pointer.current.x * 0.22 * R * settled
      const cursorDriftY = pointer.current.y * 0.16 * R * settled
      const targetX = heroX * settled + cursorDriftX + Math.sin(store.scrollP * Math.PI * 2) * 0.4 * settled
      const targetY = p.y + cursorDriftY + Math.sin(store.scrollP * Math.PI * 2) * 0.25 * settled

      if (store.introActive && it < 0.08) {
        root.current.position.set(0, targetY, 0)
      } else {
        root.current.position.x = THREE.MathUtils.damp(root.current.position.x, targetX, 4.5, d)
        root.current.position.y = THREE.MathUtils.damp(root.current.position.y, targetY, 4.5, d)
      }

      const responsiveScale = Math.min(1.05, viewport.width / 8.8) * (wide ? 1.0 : 0.8)
      const targetScale = responsiveScale * p.scale
      const nextScale =
        store.introActive && it < 0.08
          ? targetScale
          : THREE.MathUtils.damp(root.current.scale.x, targetScale, 4.5, d)
      root.current.scale.setScalar(nextScale)

      // Three-quarter flight angle so head, wings, and sweeping tail read clearly
      root.current.rotation.y = THREE.MathUtils.damp(
        root.current.rotation.y,
        -0.55 + pointer.current.x * 0.16 * R + Math.sin(store.scrollP * Math.PI * 2) * 0.28 * settled,
        4,
        d
      )
      root.current.rotation.x = THREE.MathUtils.damp(
        root.current.rotation.x,
        0.1 + pointer.current.y * 0.08 * R,
        4,
        d
      )
      root.current.rotation.z = THREE.MathUtils.damp(
        root.current.rotation.z,
        0.04 + pointer.current.y * 0.04 * R,
        4,
        d
      )
    }

    // Smooth opacity across intro -> hero background -> inner pages
    const heroBgAlpha = wide ? 0.96 : 0.55
    const targetDim =
      store.page === '/'
        ? heroBgAlpha * (1 - 0.4 * sm(0.05, 0.24, store.scrollP))
        : 0.34 * (wide ? 1 : 0.7)
    dimCur.current += (targetDim - dimCur.current) * (1 - Math.exp(-4 * d))
    const finalOpacity = p.vis * (it < INTRO_END ? lerp(1, targetDim, settled) : dimCur.current)

    for (const mat of materialsRef.current) {
      mat.opacity = finalOpacity
    }

    if (auraOrange.current) {
      ;(auraOrange.current.material as THREE.SpriteMaterial).opacity =
        (0.28 + 0.15 * store.scrollV) * finalOpacity
    }
    if (auraBlue.current) {
      ;(auraBlue.current.material as THREE.SpriteMaterial).opacity =
        (0.24 + 0.12 * store.scrollV) * finalOpacity
    }

    state.camera.position.y = p.camY
    state.camera.lookAt(0, p.camY, 0)

    store.flame = (p.flame + store.scrollV * 0.5) * R
    if (modelHolder.current) {
      modelHolder.current.getWorldPosition(tmpVec)
      store.emit.x = tmpVec.x - 0.5
      store.emit.y = tmpVec.y - 0.25
      store.emit.z = tmpVec.z
    }
  })

  return (
    <group ref={root}>
      <sprite ref={auraOrange} position={[-0.6, 0.4, -1.2]} scale={[6.2, 6.2, 1]}>
        <spriteMaterial
          map={glow ?? undefined}
          color="#FF4D1A"
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          transparent
          opacity={0.28}
        />
      </sprite>
      <sprite ref={auraBlue} position={[0.4, 0.2, -1.4]} scale={[6.6, 6.6, 1]}>
        <spriteMaterial
          map={glow ?? undefined}
          color="#176BFF"
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          transparent
          opacity={0.24}
        />
      </sprite>
      <group ref={modelHolder} />
    </group>
  )
}
