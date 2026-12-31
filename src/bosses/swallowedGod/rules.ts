import { headingBetween } from '../../world/maths'
import { circle, line, turned } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const slamAlong = (from: Point, angle: number, distance: number, radius: number) => {
  const heading = turned(angle)
  return circle('slam', { x: from.x + heading.x * distance, z: from.z + heading.z * distance }, radius)
}

const facingOf = (from: Point, to: Point) => {
  const heading = headingBetween(from, to)
  return Math.atan2(heading.x, heading.z)
}

export const swallowedGod: Boss = {
  description: 'A stone idol the serpent could not finish. Its slams walk towards you, one step on every note.',
  health: 12500, touchDamage: 19, strikeDamage: 27, radius: 2.6, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 11, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => [slamAlong(boss.position, facingOf(boss.position, player), 4 + note * 4, 4)],
    (boss, player, note) => [-0.5, 0.5].map((twist) => slamAlong(boss.position, facingOf(boss.position, player) + twist, 5 + note * 3.5, 3.6)),
    (boss, _, note) => Array.from({ length: 8 }, (_, stone) => slamAlong(boss.position, (stone / 8) * Math.PI * 2 + note * 0.4, note % 2 ? 13 : 7, 3)),
    (boss, player, note) => {
      const facing = facingOf(boss.position, player)
      return [slamAlong(boss.position, facing, 4 + note * 4, 4.5), ...[-0.6, 0.6].map((twist) => line('beam', boss.position, turned(facing + twist), 28, 1.8))]
    },
  ],
}
