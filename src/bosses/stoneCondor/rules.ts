import { aimed, circle } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const stoneCondor: Boss = {
  description: 'Beats one stone wing and then the other, and drops on your head.',
  health: 1800, touchDamage: 15, strikeDamage: 22, radius: 2, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, player, note) => [aimed('beam', boss.position, player, 26, 4, note % 2 ? 0.5 : -0.5)],
    (_, player, note, notes) => [note === notes - 1 ? circle('leap', player, 5) : circle('slam', player, 3)],
  ],
}
