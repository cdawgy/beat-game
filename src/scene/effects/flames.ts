import type { BattleEvents, Flame } from '../../world/state'
import type { Frame } from '../frame'
import type { EffectPart } from './effectPart'
import type { FlashLight } from './flashLight'
import { glowing } from './materials'
import { createParticlePool } from './particlePool'

const capacity = 700
const mostPiecesPerJet = 34
const piecesPerVolley = 90
const halfAngle = 0.5
const travelSeconds = 0.15
const sprayDelaySeconds = 0.05
const yellow = glowing('#ffc94a', 0.75)
const orange = glowing('#ff7a1a', 0.5)
const ember = glowing('#a83c00', 0.25)

export const createFlames = (flashLight: FlashLight): EffectPart => {
  const pool = createParticlePool(capacity)

  const breathe = ({ from, heading, length }: Flame, pieces: number) => {
    const facing = Math.atan2(heading.x, heading.z)
    for (let piece = 0; piece < pieces; piece++) {
      const angle = facing + (Math.random() * 2 - 1) * halfAngle
      const speed = (length * (0.2 + Math.random() * 0.4)) / travelSeconds
      const isHot = piece % 3 === 0
      const headStart = 1.8 + Math.random() * length * 0.7
      pool.emit({
        x: from.x + Math.sin(angle) * headStart, y: 1.2, z: from.z + Math.cos(angle) * headStart,
        velocityX: Math.sin(angle) * speed,
        velocityY: (Math.random() - 0.3) * 3,
        velocityZ: Math.cos(angle) * speed,
        life: travelSeconds + Math.random() * 0.1,
        delay: Math.random() * sprayDelaySeconds,
        size: (isHot ? 0.6 : 1) * (0.6 + Math.random() * 0.6),
        drag: 3,
        from: isHot ? yellow : orange,
        to: isHot ? orange : ember,
      })
    }
    flashLight.flash(from.x + heading.x * length * 0.4, from.z + heading.z * length * 0.4, orange)
  }

  return {
    objects: [pool.mesh],
    react(events: BattleEvents) {
      const pieces = Math.min(mostPiecesPerJet, Math.ceil(piecesPerVolley / events.flames.length))
      events.flames.forEach((flame) => breathe(flame, pieces))
    },
    update: ({ seconds }: Frame) => pool.update(seconds),
    clear: pool.clear,
  }
}
