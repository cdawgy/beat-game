import { aimed, circle, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const madQueen: Boss = {
  description: 'Curtsies, walls you into an aisle of thorns, waltzes in petals and begs for one more song.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 2.2, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, player, note, notes) => [note === notes - 1 ? circle('slam', boss.position, 10) : circle('slam', player, 4)],
    (boss, player, note) => (note % 2 ? [0] : [0.45, -0.45]).map((aside) => aimed('beam', boss.position, player, 40, 3, aside)),
    (boss, player, note, notes) => [...starburst(boss.position, 10, note * 0.31), ...(note === notes - 1 ? [circle('slam', player, 3)] : [])],
  ],
  belowHalf: [
    (boss, player, note) => (note % 2 ? starburst(boss.position, 8, 0) : [circle('leap', player, 5)]),
  ],
}
