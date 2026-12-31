import { aimed, circle, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const coldSmith: Boss = {
  description: 'Brings his hammer down, throws sparks all round and fills his bellows for one great blast.',
  health: 2700, touchDamage: 18, strikeDamage: 26, radius: 2.4, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1,
  phrases: [
    (boss, player, note, notes) => [circle('slam', player, 4), ...(note === notes - 1 ? [circle('slam', boss.position, 10)] : [])],
    (boss, _, note) => starburst(boss.position, 8, note * 0.39),
  ],
  belowHalf: [
    (boss, player, note, notes) => [note === notes - 1 ? aimed('beam', boss.position, player, 32, 8) : circle('slam', boss.position, 3)],
  ],
}
