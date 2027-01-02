import type { Point } from '../../world/maths'
import { aimed, bearing, circle, move, onward } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import { within } from '../aim'
import type { Boss } from '../boss'

const places = [-3, -2, -1, 0, 1, 2, 3]
const swarms = new WeakMap<Enemy, { from: Point; away: number }>()
const cloudRadius = 6
const splits = [
  { radius: 4.5, away: 5, isAcross: true },
  { radius: 3.2, away: 4, isAcross: false },
  { radius: 2.3, away: 2.6, isAcross: true },
]

const burst = (cloud: Point, aim: number, times: number) =>
  splits.slice(0, times).reduce(
    (points, { away, isAcross }) => points.flatMap((point) => [-1, 1].map((side) => onward(point, aim + (isAcross ? Math.PI / 2 : 0), side * away))),
    [cloud],
  )

export const locustKing: Boss = {
  description: 'Sends a wall of locusts over you and bursts into a cloud that splits, and splits again, before it comes back together on your head. At half his health half his locusts leave him, and what is left bows with a fan of wings.',
  health: 12500, touchDamage: 14, strikeDamage: 26, radius: 1.8, hop: 0.55, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, turns: true,
  phrases: [
    move('swarmLine', (boss, player, note, _, { before }) => {
      const swarm = (before.length ? swarms.get(boss) : undefined) ?? { from: { ...player }, away: bearing(boss.position, player) }
      swarms.set(boss, swarm)
      const middle = onward(swarm.from, swarm.away, 14 - note * 5)
      return places.map((place) => circle('slam', onward(middle, swarm.away + Math.PI / 2, place * 5), 2.4))
    }),
    move('scatter', (_, player) => Array.from({ length: 6 }, () => circle('slam', within(player, 11), 2.6))),
    move('plague', (_, player, note, notes, { aim, target }) => {
      if (note === 0) return [circle('slam', target, cloudRadius)]
      if (note === notes - 1) return [circle('slam', player, cloudRadius)]
      const times = Math.min(note, splits.length)
      return burst(target, aim, times).map((point) => circle('slam', point, splits[times - 1].radius))
    }),
  ],
  belowHalf: [
    move('bow', (boss, player) => [-0.4, -0.2, 0, 0.2, 0.4].map((aside) => aimed('shot', boss.position, player, 34, 0.8, aside))),
  ],
}
