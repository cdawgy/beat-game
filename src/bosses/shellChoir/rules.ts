import type { Point } from '../../world/maths'
import { circle, line, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const widest = 17
const step = 3.6
const rings = 4

const ringOfSlams = (centre: Point, reach: number, count: number, offset: number) =>
  Array.from({ length: count }, (_, index) => {
    const out = turned((index / count) * Math.PI * 2 + offset)
    return circle('slam', { x: centre.x + out.x * reach, z: centre.z + out.z * reach }, 3.1)
  })

export const shellChoir: Boss = {
  description: 'One tall shell with three mouths. Sings rings that close in from the edge, so step through before they meet.',
  health: 12500, touchDamage: 19, strikeDamage: 27, radius: 2.6, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1,
  phrases: [
    (boss, _, note) => ringOfSlams(boss.position, widest - (note % rings) * step, 11, note * 0.29),
    (boss, _, note) => [0, 1, 2].map((mouth) => line('beam', boss.position, turned((mouth / 3) * Math.PI * 2 + note * 0.3), 28, 2.4)),
    (_, player, note) => (note % 2 ? [circle('slam', player, 4)] : ringOfSlams(player, 8.5, 7, note * 0.4)),
    (boss, _, note) => [...ringOfSlams(boss.position, 6 + (note % rings) * step, 8, -note * 0.4), ...[0, 1, 2].map((mouth) => line('shot', boss.position, turned((mouth / 3) * Math.PI * 2 - note * 0.25), 10, 0.7))],
  ],
}
