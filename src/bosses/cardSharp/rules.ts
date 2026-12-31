import { aimed, circle, onward } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const cardSharp: Boss = {
  description: 'Deals fans of cards, plays the three-card trick underfoot and folds himself into a thin dash.',
  health: 2700, touchDamage: 18, strikeDamage: 26, radius: 1.3, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => [0, 1, 2, 3].map((card) => aimed('shot', boss.position, player, 28, 1, -0.6 + 0.4 * card + (note % 2 ? 0.2 : 0))),
    (_, player, note, notes) => [...[0, 1, 2].map((card) => circle('slam', onward(player, card * 2.09, 7), 4)), ...(note === notes - 1 ? [circle('slam', player, 4)] : [])],
  ],
  belowHalf: [
    (boss, player) => [aimed('dash', boss.position, player, 30, 2)],
  ],
}
