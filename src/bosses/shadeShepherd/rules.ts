import { headingBetween, type Point } from '../../world/maths'
import { circle, line, nearby, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const bearingTo = (from: Point, to: Point) => {
  const { x, z } = headingBetween(from, to)
  return Math.atan2(x, z)
}

export const shadeShepherd: Boss = {
  description: 'A tall crook and an empty hood. Calls its flock of shades and sweeps the wood with a slow fan of beams.',
  health: 2700, touchDamage: 17, strikeDamage: 25, radius: 1.5, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 11, mostAtOnce: 1,
  phrases: [
    (boss, player, note, notes) => [line('beam', boss.position, turned(bearingTo(boss.position, player) + (note - (notes - 1) / 2) * 0.42), 28, 1.8)],
    (boss, player, note) => (note % 2 ? [-0.3, 0.3] : [-0.6, 0, 0.6]).map((spread) => line('beam', boss.position, turned(bearingTo(boss.position, player) + spread), 26, 1.6)),
    (_, player) => [circle('slam', player, 3.2), circle('slam', nearby(player, 9), 3)],
    (boss, _, note) => [0, 1, 2, 3].map((crook) => line('beam', boss.position, turned((crook / 4) * Math.PI * 2 + note * 0.4), 26, 1.8)),
  ],
  guards: { kind: 'footman', count: 1 },
}
