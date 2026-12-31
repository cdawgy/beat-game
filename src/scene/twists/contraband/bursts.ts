import { Color } from 'three'
import type { Point } from '../../../world/maths'
import { currentSettings } from '../../../profile/profile'
import { createParticlePool } from '../../effects/particlePool'
import type { Frame } from '../../frame'

const shotSeconds = 0.5
const shotSparks = 26

export const createBursts = () => {
  const sparks = createParticlePool(160)
  const colour = new Color()

  const burst = ({ x, z }: Point, count: number, y: number, tint: Color) => {
    colour.copy(tint)
    for (let spark = 0; spark < (currentSettings().reducedMotion ? count / 3 : count); spark++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 3 + Math.random() * 6
      sparks.emit({ x, y, z, velocityX: Math.sin(angle) * speed, velocityY: 3 + Math.random() * 6, velocityZ: Math.cos(angle) * speed, life: 0.5 + Math.random() * 0.5, size: 0.45, gravity: 12, from: colour })
    }
  }

  const shoot = (from: Point, to: Point, tint: Color) => {
    colour.copy(tint)
    for (let spark = 0; spark < shotSparks; spark++) {
      const share = spark / shotSparks
      const x = from.x + (to.x - from.x) * share
      const z = from.z + (to.z - from.z) * share
      sparks.emit({ x, y: 6 - share * 3.5, z, velocityX: 0, velocityY: 0, velocityZ: 0, life: shotSeconds, delay: share * 0.2, size: 0.9, from: colour })
    }
  }

  return {
    mesh: sparks.mesh,
    burst,
    shoot,
    update: ({ seconds }: Frame) => sparks.update(seconds),
  }
}
