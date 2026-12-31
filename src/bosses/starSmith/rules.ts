import { circle, nearby, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const starSmith: Boss = {
  description: 'An anvil for a chest. Every blow of his hammer throws a starburst.',
  health: 7000, touchDamage: 17, strikeDamage: 25, radius: 2, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => (note === 0 ? [circle('slam', boss.position, 4.5), ...starburst(boss.position, 9, player.x * 0.1)] : [circle('slam', player, 3.6)]),
    (_, player, note) => {
      const struck = nearby(player, 3)
      return [circle('slam', struck, 3.4), ...starburst(struck, 6, note * 0.5)]
    },
    (_, player, note) => [circle('slam', player, 3), ...[0, 1, 2].map((each) => {
      const heading = turned((each / 3) * Math.PI * 2 + note * 0.7)
      return circle('slam', { x: player.x + heading.x * 8, z: player.z + heading.z * 8 }, 3)
    })],
  ],
}
