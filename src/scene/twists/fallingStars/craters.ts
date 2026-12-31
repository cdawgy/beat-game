import { Color, DodecahedronGeometry, Group, MeshLambertMaterial, NormalBlending } from 'three'
import { craterBars, fallingStarsOf, starRadius } from '../../../world/fallingStars/state'
import { createDiscs } from '../../effects/discs'
import { glowing } from '../../effects/materials'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'

const mostCraters = 12
const rocksPerRim = 11
const sinkingBars = 0.5
const scorched = new Color('#1c1008')
const molten = glowing('#ff9a10', 1.1)
const rockHeat = new Color('#6a3c18')

export const createCraters = () => {
  const scorches = createDiscs(mostCraters, NormalBlending)
  const glows = createDiscs(mostCraters)
  const rim = createInstances(new DodecahedronGeometry(1), new MeshLambertMaterial({ flatShading: true }), mostCraters * rocksPerRim)
  const tint = new Color()

  return {
    group: new Group().add(scorches.mesh, glows.mesh, rim.mesh),
    update({ battle, beatPulse }: Frame) {
      scorches.begin()
      glows.begin()
      rim.begin()
      for (const { x, z, barsLeft } of fallingStarsOf(battle)?.craters ?? []) {
        const heat = Math.max(0, barsLeft / craterBars)
        const standing = Math.min(1, Math.max(0, barsLeft / sinkingBars))
        scorches.add({ x, z, y: 0.14, radius: starRadius, colour: scorched, edgeAlpha: 0.5 * standing, fillAlpha: 0.55 * standing, edgeWidth: 0.3 })
        glows.add({ x, z, y: 0.2, radius: starRadius * 0.92, colour: molten, edgeAlpha: (0.35 + beatPulse * 0.2) * heat, fillAlpha: 0.22 * heat, edgeWidth: 0.16 })
        for (let rock = 0; rock < rocksPerRim; rock++) {
          const angle = (rock / rocksPerRim) * Math.PI * 2 + x
          const size = (0.3 + 0.18 * ((rock * 7) % 3)) * standing
          rim.add({ x: x + Math.sin(angle) * starRadius, y: size * 0.25, z: z + Math.cos(angle) * starRadius, yaw: angle * 3, pitch: angle, scaleX: size, scaleY: size * 0.7, scaleZ: size, colour: tint.copy(scorched).lerp(rockHeat, heat) })
        }
      }
      scorches.commit()
      glows.commit()
      rim.commit()
    },
  }
}
