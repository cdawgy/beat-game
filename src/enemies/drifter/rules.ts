import { headingBetween } from '../../world/maths'
import { line } from '../../world/strikeShapes'
import type { Caller } from '../enemyType'

export const drifter: Caller = {
  title: 'Drifter',
  description: 'Flies over every gap, calls on the hats and swoops down a bar later.',
  health: 14, touchDamage: 5, strikeDamage: 9, radius: 0.6, hop: 0.8, shoveability: 1.1, worth: 5, comfortableDistance: 8, mostAtOnce: 6, flies: true,
  packSize: 2, chance: 0.06,
  call: {
    follows: 'hats', rhythm: { notes: 2, finestGrid: 2 }, sound: 'drifter', reach: 25,
    strike: (drifter, player) => [line('dash', drifter.position, headingBetween(drifter.position, player), 15, 1.6)],
  },
}
