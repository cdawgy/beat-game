import { aimed, circle } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const dustElephant: Boss = {
  description: 'Stamps where you stand, then lowers his tusks and charges between two sprays of bone.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 2.2, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 4, mostAtOnce: 1,
  phrases: [
    (boss, player, note, notes) => [circle('slam', player, 5), ...(note === notes - 1 ? [circle('slam', boss.position, 9)] : [])],
    (boss, player, note, notes) => (note === notes - 1 ? [aimed('dash', boss.position, player, 30, 5)] : [-0.4, 0.4].map((aside) => aimed('shot', boss.position, player, 20, 1, aside))),
  ],
}
