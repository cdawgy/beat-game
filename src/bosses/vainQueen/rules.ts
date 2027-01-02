import { distanceBetween, headingBetween, type Point } from '../../world/maths'
import { circle, line, move, onward, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { wellInside } from '../footwork'

const reach = 28
const half = reach / 2
const mirrorDistance = 13
const smallest = 2.6
const growth = 2.4
const aloofness = 14
const slack = 1
const roomAtWall = 4
const aloofStride = 1.5

const through = (point: Point, angle: number) => {
  const heading = turned(angle)
  return line('beam', { x: point.x - heading.x * half, z: point.z - heading.z * half }, heading, reach, 1.8)
}

export const vainQueen: Boss = {
  description: 'Her reflections close on you from two mirrors, the last one real, and her beams cross where you stand. At half her health her hand mirror breaks, and she turns her back for good.',
  health: 7000, touchDamage: 15, strikeDamage: 22, radius: 1.7, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 11, mostAtOnce: 1, turns: true,
  phrases: [
    move('reflections', (_, __, note, notes, { aim, target }) => {
      const share = note / Math.max(1, notes - 1)
      if (share >= 1) return [circle('slam', target, smallest + growth)]
      return [1, -1].map((side) => circle('slam', onward(target, aim + (side * Math.PI) / 2, mirrorDistance * (1 - share)), smallest + growth * share))
    }),
    move('crossedBeams', (_, player, note) => [through(player, Math.PI / 4 + note * 0.3), through(player, -Math.PI / 4 + note * 0.3)]),
    move('mirrorShot', (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const reflection = { x: player.x * 2 - boss.position.x, z: player.z * 2 - boss.position.z }
      const beside = { x: player.x - heading.z * 12, z: player.z + heading.x * 12 }
      return (note % 2 === 0 ? [boss.position, reflection] : [beside]).map((from) => line('beam', from, headingBetween(from, player), reach, 1.8))
    }),
    move('spokes', (boss, _, note) => [0, 1, 2, 3, 4, 5].map((spoke) => line('beam', boss.position, turned((spoke / 6) * Math.PI * 2 + note * 0.35), reach, 1.6))),
  ],
  step: ({ isBelowHalf, position }, player, stride, { arena }) => {
    if (!isBelowHalf) return null
    const away = distanceBetween(position, player)
    const goal = wellInside(away < aloofness - slack || away > aloofness + slack ? onward(player, Math.atan2(position.x - player.x, position.z - player.z), aloofness) : position, arena, roomAtWall)
    const length = Math.min(stride * aloofStride, distanceBetween(position, goal))
    const way = headingBetween(position, goal)
    return { x: way.x * length, z: way.z * length }
  },
}
