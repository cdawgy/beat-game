import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DataTexture, DynamicDrawUsage, LinearFilter, Points, PointsMaterial } from 'three'
import type { Frame } from '../frame'
import { groundHeight } from '../terrain/ground'
import { createRandom } from './random'
import type { Motes } from './themes'

const halfSpread = 30
const lowest = 0.3
const dotSize = 32

const createSoftDot = () => {
  const pixels = new Uint8Array(dotSize * dotSize * 4)
  for (let index = 0; index < dotSize * dotSize; index++) {
    const across = ((index % dotSize) + 0.5) / dotSize - 0.5
    const down = (Math.floor(index / dotSize) + 0.5) / dotSize - 0.5
    const strength = Math.max(0, 1 - Math.hypot(across, down) * 2)
    pixels.set([255, 255, 255, Math.round(strength * strength * 255)], index * 4)
  }
  const texture = new DataTexture(pixels, dotSize, dotSize)
  texture.magFilter = LinearFilter
  texture.minFilter = LinearFilter
  texture.needsUpdate = true
  return texture
}

const wrap = (value: number, low: number, span: number) => low + ((((value - low) % span) + span) % span)

export const createMotes = ({ hex, size, rise, drift, ceiling, count }: Motes) => {
  const random = createRandom(311)
  const homes = Array.from({ length: count }, () => ({
    x: (random() * 2 - 1) * halfSpread,
    z: (random() * 2 - 1) * halfSpread,
    height: lowest + random() * ceiling,
    phase: random() * Math.PI * 2,
    pace: 0.5 + random() * 0.9,
  }))
  const places = new BufferAttribute(new Float32Array(count * 3), 3).setUsage(DynamicDrawUsage)
  const geometry = new BufferGeometry().setAttribute('position', places)
  const material = new PointsMaterial({ size, map: createSoftDot(), transparent: true, blending: AdditiveBlending, depthWrite: false })
  const points = new Points(geometry, material)
  points.frustumCulled = false
  const base = new Color(hex)

  return {
    points,
    update({ player, elapsed, seconds, beatPulse, intensity }: Frame) {
      material.color.copy(base).multiplyScalar(0.85 + beatPulse * (0.4 + intensity * 0.5))
      homes.forEach((home, index) => {
        home.height = wrap(home.height + seconds * home.pace * rise, lowest, ceiling)
        home.x = wrap(home.x + Math.sin(elapsed * home.pace + home.phase) * seconds * drift, player.position.x - halfSpread, halfSpread * 2)
        home.z = wrap(home.z + Math.cos(elapsed * home.pace * 0.8 + home.phase) * seconds * drift, player.position.z - halfSpread, halfSpread * 2)
        places.setXYZ(index, home.x, groundHeight(home.x, home.z) + home.height, home.z)
      })
      places.needsUpdate = true
    },
  }
}
