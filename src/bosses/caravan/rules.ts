import { bearing, circle, line, move, onward, turned } from '../../world/strikeShapes'
import { distanceBetween, headingBetween, type Point } from '../../world/maths'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const spillRadius = 3
const spillSpacing = 6
const spillBehind = 6
const roomForRow = 7
const chargeWidth = 4.5
const overrun = 2
const flankReach = 26
const kickReach = 10

const trail = (from: Point, player: Point, steps: number[]) => {
  const heading = headingBetween(player, from)
  return steps.map((step) => circle('slam', { x: from.x + heading.x * step, z: from.z + heading.z * step }, 3.2))
}

const broadside = (from: Point, player: Point, offsets: number[], reach: number) => {
  const heading = headingBetween(from, player)
  return offsets.flatMap((offset) =>
    [1, -1].map((side) => line('beam', { x: from.x + heading.x * offset, z: from.z + heading.z * offset }, { x: -heading.z * side, z: heading.x * side }, reach, 1.6)),
  )
}

const reachOfFlanks = (isBelowHalf: boolean | undefined) => (isBelowHalf ? kickReach : flankReach)

export const caravan: Boss = {
  description: 'A tower on six camel legs. It shoots from both flanks, throws its load behind you and charges you back into it. At half its health the top of its tower slides off, and its flanks can only kick.',
  health: 1050, touchDamage: 15, strikeDamage: 22, radius: 2.3, hop: 0.5, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, turns: true,
  phrases: [
    move('trail', (boss, player, note) => [circle('slam', player, 3.4), ...trail(boss.position, player, [4 + (note % 2) * 2])]),
    move('flanks', (boss, player, note) => broadside(boss.position, player, [note % 2 ? 8 : 4], reachOfFlanks(boss.isBelowHalf))),
    move('unload', (boss, player, note, notes) => (note === notes - 1 ? [...broadside(boss.position, player, [0], reachOfFlanks(boss.isBelowHalf)), circle('slam', player, 3.8)] : trail(boss.position, player, [3, 9]))),
    move('baggage', (boss, _, note, __, start) => {
      const { aim, target, arena } = start
      const middle = wellInside(onward(target, aim, spillBehind), arena, roomForRow)
      if (note === 0) return [-1, 0, 1].map((place) => circle('slam', onward(middle, aim + Math.PI / 2, place * spillSpacing), spillRadius))
      const from = nextDashFrom(boss, start)
      const goal = note === 1 ? middle : target
      return [line('dash', from, turned(bearing(from, goal)), distanceBetween(from, goal) + overrun, chargeWidth)]
    }),
  ],
}
