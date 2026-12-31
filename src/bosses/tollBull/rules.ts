import { aimed, circle, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const tollBull: Boss = {
  description: 'Charges, stamps, charges again and scatters his coins in slow spokes.',
  health: 2700, touchDamage: 18, strikeDamage: 26, radius: 2.4, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => [note % 2 ? circle('slam', boss.position, 6) : aimed('dash', boss.position, player, 32, 4)],
    (boss, _, note) => starburst(boss.position, 8, note * 0.2),
  ],
}
