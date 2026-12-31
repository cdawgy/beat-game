import { aimed, bearing, circle, starburst } from '../../world/strikeShapes'
import { through } from '../aim'
import type { Boss } from '../boss'

const claws = [-0.2, 0, 0.2]

export const obsidianJaguar: Boss = {
  description: 'Pounces to the beat, rakes you with three claws from two sides and shatters into night glass.',
  health: 12500, touchDamage: 18, strikeDamage: 26, radius: 1.8, hop: 0.75, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1,
  phrases: [
    (boss, player, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 7)] : note === 2 ? [] : [circle('leap', player, 4)]),
    (boss, player, note) => claws.map((aside) => (note % 2 ? through('beam', player, bearing(boss.position, player) + 1.57 + aside, 24, 1.6) : aimed('beam', boss.position, player, 24, 1.6, aside))),
  ],
  belowHalf: [
    (boss, _, note) => starburst(boss.position, 14, note * 0.22),
  ],
}
