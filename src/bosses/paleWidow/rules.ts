import { headingBetween } from '../../world/maths'
import { circle, line, nearby } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const guns = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
const gunSpacing = 2.6
const gapWidth = 1

export const paleWidow: Boss = {
  description: 'A ghost ship that fires whole rows of shot. Every row has a gap, and the gap moves.',
  health: 2400, touchDamage: 18, strikeDamage: 24, radius: 2.6, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 13, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const gap = ((note * 3) % 7) - 3
      return guns.filter((gun) => Math.abs(gun - gap) > gapWidth).map((gun) => line('beam', { x: boss.position.x - heading.z * gun * gunSpacing, z: boss.position.z + heading.x * gun * gunSpacing }, heading, 36, 1.5))
    },
    (_, player) => [circle('slam', player, 3.6), circle('slam', nearby(player, 10), 3.6), circle('slam', nearby(player, 10), 3.6)],
  ],
}
