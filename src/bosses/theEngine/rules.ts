import type { Point } from '../../world/maths'
import { arc, bearing, circle, line, move, onward, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const spokes = 6
const brokenSpokes = 3
const sweep = 0.17
const pistonReach = 10
const cogReach = 9
const cogHub = 5
const teeth = 4
const toothSpread = Math.PI / 10
const cogStep = Math.PI / teeth
const limpRadius = 8
const limpTurn = 0.18
const limpPace = 0.8

const wheel = (from: Point, angle: number, count: number) => Array.from({ length: count }, (_, spoke) => line('beam', from, turned((spoke / count) * Math.PI * 2 + angle), 30, 2.2))

const pistons = ({ x, z }: Point, first: number) =>
  Array.from({ length: spokes / 2 }, (_, index) => {
    const heading = turned(((index * 2 + first) / spokes) * Math.PI * 2)
    return circle('slam', { x: x + heading.x * pistonReach, z: z + heading.z * pistonReach }, 4.5)
  })

const cog = (centre: Point, angle: number) => Array.from({ length: teeth }, (_, tooth) => arc(centre, angle + (tooth / teeth) * Math.PI * 2, toothSpread, cogHub, cogReach))

const spokesLeft = ({ isBelowHalf }: { isBelowHalf?: boolean }) => (isBelowHalf ? brokenSpokes : spokes)

export const theEngine: Boss = {
  description: 'The heart of the machine, all gears and six pistons. Its beams turn like spokes, its pistons pound the floor, it throws stars of iron and it sets two cogwheels turning against each other under your feet. At half its health three pistons break off and it limps round the arena.',
  health: 24000, touchDamage: 26, strikeDamage: 34, radius: 3.2, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, turns: true,
  phrases: [
    move('wheel', (boss, player, note) => wheel(boss.position, bearing(boss.position, player) + note * sweep, spokesLeft(boss))),
    move('pistons', (boss, player, note) => [...pistons(boss.position, boss.isBelowHalf ? 0 : note % 2), circle('slam', player, 3.6)]),
    move('ironStars', (boss, _, note) => starburst(boss.position, 14, note * 0.22)),
    move('gears', (_, __, note, ___, { aim, target }) => {
      const across = aim + Math.PI / 2
      return [...cog(onward(target, across, -cogReach), across + note * cogStep), ...cog(onward(target, across, cogReach), across + Math.PI + Math.PI / teeth - note * cogStep)]
    }),
    move('poundAndSlam', (boss, player, note, _, { roll }) => [...(note % 2 ? [circle('slam', boss.position, 9)] : pistons(boss.position, 0)), circle('slam', onward(player, (roll + note * 0.3) * Math.PI * 2, 8), 3.6), circle('slam', player, 3.6)]),
  ],
  step: ({ isBelowHalf, position, age }, _, stride, { arena }) => {
    if (!isBelowHalf) return null
    const goal = onward(arena.position, age * limpTurn, limpRadius)
    const length = Math.min(stride * limpPace, Math.hypot(goal.x - position.x, goal.z - position.z))
    const way = bearing(position, goal)
    return { x: Math.sin(way) * length, z: Math.cos(way) * length }
  },
}
