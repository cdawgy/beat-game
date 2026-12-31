import { Color, Group, OctahedronGeometry } from 'three'
import { fallingStarsOf } from '../../../world/fallingStars/state'
import { currentSettings } from '../../../profile/profile'
import { burst } from '../../effects/burst'
import { createInstances } from '../../effects/instances'
import { glowing, glowMaterial } from '../../effects/materials'
import { createParticlePool } from '../../effects/particlePool'
import type { Frame } from '../../frame'

const mostFalling = 8
const piecesPerStar = 4
const height = 38
const slant = { x: 9, z: -6 }
const lagBetweenPieces = 0.05
const bright = glowing('#ffe27a', 2.2)
const dim = glowing('#d07800', 1.2)

export const createFallers = () => {
  const stars = createInstances(new OctahedronGeometry(1), glowMaterial(), mostFalling * piecesPerStar)
  const sparks = createParticlePool(220)
  const tint = new Color()

  return {
    group: new Group().add(stars.mesh, sparks.mesh),
    land({ x, z }: { x: number; z: number }) {
      const y = 0.6
      burst(sparks, { x, y, z, count: 36, speed: 17, lift: 9, life: 0.8, size: 0.55, from: bright, to: dim, spread: 1 })
    },
    update({ battle, barPosition, elapsed, seconds }: Frame) {
      const { reducedMotion } = currentSettings()
      stars.begin()
      for (const star of fallingStarsOf(battle)?.stars ?? []) {
        const progress = (barPosition - star.callBar) / (star.hitBar - star.callBar)
        for (let piece = 0; piece < piecesPerStar; piece++) {
          const fallen = Math.min(1, progress - piece * lagBetweenPieces)
          if (fallen <= 0) continue
          const left = 1 - fallen * fallen
          const drift = reducedMotion ? 0 : left
          stars.add({
            x: star.centre.x + slant.x * drift,
            y: 0.8 + height * left,
            z: star.centre.z + slant.z * drift,
            yaw: reducedMotion ? 0 : elapsed * 5 + piece,
            scaleX: 1.1 - piece * 0.24,
            scaleY: 1.6 - piece * 0.3,
            colour: tint.lerpColors(bright, dim, piece / piecesPerStar),
          })
        }
      }
      stars.commit()
      sparks.update(seconds)
    },
  }
}
