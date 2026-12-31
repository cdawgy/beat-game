import { aimed, circle, onward, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const compass = [0, 1, 2, 3].map((quarter) => (quarter * Math.PI) / 2)

export const glitterSwan: Boss = {
  description: 'Scatters mirror shot, drops the spotlight on you and glides straight through.',
  health: 2700, touchDamage: 18, strikeDamage: 26, radius: 2.6, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (boss, _, note) => starburst(boss.position, 8, note * 0.39),
    (_, player, note, notes) => [circle('slam', player, 3.5), ...(note === notes - 1 ? compass.map((angle) => circle('slam', onward(player, angle, 8), 3.5)) : [])],
  ],
  belowHalf: [
    (boss, player, note, notes) => (note === notes - 1 ? [aimed('dash', boss.position, player, 34, 5)] : [1.57, -1.57].map((aside) => aimed('beam', boss.position, player, 30, 1.6, aside))),
  ],
}
