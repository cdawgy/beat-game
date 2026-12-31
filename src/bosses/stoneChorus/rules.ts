import { headingBetween } from '../../world/maths'
import { circle, line, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const steps = [6, 11, 16]
const humSpots = 5

export const stoneChorus: Boss = {
  description: 'Three singing stones that take turns. Each one answers the last with a slam of its own, in canon.',
  health: 370, touchDamage: 15, strikeDamage: 22, radius: 1.5, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 3,
  phrases: [
    (_, player) => [circle('slam', player, 3.2)],
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const reach = steps[note % steps.length]
      return [circle('slam', { x: boss.position.x + heading.x * reach, z: boss.position.z + heading.z * reach }, 3)]
    },
    (boss, _, note) => Array.from({ length: humSpots }, (_, spot) => {
      const out = turned((spot / humSpots) * Math.PI * 2 + note * 0.6)
      return circle('slam', { x: boss.position.x + out.x * 6, z: boss.position.z + out.z * 6 }, 3)
    }),
    (boss, player) => [line('beam', boss.position, headingBetween(boss.position, player), 26, 1.6)],
  ],
}
