import { aimed, circle, onward } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const headCook: Boss = {
  description: 'Stirs a ring of splashes around himself, serves you one after another and then boils over.',
  health: 12500, touchDamage: 18, strikeDamage: 26, radius: 2.4, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 4, mostAtOnce: 1,
  phrases: [
    (boss, _, note) => [circle('slam', onward(boss.position, Math.PI - note * 1.26, 9), 4.5)],
    (_, player) => [circle('slam', player, 3.5)],
  ],
  belowHalf: [
    (boss, player, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 13)] : [-0.2, 0.2].map((aside) => aimed('shot', boss.position, player, 26, 0.8, aside))),
  ],
}
