import { bearing, circle, onward, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const grandMarshal: Boss = {
  description: 'Walks a line of footfalls at you, then spins his parasol.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 1.8, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => [circle('slam', onward(boss.position, bearing(boss.position, player), (note + 1) * 6), 4)],
    (boss, _, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 8)] : starburst(boss.position, 7, note * 0.45)),
  ],
}
