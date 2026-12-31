import { aimed, circle } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const walkingStack: Boss = {
  description: 'Pumps rings of bass that grow around it, then blasts a horn line straight at you.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 2.6, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1,
  phrases: [
    (boss, _, note) => [circle('slam', boss.position, 5 + 2 * note)],
    (boss, player) => [aimed('beam', boss.position, player, 28, 2.2)],
  ],
}
