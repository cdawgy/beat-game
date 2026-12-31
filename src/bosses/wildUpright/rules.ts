import { aimed, bearing, circle, onward } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const wildUpright: Boss = {
  description: 'Thumps left and right of you, runs up the keys and comes off the rails.',
  health: 7000, touchDamage: 16, strikeDamage: 24, radius: 2.4, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => [circle('slam', onward(player, bearing(boss.position, player) + (note % 2 ? -1 : 1) * (Math.PI / 2), 5), 4.5)],
    (boss, player, note) => [aimed('beam', boss.position, player, 30, 2, -0.6 + 0.3 * note)],
  ],
  belowHalf: [
    (boss, player, note) => [note % 2 ? circle('slam', boss.position, 5) : aimed('dash', boss.position, player, 36, 5)],
  ],
}
