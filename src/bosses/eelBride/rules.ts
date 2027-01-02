import type { Point } from '../../world/maths'
import { bearing, circle, line, move, onward, ring, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const loopAway = 5.5
const loopEye = 3
const loopReach = 5.5
const pullLength = 24
const pullWidth = 3
const quarter = Math.PI / 2

const fan = (from: Point, towards: number, spreads: number[]) => spreads.map((spread) => line('beam', from, turned(towards + spread), 28, 1.8))

export const eelBride: Boss = {
  description: 'A long bride in a torn veil. Ties a loop each side of you and pulls it tight, and throws fans of light that turn a little further on every note. At half her health the veil tears off, and she lunges at you.',
  health: 2700, touchDamage: 20, strikeDamage: 30, radius: 2.2, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('veil', (boss, player, note) => fan(boss.position, bearing(boss.position, player) + note * 0.2 - 0.2, [-0.45, 0, 0.45])),
    move('train', (boss, player, note) => fan(boss.position, bearing(boss.position, player) - note * 0.24 + 0.24, [-1, -0.5, 0, 0.5, 1])),
    move('vows', (boss, player, note, _, { before }) => {
      if (note % 2) return [circle(boss.isBelowHalf ? 'leap' : 'slam', player, 3.8)]
      const from = before[0]?.effect === 'leap' ? before[0].centre : boss.position
      return fan(from, note * 0.3, [0, 1.047, 2.094, 3.142, 4.189, 5.236])
    }),
    move('knot', (_, __, note, notes, { aim, target }) => {
      if (note && note === notes - 1) return [line('beam', onward(target, aim + quarter, pullLength / 2), turned(aim - quarter), pullLength, pullWidth)]
      return [ring(onward(target, aim + (note ? -quarter : quarter), loopAway), loopEye, loopReach)]
    }),
  ],
}
