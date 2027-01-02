import { headingBetween, type Point } from '../../world/maths'
import { circle, line, move, onward, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'

const shrineLength = 54
const shrineWidth = 3.2
const wander = 0.35

const slamAlong = (from: Point, angle: number, distance: number, radius: number) => circle('slam', onward(from, angle, distance), radius)

const facingOf = (from: Point, to: Point) => {
  const heading = headingBetween(from, to)
  return Math.atan2(heading.x, heading.z)
}

const groping = (boss: Enemy, player: Point, note: number) => facingOf(boss.position, player) + (boss.isBelowHalf ? (note % 2 ? wander : -wander) : 0)

export const swallowedGod: Boss = {
  description: 'A stone idol the serpent could not finish. Its slams walk towards you, and it lights the old lines of its shrine, which do not turn with the floor. At half its health its head rolls off, and its steps wander.',
  health: 12500, touchDamage: 19, strikeDamage: 27, radius: 2.6, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 11, mostAtOnce: 1, turns: true,
  phrases: [
    move('walkingSlam', (boss, player, note) => [slamAlong(boss.position, groping(boss, player, note), 4 + note * 4, 4)]),
    move('twoPaths', (boss, player, note) => [-0.5, 0.5].map((twist) => slamAlong(boss.position, groping(boss, player, note) + twist, 5 + note * 3.5, 3.6))),
    move('standingStones', (boss, _, note) => Array.from({ length: 8 }, (_, stone) => slamAlong(boss.position, (stone / 8) * Math.PI * 2 + note * 0.4, note % 2 ? 13 : 7, 3))),
    move('shrineLines', (_, __, note, notes, { roll, arena }) => {
      const angle = roll * Math.PI + (note * Math.PI) / notes
      return [line('beam', onward(arena.position, angle, -shrineLength / 2), turned(angle), shrineLength, shrineWidth)]
    }),
  ],
}
