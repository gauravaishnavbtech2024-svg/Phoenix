'use client'

import * as THREE from 'three'

let tex: THREE.CanvasTexture | null = null

export function glowTexture() {
  if (typeof document === 'undefined') return null
  if (!tex) {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')!
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    r.addColorStop(0, 'rgba(255,255,255,1)')
    r.addColorStop(0.35, 'rgba(255,255,255,.35)')
    r.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = r
    g.fillRect(0, 0, 128, 128)
    tex = new THREE.CanvasTexture(c)
  }
  return tex
}
