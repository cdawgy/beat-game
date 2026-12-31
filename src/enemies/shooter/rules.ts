import { headingBetween } from '../../world/maths'
import { line, turned } from '../../world/strikeShapes'
import type { Caller } from '../enemyType'

export const shooter: Caller = {
  title: 'Shooter',
  description: 'Sings a note for each shot, then fires them back a bar later.',
  health: 22, touchDamage: 6, strikeDamage: 11, radius: 0.7, hop: 0.7, shoveability: 0.9, worth: 8, comfortableDistance: 13, mostAtOnce: 9,
  packSize: 1, chance: 0.07,
  call: {
    follows: 'hook', rhythm: { notes: 4, finestGrid: 2 }, sound: 'shooter', reach: 25,
    strike: (shooter, player) => [line('shot', shooter.position, headingBetween(shooter.position, player), 24, 0.6)],
    strikeAsMiniBoss: (shooter, player) => {
      const heading = headingBetween(shooter.position, player)
      const facing = Math.atan2(heading.x, heading.z)
      return [-0.5, -0.25, 0, 0.25, 0.5].map((twist) => line('shot', shooter.position, turned(facing + twist), 24, 0.6))
    },
  },
}
