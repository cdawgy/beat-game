import { headingBetween, type Point } from '../../world/maths'
import { circle, line, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const bearingTo = (from: Point, to: Point) => {
  const heading = headingBetween(from, to)
  return Math.atan2(heading.x, heading.z)
}

const fan = (from: Point, towards: number, spreads: number[]) => spreads.map((spread) => line('beam', from, turned(towards + spread), 28, 1.8))

export const eelBride: Boss = {
  description: 'A long bride in a torn veil. Throws fans of light that turn a little further on every note.',
  health: 2700, touchDamage: 17, strikeDamage: 25, radius: 2.2, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, player, note) => fan(boss.position, bearingTo(boss.position, player) + note * 0.2 - 0.2, [-0.45, 0, 0.45]),
    (boss, player, note) => fan(boss.position, bearingTo(boss.position, player) - note * 0.24 + 0.24, [-1, -0.5, 0, 0.5, 1]),
    (boss, player, note) => (note % 2 ? [circle('slam', player, 3.8)] : fan(boss.position, note * 0.3, [0, 1.047, 2.094, 3.142, 4.189, 5.236])),
  ],
}
