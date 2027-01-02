import { bearing, circle, line, move, nearby, onward, riding, ring, turned } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { toward, wellInside } from '../footwork'

const spokes = 5
const spokeTurn = (Math.PI * 2) / spokes
const spokeWidth = 2
const ringWidth = 2
const floes = [
  { from: 3, to: 10, turn: 0 },
  { from: 10, to: 19, turn: spokeTurn / 2 },
]
const ringCracks = [9.5, 18.5]
const beatingReach = 5
const beatingDistance = 5
const hurrying = 1.5
const roomAtWall = 3

const aroundHim = (boss: Enemy, player: Point, radii: number[]) => {
  const angle = bearing(boss.position, player) + (Math.random() - 0.5) * 1.6
  return radii.map((radius, index) => circle('slam', onward(boss.position, angle + index * Math.PI, beatingReach), radius))
}

export const lastWatchman: Boss = {
  description: 'A frozen giant who still keeps the wall. Drums out his slams in the war drum rhythm, leaps, and cracks the ice into a web round his feet. At half his health his drum splits, and he beats the ground.',
  health: 12500, touchDamage: 25, strikeDamage: 35, radius: 2.6, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, turns: true,
  phrases: [
    move('iceWeb', (boss, _, note, __, { aim }) => {
      const step = note % 4
      const crack = Math.floor(step / 2)
      if (step % 2) return [ring(boss.position, ringCracks[crack], ringCracks[crack] + ringWidth)]
      const { from, to, turn } = floes[crack]
      return Array.from({ length: spokes }, (_, spoke) => {
        const angle = aim + turn + spoke * spokeTurn
        return line('beam', onward(boss.position, angle, from), turned(angle), to - from, spokeWidth)
      })
    }),
    move('warDrum', (boss, player) => (boss.isBelowHalf ? aroundHim(boss, player, [3.6, 3.2]) : [circle('slam', player, 3.6), circle('slam', nearby(player, 10), 3.2)])),
    move('drumAndStamp', (boss, player, note) => {
      if (note % 2 === 0) return [circle('slam', boss.position, 6)]
      return boss.isBelowHalf ? aroundHim(boss, player, [3.4, 3.4]) : [circle('slam', player, 3.4), circle('slam', nearby(player, 9), 3.4)]
    }),
    move('leapFromTheWall', (_, player, note, __, { arena }) => {
      if (note) return [circle('slam', player, 3.2), circle('slam', nearby(player, 8), 3)]
      const landing = wellInside(player, arena, roomAtWall)
      return [riding(circle('leap', landing, 4.5), landing), circle('slam', nearby(player, 10), 3.6), circle('slam', nearby(player, 12), 3.6)]
    }),
  ],
  step: ({ isBelowHalf, position }, player, stride) => (isBelowHalf ? toward(position, onward(player, bearing(player, position), beatingDistance), stride * hurrying) : null),
}
