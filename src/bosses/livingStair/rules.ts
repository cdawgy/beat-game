import { headingBetween } from '../../world/maths'
import { circle, line, nearby } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const coils = [0, 5, 10]

export const livingStair: Boss = {
  description: 'Rears up and falls along its whole length, then drops loose steps around you.',
  health: 950, touchDamage: 15, strikeDamage: 22, radius: 2, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1,
  phrases: [
    (boss, player) => {
      const heading = headingBetween(boss.position, player)
      return coils.map((along) => circle('slam', { x: boss.position.x + heading.x * (along + 4), z: boss.position.z + heading.z * (along + 4) }, 3))
    },
    (boss, player, note, notes) => (note === notes - 1 ? [line('dash', boss.position, headingBetween(boss.position, player), 24, 3.4)] : [circle('slam', player, 3), circle('slam', nearby(player, 9), 3)]),
  ],
}
