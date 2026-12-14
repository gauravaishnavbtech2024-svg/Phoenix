'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { env, HERO_POSE, INTRO_END, introPose, lerp, sm, store } from './store'
import { glowTexture } from './glow'

/* -------------------------------------------------------------------------- */
/*  Custom Procedural Geometry Builders                                       */
/* -------------------------------------------------------------------------- */

/** Builds a smooth sculpted tube along a 3D curve with variable radius profile. */
function buildTaperedTube(
  curve: THREE.Curve<THREE.Vector3>,
  tubularSegs: number,
  radialSegs: number,
  radiusFn: (u: number, angle: number) => number
) {
  const frames = curve.computeFrenetFrames(tubularSegs, false)
  const positions: number[] = []
  const normals: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  const p = new THREE.Vector3()
  const normal = new THREE.Vector3()
  const vertex = new THREE.Vector3()

  for (let i = 0; i <= tubularSegs; i++) {
    const u = i / tubularSegs
    curve.getPointAt(u, p)
    const N = frames.normals[i]
    const B = frames.binormals[i]

    for (let j = 0; j <= radialSegs; j++) {
      const v = j / radialSegs
      const theta = v * Math.PI * 2
      const sin = Math.sin(theta)
      const cos = -Math.cos(theta)

      normal.x = cos * N.x + sin * B.x
      normal.y = cos * N.y + sin * B.y
      normal.z = cos * N.z + sin * B.z
      normal.normalize()

      const r = Math.max(0.002, radiusFn(u, theta))
      vertex.x = p.x + r * normal.x
      vertex.y = p.y + r * normal.y
      vertex.z = p.z + r * normal.z

      positions.push(vertex.x, vertex.y, vertex.z)
      normals.push(normal.x, normal.y, normal.z)
      uvs.push(u, v)
    }
  }

  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = (radialSegs + 1) * i + j
      const b = (radialSegs + 1) * (i + 1) + j
      const c = (radialSegs + 1) * (i + 1) + (j + 1)
      const d = (radialSegs + 1) * i + (j + 1)
      indices.push(a, b, d, b, c, d)
    }
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  return geo
}

/**
 * Builds a cambered, tapered, multi-segment feather blade along +X.
 * uv.x = 0 (root) -> 1 (tip), uv.y = 0 -> 1 across feather width.
 */
