import { headingBetween } from '../../world/maths'
import { circle, line, type Shape } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const trail = (from: Point, player: Point, steps: number[]): Shape[] => {
  const heading = headingBetween(player, from)
  return steps.map((step) => circle('slam', { x: from.x + heading.x * step, z: from.z + heading.z * step }, 3.2))
}

const broadside = (from: Point, player: Point, offsets: number[]): Shape[] => {
  const heading = headingBetween(from, player)
  return offsets.flatMap((offset) =>
    [1, -1].map((side) => line('beam', { x: from.x + heading.x * offset, z: from.z + heading.z * offset }, { x: -heading.z * side, z: heading.x * side }, 26, 1.6)),
  )
}

export const caravan: Boss = {
  description: 'A tower on six camel legs. It drops its load behind it and shoots from both flanks.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 2.3, hop: 0.5, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => [circle('slam', player, 3.4), ...trail(boss.position, player, [4 + (note % 2) * 2])],
    (boss, player, note) => broadside(boss.position, player, [note % 2 ? 8 : 4]),
    (boss, player, note, notes) => (note === notes - 1 ? [...broadside(boss.position, player, [0]), circle('slam', player, 3.8)] : trail(boss.position, player, [3, 9])),
  ],
}
