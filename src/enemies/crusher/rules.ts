import { circle } from '../../world/strikeShapes'
import type { Caller } from '../enemyType'

export const crusher: Caller = {
  title: 'Crusher',
  description: 'Calls on the bass, then slams a wide ring around itself.',
  health: 130, touchDamage: 17, strikeDamage: 27, radius: 1.6, hop: 0.55, shoveability: 0.12, worth: 30, comfortableDistance: 3, mostAtOnce: 5, isLarge: true,
  packSize: 1, chance: 0.03,
  call: {
    follows: 'bass', rhythm: { notes: 1, finestGrid: 4 }, sound: 'crusher', reach: 13,
    strike: (crusher) => [circle('slam', crusher.position, 7)],
    strikeAsMiniBoss: (crusher) => [circle('slam', crusher.position, 9.5)],
  },
}
