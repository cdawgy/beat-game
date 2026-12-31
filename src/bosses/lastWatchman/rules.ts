import { circle, line, nearby, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const lastWatchman: Boss = {
  description: 'A frozen giant who still keeps the wall. Drums out his slams in the war drum rhythm, leaps, and cracks the ice in every direction.',
  health: 12500, touchDamage: 19, strikeDamage: 27, radius: 2.6, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (_, player) => [circle('slam', player, 3.6), circle('slam', nearby(player, 10), 3.2)],
    (boss, player, note) => (note % 2 ? [circle('slam', player, 3.4), circle('slam', nearby(player, 9), 3.4)] : [circle('slam', boss.position, 6)]),
    (_, player, note) => (note === 0 ? [circle('leap', player, 4.5), circle('slam', nearby(player, 10), 3.6), circle('slam', nearby(player, 12), 3.6)] : [circle('slam', player, 3.2), circle('slam', nearby(player, 8), 3)]),
    (boss, _, note) => [0, 1, 2, 3, 4].map((crack) => line('beam', boss.position, turned((crack / 5) * Math.PI * 2 + note * 0.31), 26, 1.8)),
  ],
}
