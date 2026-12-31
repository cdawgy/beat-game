import { aimed, circle, onward, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const thousandMask: Boss = {
  description: 'Turns a new face to you for each phrase, bursting underfoot and closing a fan of beams.',
  health: 7000, touchDamage: 16, strikeDamage: 24, radius: 2.2, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, flies: true,
  phrases: [
    (_, player, note) => [circle('slam', player, 3), ...[0, 3.14].map((opposite) => circle('slam', onward(player, note * 1.2 + opposite, 7), 3))],
    (boss, player, note) => [aimed('beam', boss.position, player, 28, 2, -0.5 + 0.25 * note)],
  ],
  belowHalf: [
    (boss, _, note, notes) => [...(note % 2 ? [] : starburst(boss.position, 12, note * 0.26)), ...(note === notes - 1 ? [circle('slam', boss.position, 9)] : [])],
  ],
}
