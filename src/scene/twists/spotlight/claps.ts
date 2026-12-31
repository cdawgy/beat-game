import { Color } from 'three'
import type { Point } from '../../../world/maths'
import { currentSettings } from '../../../profile/profile'
import { createParticlePool } from '../../effects/particlePool'
import { groundHeight } from '../../terrain/ground'
import type { Frame } from '../../frame'

const window = { nearest: 5, spread: 4, height: 4 }
const warm = new Color('#ffdf8a')

export const createClaps = () => {
  const sparks = createParticlePool(180)

  const burst = ({ x, z }: Point, count: number, y: number, speed: number) => {
    const ground = groundHeight(x, z)
    for (let spark = 0; spark < (currentSettings().reducedMotion ? Math.ceil(count / 3) : count); spark++) {
      const angle = Math.random() * Math.PI * 2
      const out = speed * (0.4 + Math.random() * 0.6)
      sparks.emit({ x, y: ground + y, z, velocityX: Math.sin(angle) * out, velocityY: 2 + Math.random() * 3, velocityZ: Math.cos(angle) * out, life: 0.4 + Math.random() * 0.4, size: 0.34, gravity: 9, from: warm })
    }
  }

  return {
    mesh: sparks.mesh,
    burst,
    clap(at: Point, count: number) {
      const angle = Math.random() * Math.PI * 2
      const away = window.nearest + Math.random() * window.spread
      burst({ x: at.x + Math.sin(angle) * away, z: at.z + Math.cos(angle) * away }, Math.min(14, 3 + count), window.height, 2)
    },
    update: ({ seconds }: Frame) => sparks.update(seconds),
  }
}
