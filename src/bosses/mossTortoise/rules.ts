import { aimed, bearing, circle, onward } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const mossTortoise: Boss = {
  description: 'Drops one heavy beat, puffs village smoke across your way and now and then charges.',
  health: 2700, touchDamage: 18, strikeDamage: 26, radius: 3, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 4, mostAtOnce: 1,
  phrases: [
    (boss, player, note, notes) => [note === notes - 1 ? circle('slam', boss.position, 11) : circle('slam', player, 3.5)],
    (boss, player) => {
      const across = bearing(player, boss.position) + Math.PI / 2
      return [-7, 0, 7].map((aside) => circle('slam', onward(player, across, aside), 4))
    },
  ],
  belowHalf: [
    (boss, player, note, notes) => (note === notes - 1 ? [aimed('dash', boss.position, player, 30, 7)] : []),
  ],
}
