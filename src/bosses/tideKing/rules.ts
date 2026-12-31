import { headingBetween } from '../../world/maths'
import { circle, line, nearby, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const tideKing: Boss = {
  description: 'The sea, crowned and come to collect. Slams that follow you, bursts of spray and one great beam, with shrimp at his heels.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 3, hop: 0.5, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (_, player) => [circle('slam', player, 4.2), circle('slam', nearby(player, 9), 3.6), circle('slam', nearby(player, 12), 3.6), circle('slam', nearby(player, 14), 3.6)],
    (boss, _, note) => starburst(boss.position, 12, note * 0.26),
    (boss, player) => [line('beam', boss.position, headingBetween(boss.position, player), 30, 7)],
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const bearing = Math.atan2(heading.x, heading.z)
      const side = note % 2 ? 1 : -1
      return [...[0.5, 1.15].map((spread) => line('beam', boss.position, turned(bearing + spread * side), 28, 2.4)), line('beam', boss.position, turned(bearing - 0.55 * side), 28, 2.4), circle('slam', player, 3.8)]
    },
  ],
  guards: { kind: 'swarmling', count: 3 },
}
