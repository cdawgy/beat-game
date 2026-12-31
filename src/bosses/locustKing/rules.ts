import type { Point } from '../../world/maths'
import { aimed, bearing, circle, onward } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import { within } from '../aim'
import type { Boss } from '../boss'

const places = [-3, -2, -1, 0, 1, 2, 3]
const swarms = new WeakMap<Enemy, { from: Point; away: number }>()

export const locustKing: Boss = {
  description: 'Sends a wall of locusts over you, bursts into a cloud and bows with a fan of wings.',
  health: 12500, touchDamage: 18, strikeDamage: 26, radius: 1.8, hop: 0.55, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => {
      const swarm = (note === 0 ? undefined : swarms.get(boss)) ?? { from: { ...player }, away: bearing(boss.position, player) }
      swarms.set(boss, swarm)
      const middle = onward(swarm.from, swarm.away, 14 - note * 5)
      return places.map((place) => circle('slam', onward(middle, swarm.away + Math.PI / 2, place * 5), 2.4))
    },
    (_, player) => Array.from({ length: 6 }, () => circle('slam', within(player, 11), 2.6)),
  ],
  belowHalf: [
    (boss, player) => [-0.4, -0.2, 0, 0.2, 0.4].map((aside) => aimed('shot', boss.position, player, 34, 0.8, aside)),
  ],
}
