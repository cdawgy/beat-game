import { circle, turned } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const petals = (around: Point, count: number, reach: number, radius: number, turn: number) =>
  Array.from({ length: count }, (_, index) => {
    const heading = turned((index / count) * Math.PI * 2 + turn)
    return circle('slam', { x: around.x + heading.x * reach, z: around.z + heading.z * reach }, radius)
  })

export const theLullaby: Boss = {
  description: 'A soft moth of a mother with her eyes shut. Her circles open like petals all round you.',
  health: 7000, touchDamage: 17, strikeDamage: 25, radius: 2, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (_, player, note) => (note % 2 ? [circle('slam', player, 3.2)] : petals(player, 6, 7, 3, 0.3 + note * 0.26)),
    (_, player, note) => petals(player, 3, 5.5, 3, note * 1.05),
    (boss, player, note) => (note === 0 ? [circle('slam', player, 3.4), ...petals(player, 3, 9, 3.2, 0.9)] : petals(boss.position, 5, 7, 3, note * 0.6)),
    (boss, _, note) => petals(boss.position, 6 + note, 5 + note * 4.5, 2.8, note * 0.5),
  ],
}
