import { headingBetween } from '../../world/maths'
import { circle, line, nearby } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const siegeBeast: Boss = {
  description: 'A war boar with a trebuchet on its back. It lobs stones near you, then charges.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 2, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (_, player) => [circle('slam', player, 3.4), circle('slam', nearby(player, 7), 3)],
    (boss, player, note, notes) => (note === notes - 1 ? [line('dash', boss.position, headingBetween(boss.position, player), 24, 3)] : [circle('slam', player, 3.6)]),
    (_, player, note) => [-1, 0, 1].map((side) => circle('slam', { x: player.x + side * 7, z: player.z + (note ? side * 3 : 0) }, 3)),
  ],
}
