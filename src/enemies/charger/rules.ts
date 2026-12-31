import { headingBetween } from '../../world/maths'
import { line } from '../../world/strikeShapes'
import type { Caller } from '../enemyType'

export const charger: Caller = {
  title: 'Charger',
  description: 'Marks a line on the snare, then charges down it a bar later.',
  health: 34, touchDamage: 11, strikeDamage: 17, radius: 1, hop: 0.75, shoveability: 0.5, worth: 9, comfortableDistance: 7, mostAtOnce: 8,
  packSize: 1, chance: 0.08,
  call: {
    follows: 'snare', rhythm: { notes: 2, finestGrid: 2 }, sound: 'charger', reach: 25,
    strike: (charger, player) => [line('dash', charger.position, headingBetween(charger.position, player), 16, 2.1)],
    strikeAsMiniBoss: (charger, player) => [line('dash', charger.position, headingBetween(charger.position, player), 24, 3.4)],
  },
}
