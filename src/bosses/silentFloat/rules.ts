import type { Point } from '../../world/maths'
import { aimed, bearing, circle, onward } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'

const radius = 3.2
const fromMiddle = 4 + radius
const parades = new WeakMap<Enemy, { from: Point; ahead: number }>()

export const silentFloat: Boss = {
  description: 'Marches two rows of blows down either side of you, throws streamers and runs away with itself.',
  health: 7000, touchDamage: 16, strikeDamage: 24, radius: 2.6, hop: 0.2, shoveability: 0, worth: 0, comfortableDistance: 11, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => {
      const parade = (note === 0 ? undefined : parades.get(boss)) ?? { from: { ...boss.position }, ahead: bearing(boss.position, player) }
      parades.set(boss, parade)
      return [-fromMiddle, fromMiddle].flatMap((aside) => [1, 2, 3].map((place) => circle('slam', onward(onward(parade.from, parade.ahead, (place + note) * 5), parade.ahead + Math.PI / 2, aside), radius)))
    },
    (boss, player, note) => [-0.6, -0.3, 0, 0.3, 0.6].map((aside) => aimed('shot', boss.position, player, 32, 0.8, aside + (note % 2 ? 0.15 : 0))),
  ],
  belowHalf: [
    (boss, player, note, notes) => [note === notes - 1 ? aimed('dash', boss.position, player, 38, 7) : circle('slam', player, 3)],
  ],
  guards: { kind: 'footman', count: 3 },
}
