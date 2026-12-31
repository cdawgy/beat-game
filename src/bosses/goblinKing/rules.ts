import { circle } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const goblinKing: Boss = {
  description: 'Leaps onto your head, ends the phrase with a great slam and calls his guard.',
  health: 950, touchDamage: 15, strikeDamage: 22, radius: 1.9, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 3, mostAtOnce: 1,
  phrases: [
    (_, player) => [circle('leap', player, 4)],
    (boss, player, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 9)] : [circle('leap', player, 4)]),
  ],
  guards: { kind: 'footman', count: 3 },
}
