import { headingBetween, type Point } from '../../world/maths'
import { circle, line, nearby, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const along = (from: Point, angle: number, distance: number): Point => {
  const heading = turned(angle)
  return { x: from.x + heading.x * distance, z: from.z + heading.z * distance }
}

const angleTo = (from: Point, to: Point) => {
  const { x, z } = headingBetween(from, to)
  return Math.atan2(x, z)
}

const chargeLength = 16

export const oldLocomotive: Boss = {
  description: 'A dwarf-faced engine that has left its rails. It charges in straight lines, then lets off steam to both sides.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 2.4, hop: 0.2, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => {
      const angle = angleTo(boss.position, player)
      if (note === 0) return [line('dash', boss.position, turned(angle), chargeLength, 4)]
      const end = along(boss.position, angle, chargeLength)
      return [-1, 1].map((side) => line('beam', end, turned(angle + side * (Math.PI / 2)), 11, 3))
    },
    (boss, player, note) => {
      const angle = angleTo(boss.position, player)
      const from = along(boss.position, angle, 3 + (note % 2) * 6)
      return [-1, 1].map((side) => line('beam', from, turned(angle + side * (Math.PI / 2)), 14, 3.4))
    },
    (_, player) => [circle('slam', player, 3.2), circle('slam', nearby(player, 9), 3.2), circle('slam', nearby(player, 9), 3.2)],
  ],
}
