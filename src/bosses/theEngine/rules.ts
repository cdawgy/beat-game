import { headingBetween, type Point } from '../../world/maths'
import { circle, line, nearby, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const spokes = 6
const sweep = 0.17
const pistonReach = 10

const wheel = (from: Point, angle: number) => Array.from({ length: spokes }, (_, spoke) => line('beam', from, turned((spoke / spokes) * Math.PI * 2 + angle), 30, 2.2))

const pistons = ({ x, z }: Point, first: number) =>
  Array.from({ length: spokes / 2 }, (_, index) => {
    const heading = turned(((index * 2 + first) / spokes) * Math.PI * 2)
    return circle('slam', { x: x + heading.x * pistonReach, z: z + heading.z * pistonReach }, 4.5)
  })

const angleTo = (from: Point, to: Point) => {
  const { x, z } = headingBetween(from, to)
  return Math.atan2(x, z)
}

export const theEngine: Boss = {
  description: 'The heart of the machine, all gears and six pistons. Its beams turn like spokes, its pistons pound the floor and it throws stars of iron.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 3.2, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => wheel(boss.position, angleTo(boss.position, player) + note * sweep),
    (boss, player, note) => [...pistons(boss.position, note % 2), circle('slam', player, 3.6)],
    (boss, _, note) => starburst(boss.position, 14, note * 0.22),
    (boss, player, note) => wheel(boss.position, angleTo(boss.position, player) - note * sweep),
    (boss, player, note) => [...(note % 2 ? [circle('slam', boss.position, 9)] : pistons(boss.position, 0)), circle('slam', nearby(player, 9), 3.6), circle('slam', player, 3.6)],
  ],
}
