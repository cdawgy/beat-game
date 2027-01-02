import type { Point } from '../../world/maths'
import type { Landmark } from '../../world/realmMap'
import type { Enemy } from '../../world/state'
import { circle, line, move, onward, turned } from '../../world/strikeShapes'
import { through } from '../aim'
import type { Boss } from '../boss'
import { wellInside } from '../footwork'

const nestDistance = 5
const marchWidth = 3
const sideLengths = [8, 8, 14, 14, 20, 20, 26]
const roomAtWall = 2
const shortestSide = 3
const litters = new WeakMap<Enemy, Point>()

const reachInside = ({ position, radius }: Landmark, from: Point, heading: Point) => {
  const x = from.x - position.x
  const z = from.z - position.z
  const along = x * heading.x + z * heading.z
  const most = radius - roomAtWall
  return Math.sqrt(Math.max(0, along * along + most * most - x * x - z * z)) - along
}

const brood = move('brood', (boss, _, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 10)] : []))

export const termiteMother: Boss = {
  description: 'Kicks on both sides of herself, digs straight tunnels under your feet, marches her soldiers out in a widening square and hides behind them. At half her health her litter breaks, her bearers scatter and she never walks again.',
  health: 7000, touchDamage: 16, strikeDamage: 24, radius: 2.6, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, turns: true,
  phrases: [
    move('brokenKick', (boss, player) => [circle('slam', player, 3.5), circle('slam', { x: boss.position.x * 2 - player.x, z: boss.position.z * 2 - player.z }, 3.5)]),
    move('tunnels', (_, player, note) => [through('beam', player, note % 2 ? Math.PI / 2 : 0, 40, 2.4)]),
    move('march', (boss, _, note, __, { aim, arena, before: [side] }) => {
      const from = side ? onward(side.centre, Math.atan2(side.heading.x, side.heading.z), side.length) : wellInside(onward(boss.position, aim, nestDistance), arena, roomAtWall)
      const heading = turned(aim + ((note + 1) * Math.PI) / 2)
      return [line('beam', from, heading, Math.max(shortestSide, Math.min(sideLengths[note % sideLengths.length], reachInside(arena, from, heading))), marchWidth)]
    }),
  ],
  belowHalf: [brood],
  step: (boss) => {
    if (!boss.isBelowHalf) return null
    const litter = litters.get(boss) ?? { ...boss.position }
    litters.set(boss, litter)
    return { x: litter.x - boss.position.x, z: litter.z - boss.position.z }
  },
  guards: { kind: 'footman', count: 3 },
  summons: [{ phrase: brood, kind: 'swarmling', at: (boss) => boss }],
}
