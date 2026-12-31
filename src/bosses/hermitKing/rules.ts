import { headingBetween } from '../../world/maths'
import { circle, line, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const sidelong = 0.45
const clawReach = 4.6

export const hermitKing: Boss = {
  description: 'A crab who wears a whole tower. Brings his claws down on the beat, then charges at you sideways.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 2.4, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1,
  phrases: [
    (_, player) => [circle('slam', player, 4)],
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const side = note % 2 ? 1 : -1
      return [circle('slam', { x: player.x - heading.z * clawReach * side, z: player.z + heading.x * clawReach * side }, 3.6), circle('slam', player, 3)]
    },
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const angle = Math.atan2(heading.x, heading.z) + (note % 2 ? sidelong : -sidelong)
      return [line('dash', boss.position, turned(angle), 20, 4.5)]
    },
  ],
}