function buildFeatherBlade(length: number, width: number, arch = 0.18, tipDrop = 0.08) {
  const segX = 18
  const segY = 6
  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  for (let ix = 0; ix <= segX; ix++) {
    const u = ix / segX
    // Tapered organic profile: widens quickly near 0.22, tapers gracefully to sharp tip
    const envelope = Math.sin(Math.pow(u, 0.72) * Math.PI) * (1 - 0.18 * u)
    const x = u * length
    const camberZ = Math.sin(u * Math.PI) * arch - u * u * tipDrop
    const curveY = Math.sin(u * Math.PI * 0.85) * width * 0.14

    for (let iy = 0; iy <= segY; iy++) {
      const v = iy / segY
      const halfSpan = (v - 0.5) * width * envelope
      const y = halfSpan + curveY
      // Slight V-cup cross section like a real feather vane
      const z = camberZ - Math.abs(v - 0.5) * 0.06 * width
      positions.push(x, y, z)
      uvs.push(u, v)
    }
  }

  for (let ix = 0; ix < segX; ix++) {
    for (let iy = 0; iy < segY; iy++) {
      const a = (segY + 1) * ix + iy
      const b = (segY + 1) * (ix + 1) + iy
      const c = (segY + 1) * (ix + 1) + (iy + 1)
      const d = (segY + 1) * ix + (iy + 1)
      indices.push(a, b, d, b, c, d)
    }
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

/** Builds a long flowing tail plume ribbon along -Y with natural S-sweep. */
function buildTailRibbon(length: number, width: number, curlX: number, curlZ: number) {
  const segX = 24
  const segY = 4
  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  for (let ix = 0; ix <= segX; ix++) {
    const u = ix / segX
    const taper = Math.sin(Math.pow(u, 0.6) * Math.PI) * (1 - 0.25 * u)
    const x = Math.sin(u * Math.PI * 1.15) * curlX + u * curlX * 0.4
    const y = -u * length
    const z = Math.sin(u * Math.PI) * curlZ

    for (let iy = 0; iy <= segY; iy++) {
      const v = iy / segY
      const span = (v - 0.5) * width * taper
      positions.push(x + span, y, z + Math.abs(v - 0.5) * 0.03)
      uvs.push(u, v)
    }
  }

  for (let ix = 0; ix < segX; ix++) {
    for (let iy = 0; iy < segY; iy++) {
      const a = (segY + 1) * ix + iy
      const b = (segY + 1) * (ix + 1) + iy
      const c = (segY + 1) * (ix + 1) + (iy + 1)
      const d = (segY + 1) * ix + (iy + 1)
      indices.push(a, b, d, b, c, d)
    }
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

/* -------------------------------------------------------------------------- */
/*  GLSL Shaders (Fiery Red-Orange Core + Royal/Electric Blue Outer Plumes)   */
/* -------------------------------------------------------------------------- */

const FEATHER_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform float uSeed;
  uniform float uWaveAmp;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float u = uv.x;
    float flutter = sin(u * 5.2 - uTime * (2.8 + uEnergy * 2.4) + uSeed) * (u * u);
    float secondary = cos(u * 9.0 - uTime * 4.5 + uSeed * 1.7) * (u * u) * 0.35;

    pos.z += (flutter + secondary) * uWaveAmp * (0.65 + uEnergy * 0.9);
    pos.y += sin(u * 4.0 - uTime * 2.2 + uSeed) * u * u * uWaveAmp * 0.32;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const FEATHER_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform float uOpacity;
  uniform float uSeed;
  uniform float uHotCore;
  uniform float uMode; // 0 = wing, 1 = tail, 2 = crest
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    float u = vUv.x;
    float v = abs(vUv.y - 0.5) * 2.0; // 0 at rachis/center, 1 at edge

    // Silky painted feather barbs & flame wisps
    float barb = sin((vUv.y - 0.5) * 58.0 + u * 8.0 + noise(vec2(u * 6.0, uSeed)) * 3.0);
    float streak = 0.5 + 0.5 * barb;
    float flameFlow = noise(vec2(u * 5.0 - uTime * 1.35, vUv.y * 7.0 + uSeed));

    // Palette matching the uploaded Phoenix artwork:
    // Incandescent gold-white -> fiery dark orange -> crimson red -> royal/electric blue
    vec3 goldCore = vec3(1.00, 0.86, 0.52);
    vec3 phoenixOrange = vec3(1.00, 0.34, 0.08);
    vec3 crimsonRed = vec3(0.92, 0.11, 0.16);
    vec3 electricBlue = vec3(0.11, 0.44, 1.00);
    vec3 deepRoyal = vec3(0.05, 0.14, 0.42);

    vec3 col;
    if (uMode < 0.5) {
      // WING: blazing orange-gold inner fire transitioning through crimson into electric blue outer tips
      float heat = clamp(1.0 - u * 0.92 + uHotCore * 0.35 + (flameFlow - 0.5) * 0.25, 0.0, 1.0);
      vec3 tipBlue = mix(electricBlue, deepRoyal, smoothstep(0.55, 1.0, u));
      vec3 midFire = mix(crimsonRed, phoenixOrange, smoothstep(0.25, 0.72, heat));
      col = mix(tipBlue, midFire, smoothstep(0.18, 0.62, heat));
      col = mix(col, goldCore, smoothstep(0.68, 0.98, heat) * (0.45 + 0.45 * uHotCore + 0.25 * uEnergy));
      col += electricBlue * smoothstep(0.6, 0.98, u) * 0.25;
    } else if (uMode < 1.5) {
      // TAIL: glowing red-orange near body, crimson mid, electric/royal blue wisps at trailing tips
      vec3 root = mix(phoenixOrange, crimsonRed, smoothstep(0.05, 0.45, u));
      vec3 tip = mix(crimsonRed, electricBlue, smoothstep(0.45, 0.95, u));
      col = mix(root, tip, smoothstep(0.25, 0.85, u));
      col = mix(col, goldCore, smoothstep(0.2, 0.0, u) * 0.45);
      col += electricBlue * v * 0.25 * smoothstep(0.3, 0.9, u);
    } else {
      // CREST: deep royal blue base sweeping into crimson & blazing orange tips
      vec3 baseBlue = mix(deepRoyal, electricBlue, 0.6);
      vec3 flameTip = mix(crimsonRed, phoenixOrange, smoothstep(0.45, 0.95, u));
      col = mix(baseBlue, flameTip, smoothstep(0.18, 0.72, u));
      col = mix(col, goldCore, smoothstep(0.75, 1.0, u) * 0.4);
    }

    // Add luminous barb highlights
    col *= 0.78 + 0.42 * streak + 0.22 * flameFlow;
    col += phoenixOrange * 0.14 * (1.0 - v) * (1.0 - u * 0.6);

    // Soft feathered edges & tapered root/tip alpha
    float edgeFade = 1.0 - smoothstep(0.42, 0.98, v + (1.0 - streak) * 0.14);
    float tipFade = 1.0 - smoothstep(0.72, 1.0, u);
    float rootFade = smoothstep(0.0, 0.08, u);
    float alpha = edgeFade * tipFade * rootFade * uOpacity * (0.76 + 0.24 * flameFlow);

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`

const BODY_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`

const BODY_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    float u = vUv.x; // 0 = tail base, 0.45 = chest, 0.72 = neck, 1.0 = crown
    float v = vUv.y;

    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - clamp(abs(dot(normalize(vNormalView), viewDir)), 0.0, 1.0), 2.2);

    // Chest/front faces +Z/+X in local coords; upper neck/back is cooler blue
    float frontBias = 0.5 + 0.5 * sin(v * 6.283185);
    float plumage = 0.5 + 0.5 * sin(u * 46.0 + sin(v * 18.0) * 1.4);

    vec3 deepBlue = vec3(0.05, 0.12, 0.38);
    vec3 electricBlue = vec3(0.11, 0.44, 1.00);
    vec3 crimson = vec3(0.88, 0.10, 0.16);
    vec3 darkOrange = vec3(1.00, 0.36, 0.08);
    vec3 gold = vec3(1.00, 0.80, 0.42);

    // Lower torso & chest glow fiery crimson/orange; neck & upper back are rich royal/electric blue; crown warms back to red-orange
    float neckBand = smoothstep(0.50, 0.68, u) * (1.0 - smoothstep(0.82, 0.97, u));
    float chestFire = smoothstep(0.15, 0.45, u) * (1.0 - smoothstep(0.45, 0.68, u));
    float crownFire = smoothstep(0.84, 1.0, u);

    vec3 base = mix(crimson, deepBlue, neckBand * 0.88);
    base = mix(base, darkOrange, chestFire * (0.45 + 0.4 * frontBias));
    base = mix(base, mix(crimson, darkOrange, 0.65), crownFire * 0.85);
    base = mix(base, gold, chestFire * frontBias * (0.25 + 0.35 * uEnergy));

    // Rim lighting: cool electric blue on neck/back, fiery orange on chest/wings
    vec3 rimCol = mix(darkOrange, electricBlue, neckBand);
    vec3 col = base * (0.72 + 0.34 * plumage) + rimCol * fresnel * 0.95;

    gl_FragColor = vec4(col, uOpacity);
  }
`

function makeFeatherMat(seed: number, hotCore: number, waveAmp: number, mode: number) {
  return new THREE.ShaderMaterial({
    vertexShader: FEATHER_VERT,
    fragmentShader: FEATHER_FRAG,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uEnergy: { value: 0.2 },
      uOpacity: { value: 1 },
      uSeed: { value: seed },
      uWaveAmp: { value: waveAmp },
      uHotCore: { value: hotCore },
      uMode: { value: mode },
    },
  })
}

/* -------------------------------------------------------------------------- */
/*  Wing Configuration (Sweeping multi-layer primary, covert, & flame plumes) */
/* -------------------------------------------------------------------------- */

const PRIMARY_FEATHERS = Array.from({ length: 12 }, (_, i) => {
  const t = i / 11
  return {
    x: 0.08 + t * 0.95,
    y: 0.02 - t * 0.14,
    z: -t * 0.06,
    len: lerp(1.45, 2.75, Math.sin(t * Math.PI * 0.8 + 0.25)),
    width: lerp(0.56, 0.34, t),
    rotZ: lerp(0.95, -0.45, t),
    hotCore: 1.0 - t * 0.72,
    seed: i * 1.37 + 0.5,
  }
})

const COVERT_FEATHERS = Array.from({ length: 9 }, (_, i) => {
  const t = i / 8
  return {
    x: 0.05 + t * 0.78,
    y: 0.04 - t * 0.1,
    z: 0.04 - t * 0.03,
    len: lerp(0.95, 1.75, Math.sin(t * Math.PI * 0.82 + 0.2)),
    width: lerp(0.46, 0.28, t),
    rotZ: lerp(0.85, -0.3, t),
    hotCore: 1.0 - t * 0.45,
    seed: i * 2.11 + 4.2,
  }
})

const TAIL_PLUMES = Array.from({ length: 11 }, (_, i) => {
  const t = i / 10
  const centerDist = Math.abs(t - 0.5) * 2
  return {
    len: lerp(3.4, 2.15, centerDist),
    width: lerp(0.42, 0.26, centerDist),
    curlX: (t - 0.5) * 1.45 - 0.35,
    curlZ: (t - 0.5) * 0.35,
    rotZ: (t - 0.5) * 0.52 - 0.28,
    seed: i * 1.73 + 9.1,
  }
})

const CREST_PLUMES = Array.from({ length: 6 }, (_, i) => {
  const t = i / 5
  return {
    len: lerp(0.92, 0.52, t),
    width: lerp(0.2, 0.12, t),
    rotZ: lerp(1.92, 2.55, t),
    posY: lerp(0.14, 0.04, t),
    posX: lerp(0.0, -0.09, t),
    seed: i * 1.9 + 14.0,
  }
})

export default function DynamicPhoenix() {
  const { viewport, size } = useThree()

  const root = useRef<THREE.Group>(null)
  const bodyGroup = useRef<THREE.Group>(null)
  const nearWing = useRef<THREE.Group>(null)
  const nearElbow = useRef<THREE.Group>(null)
  const farWing = useRef<THREE.Group>(null)
  const farElbow = useRef<THREE.Group>(null)
  const headGroup = useRef<THREE.Group>(null)
  const tailGroup = useRef<THREE.Group>(null)
  const emitAnchor = useRef<THREE.Group>(null)
  const auraOrange = useRef<THREE.Sprite>(null)
  const auraBlue = useRef<THREE.Sprite>(null)

  const pointer = useRef({ x: 0, y: 0 })
  const phase = useRef(0)
  const dimCur = useRef(1)
  const tmpVec = useMemo(() => new THREE.Vector3(), [])

  // Track cursor smoothly across the viewport without blocking clicks
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // Build sculpted geometries & shader materials once
  const assets = useMemo(() => {
    // S-curved body -> chest -> arched neck -> crown (facing +X)
    const spineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.32, -1.05, 0),
      new THREE.Vector3(-0.18, -0.55, 0),
      new THREE.Vector3(0.06, -0.05, 0),
      new THREE.Vector3(0.16, 0.42, 0),
      new THREE.Vector3(0.04, 0.85, 0),
      new THREE.Vector3(0.12, 1.18, 0),
      new THREE.Vector3(0.24, 1.32, 0),
    ])

    const bodyGeo = buildTaperedTube(spineCurve, 44, 22, (u, theta) => {
      const breast = Math.exp(-Math.pow((u - 0.38) / 0.22, 2)) * 0.26
      const neckSlim = Math.exp(-Math.pow((u - 0.72) / 0.16, 2)) * 0.06
      const headBulge = Math.exp(-Math.pow((u - 0.94) / 0.09, 2)) * 0.11
      const baseTaper = Math.sin(Math.pow(u, 0.55) * Math.PI) * 0.14
      const sideFlatten = 1.0 - 0.22 * Math.abs(Math.sin(theta))
      return (0.08 + baseTaper + breast - neckSlim + headBulge) * sideFlatten
    })

    // Hooked beak curve (relative to head pivot [0.2, 1.28, 0])
    const beakCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.06, 0.01, 0),
      new THREE.Vector3(0.22, -0.01, 0),
      new THREE.Vector3(0.31, -0.07, 0),
      new THREE.Vector3(0.33, -0.14, 0),
    ])
    const beakGeo = buildTaperedTube(beakCurve, 14, 10, (u) => lerp(0.075, 0.004, Math.pow(u, 0.75)))

    // Two tucked legs + curved talons
    const legCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.14, -0.62, 0),
      new THREE.Vector3(-0.08, -0.82, 0),
      new THREE.Vector3(0.02, -0.94, 0),
    ])
    const legGeo = buildTaperedTube(legCurve, 10, 8, (u) => lerp(0.045, 0.018, u))

    const bodyMat = new THREE.ShaderMaterial({
      vertexShader: BODY_VERT,
      fragmentShader: BODY_FRAG,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uEnergy: { value: 0.2 },
        uOpacity: { value: 1 },
      },
    })

    const nearPrimaries = PRIMARY_FEATHERS.map((f) => ({
      ...f,
      geo: buildFeatherBlade(f.len, f.width, 0.2, 0.09),
      mat: makeFeatherMat(f.seed, f.hotCore, 0.14, 0),
    }))
    const nearCoverts = COVERT_FEATHERS.map((f) => ({
      ...f,
      geo: buildFeatherBlade(f.len, f.width, 0.14, 0.05),
      mat: makeFeatherMat(f.seed, f.hotCore, 0.1, 0),
    }))
    const farPrimaries = PRIMARY_FEATHERS.map((f) => ({
      ...f,
      geo: buildFeatherBlade(f.len * 1.04, f.width, 0.22, 0.08),
      mat: makeFeatherMat(f.seed + 2.3, f.hotCore * 0.9, 0.16, 0),
    }))
    const farCoverts = COVERT_FEATHERS.map((f) => ({
      ...f,
      geo: buildFeatherBlade(f.len, f.width, 0.15, 0.05),
      mat: makeFeatherMat(f.seed + 3.1, f.hotCore * 0.85, 0.11, 0),
    }))
    const tailRibbons = TAIL_PLUMES.map((f) => ({
      ...f,
      geo: buildTailRibbon(f.len, f.width, f.curlX, f.curlZ),
      mat: makeFeatherMat(f.seed, 0.85, 0.22, 1),
    }))
    const crestBlades = CREST_PLUMES.map((f) => ({
      ...f,
      geo: buildFeatherBlade(f.len, f.width, 0.08, 0.02),
      mat: makeFeatherMat(f.seed, 0.7, 0.08, 2),
    }))

    const allFeatherMats = [
      ...nearPrimaries.map((x) => x.mat),
      ...nearCoverts.map((x) => x.mat),
      ...farPrimaries.map((x) => x.mat),
      ...farCoverts.map((x) => x.mat),
      ...tailRibbons.map((x) => x.mat),
      ...crestBlades.map((x) => x.mat),
    ]

    return {
      bodyGeo,
      beakGeo,
      legGeo,
      bodyMat,
      nearPrimaries,
      nearCoverts,
      farPrimaries,
      farCoverts,
      tailRibbons,
      crestBlades,
      allFeatherMats,
      glow: glowTexture(),
    }
  }, [])

  // Dispose geometries and materials on unmount
  useEffect(() => {
    return () => {
      assets.bodyGeo.dispose()
      assets.beakGeo.dispose()
      assets.legGeo.dispose()
      assets.bodyMat.dispose()
      assets.nearPrimaries.forEach((x) => x.geo.dispose())
      assets.nearCoverts.forEach((x) => x.geo.dispose())
      assets.farPrimaries.forEach((x) => x.geo.dispose())
      assets.farCoverts.forEach((x) => x.geo.dispose())
      assets.tailRibbons.forEach((x) => x.geo.dispose())
      assets.crestBlades.forEach((x) => x.geo.dispose())
      assets.allFeatherMats.forEach((m) => m.dispose())
    }
  }, [assets])

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05)
    const t = state.clock.elapsedTime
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
    const energy = Math.min(1, store.scrollV * 1.1 + (1 - settled) * 0.5)

    // Advance wingbeat phase (faster during intro rise & scroll)
    phase.current += d * p.freq * (1 + store.scrollV * 2.1) * (env.reduced ? 0.3 : 1)
    const ph = phase.current

    // Articulated sweeping wingbeats (swept high behind body like the reference artwork)
    const flapPrimary = Math.sin(ph) * 0.26 * R * (1 + store.scrollV * 0.4)
    const flapFollow = Math.sin(ph - 0.75) * 0.22 * R * (1 + store.scrollV * 0.45)

    if (nearWing.current) {
      nearWing.current.rotation.z = 1.92 + flapPrimary * 0.65
      nearWing.current.rotation.y = -0.32 + flapPrimary * 0.55
    }
    if (nearElbow.current) {
      nearElbow.current.rotation.z = -0.22 + flapFollow * 0.7
      nearElbow.current.rotation.y = -0.18 + flapFollow * 0.45
    }

    if (farWing.current) {
      farWing.current.rotation.z = 1.62 - flapPrimary * 0.55
      farWing.current.rotation.y = 0.26 - flapPrimary * 0.48
    }
    if (farElbow.current) {
      farElbow.current.rotation.z = -0.18 - flapFollow * 0.6
      farElbow.current.rotation.y = 0.14 - flapFollow * 0.4
    }

    // Subtle alive head & tail response to flight + cursor parallax
    if (headGroup.current) {
      headGroup.current.rotation.z = Math.sin(t * 1.1) * 0.04 * R + pointer.current.y * 0.07 * R
      headGroup.current.rotation.y = pointer.current.x * 0.14 * R
    }
    if (tailGroup.current) {
      tailGroup.current.rotation.z = -0.14 + Math.sin(ph - 1.2) * 0.06 * R - store.scrollV * 0.12
    }

    // Root placement: continuous single-instance glide from intro center to hero right flank
    if (root.current) {
      const heroX = wide ? viewport.width * 0.23 : 0
      const cursorDriftX = pointer.current.x * 0.18 * R * settled
      const cursorDriftY = pointer.current.y * 0.14 * R * settled
      const targetX = heroX * settled + cursorDriftX + Math.sin(store.scrollP * Math.PI * 2) * 0.35 * settled
      const hoverY = Math.sin(ph - 0.4) * 0.14 * R
      const targetY = p.y + hoverY + cursorDriftY + Math.sin(store.scrollP * Math.PI * 2) * 0.25 * settled

      if (store.introActive && it < 0.08) {
        root.current.position.set(0, targetY, 0)
      } else {
        root.current.position.x = THREE.MathUtils.damp(root.current.position.x, targetX, 4.5, d)
        root.current.position.y = THREE.MathUtils.damp(root.current.position.y, targetY, 4.5, d)
      }

      const responsiveScale = Math.min(1.06, viewport.width / 8.5) * (wide ? 1.05 : 0.85)
      const targetScale = responsiveScale * p.scale
      const nextScale =
        store.introActive && it < 0.08
          ? targetScale
          : THREE.MathUtils.damp(root.current.scale.x, targetScale, 4.5, d)
      root.current.scale.setScalar(nextScale)

      // Three-quarter profile facing right, tilting gently with pointer & scroll
      root.current.rotation.y = THREE.MathUtils.damp(
        root.current.rotation.y,
        -0.22 + pointer.current.x * 0.14 * R + Math.sin(store.scrollP * Math.PI * 2) * 0.22 * settled,
        4,
        d
      )
      root.current.rotation.z = THREE.MathUtils.damp(
        root.current.rotation.z,
        0.06 + pointer.current.y * 0.05 * R,
        4,
        d
      )
    }

    // Smooth opacity transition (remains visible in background, softer on non-home pages or mobile)
    const heroBgAlpha = wide ? 0.96 : 0.5
    const targetDim =
      store.page === '/'
        ? heroBgAlpha * (1 - 0.42 * sm(0.05, 0.24, store.scrollP))
        : 0.32 * (wide ? 1 : 0.7)
    dimCur.current += (targetDim - dimCur.current) * (1 - Math.exp(-4 * d))
    const finalOpacity = p.vis * (it < INTRO_END ? lerp(1, targetDim, settled) : dimCur.current)

    // Update shader uniforms
    assets.bodyMat.uniforms.uTime.value = t
    assets.bodyMat.uniforms.uEnergy.value = energy
    assets.bodyMat.uniforms.uOpacity.value = finalOpacity

    for (const mat of assets.allFeatherMats) {
      mat.uniforms.uTime.value = t
      mat.uniforms.uEnergy.value = energy
      mat.uniforms.uOpacity.value = finalOpacity
    }

    if (auraOrange.current) {
      ;(auraOrange.current.material as THREE.SpriteMaterial).opacity =
        (0.32 + 0.18 * energy) * finalOpacity
    }
    if (auraBlue.current) {
      ;(auraBlue.current.material as THREE.SpriteMaterial).opacity =
        (0.28 + 0.14 * energy) * finalOpacity
    }

    state.camera.position.y = p.camY
    state.camera.lookAt(0, p.camY, 0)

    store.flame = (p.flame + energy * 0.45) * R
    if (emitAnchor.current) {
      emitAnchor.current.getWorldPosition(tmpVec)
      store.emit.x = tmpVec.x
      store.emit.y = tmpVec.y
      store.emit.z = tmpVec.z
    }
  })

  return (
    <group ref={root}>
      {/* Volumetric dual-tone Phoenix aura behind wings & body */}
      <sprite ref={auraOrange} position={[-0.75, 0.95, -0.8]} scale={[5.6, 5.6, 1]}>
        <spriteMaterial
          map={assets.glow ?? undefined}
          color="#FF5A1F"
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          transparent
          opacity={0.35}
        />
      </sprite>
      <sprite ref={auraBlue} position={[0.15, 0.35, -0.95]} scale={[6.2, 6.8, 1]}>
        <spriteMaterial
          map={assets.glow ?? undefined}
          color="#176BFF"
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          transparent
          opacity={0.28}
        />
      </sprite>

      <group ref={bodyGroup}>
        {/* Sculpted body & S-curved neck */}
        <mesh geometry={assets.bodyGeo} material={assets.bodyMat} />

        {/* Hooked beak & head details (pivoted at head center) */}
        <group ref={headGroup} position={[0.2, 1.28, 0]}>
          <mesh geometry={assets.beakGeo}>
            <meshStandardMaterial color="#8B1218" emissive="#FF4D1A" emissiveIntensity={0.28} roughness={0.35} />
          </mesh>
          {/* Fierce glowing eye */}
          <mesh position={[0.05, 0.04, 0.095]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshBasicMaterial color="#FFE28A" toneMapped={false} />
          </mesh>
          <mesh position={[0.05, 0.04, -0.095]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshBasicMaterial color="#FFE28A" toneMapped={false} />
          </mesh>

          {/* Swept-back flaming crest */}
          <group position={[-0.12, 0.06, 0]}>
            {assets.crestBlades.map((c, i) => (
              <mesh
                key={`crest-${i}`}
                geometry={c.geo}
                material={c.mat}
                position={[c.posX, c.posY, (i % 2 ? 1 : -1) * 0.015]}
                rotation={[0, 0, c.rotZ]}
              />
            ))}
          </group>
        </group>

        {/* Tucked talons */}
        <mesh geometry={assets.legGeo} position={[0, 0, 0.06]}>
          <meshStandardMaterial color="#1A0B14" emissive="#FF3B1D" emissiveIntensity={0.22} roughness={0.45} />
        </mesh>
        <mesh geometry={assets.legGeo} position={[-0.06, 0.04, -0.06]}>
          <meshStandardMaterial color="#1A0B14" emissive="#FF3B1D" emissiveIntensity={0.22} roughness={0.45} />
        </mesh>

        {/* Far sweeping wing (creates layered upper silhouette) */}
        <group ref={farWing} position={[-0.08, 0.48, -0.18]} rotation={[0, 0.25, 1.62]}>
          {assets.farCoverts.slice(0, 4).map((f, i) => (
            <mesh
              key={`fc1-${i}`}
              geometry={f.geo}
              material={f.mat}
              position={[f.x, f.y, f.z]}
              rotation={[0, 0, f.rotZ]}
            />
          ))}
          <group ref={farElbow} position={[0.68, 0, 0]}>
            {assets.farPrimaries.map((f, i) => (
              <mesh
                key={`fp-${i}`}
                geometry={f.geo}
                material={f.mat}
                position={[f.x * 0.65, f.y, f.z]}
                rotation={[0, 0, f.rotZ]}
              />
            ))}
          </group>
        </group>

        {/* Near sweeping wing (hero fiery orange-gold core + electric blue tips) */}
        <group ref={nearWing} position={[0.04, 0.42, 0.14]} rotation={[0, -0.32, 1.92]}>
          {assets.nearCoverts.map((f, i) => (
            <mesh
              key={`nc-${i}`}
              geometry={f.geo}
              material={f.mat}
              position={[f.x, f.y, f.z]}
              rotation={[0, 0, f.rotZ]}
            />
          ))}
          <group ref={nearElbow} position={[0.62, 0, 0]}>
            {assets.nearPrimaries.map((f, i) => (
              <mesh
                key={`np-${i}`}
                geometry={f.geo}
                material={f.mat}
                position={[f.x * 0.68, f.y, f.z]}
                rotation={[0, 0, f.rotZ]}
              />
            ))}
          </group>
        </group>

        {/* Flowing multi-strand tail plumes */}
        <group ref={tailGroup} position={[-0.3, -0.95, 0]}>
          {assets.tailRibbons.map((t, i) => (
            <mesh
              key={`tail-${i}`}
              geometry={t.geo}
              material={t.mat}
              position={[0, 0, (i - 5) * 0.025]}
              rotation={[0, 0, t.rotZ]}
            />
          ))}
          <group ref={emitAnchor} position={[-0.25, -0.9, 0]} />
        </group>
      </group>
    </group>
  )
}
