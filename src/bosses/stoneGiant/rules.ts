import { headingBetween } from '../../world/maths'
import { circle, line, nearby } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const stoneGiant: Boss = {
  description: 'Brings rock down around you, sweeps a wide line, then shakes the whole summit.',
  health: 2400, touchDamage: 18, strikeDamage: 26, radius: 2.4, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 4, mostAtOnce: 1,
  phrases: [
    (_, player) => [circle('slam', player, 3.6), circle('slam', nearby(player, 9), 3.6), circle('slam', nearby(player, 9), 3.6)],
    (boss, player, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 12)] : [line('beam', boss.position, headingBetween(boss.position, player), 26, 4)]),
  ],
}
