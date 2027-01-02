import { clamp, distanceBetween, type Point } from '../../world/maths'
import { arc, circle, line, move, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const widest = 17
const step = 3.6
const rings = 4
const coilStart = 4
const coilGrowth = 3.2
const quarter = Math.PI / 2

const ringOfSlams = (centre: Point, reach: number, count: number, offset: number) =>
  Array.from({ length: count }, (_, index) => {
    const out = turned((index / count) * Math.PI * 2 + offset)
    return circle('slam', { x: centre.x + out.x * reach, z: centre.z + out.z * reach }, 3.1)
  })

export const spiralWay = (roll: number) => (roll < 0.5 ? -1 : 1)

export const shellChoir: Boss = {
  description: 'One tall shell with three mouths. Sings rings that close in from the edge and a spiral that winds out of the shell. At half its health one mouth cracks and falls silent.',
  health: 12500, touchDamage: 19, strikeDamage: 27, radius: 2.6, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('closingRings', (boss, _, note) => ringOfSlams(boss.position, widest - (note % rings) * step, 11, note * 0.29)),
    move('threeMouths', (boss, _, note) => (boss.isBelowHalf ? [0, 1] : [0, 1, 2]).map((mouth) => line('beam', boss.position, turned((mouth / 3) * Math.PI * 2 + note * 0.3), 28, 2.4))),
    move('roundYou', (_, player, note) => (note % 2 ? [circle('slam', player, 4)] : ringOfSlams(player, 8.5, 7, note * 0.4))),
    move('spiral', (boss, _, note, notes, { aim, roll, target }) => {
      const facesHero = clamp(Math.floor((distanceBetween(boss.position, target) - coilStart) / coilGrowth), 0, notes - 1)
      const inner = coilStart + coilGrowth * note
      return [arc(boss.position, aim + spiralWay(roll) * (note - facesHero) * quarter, quarter / 2, inner, inner + coilGrowth)]
    }),
  ],
}
