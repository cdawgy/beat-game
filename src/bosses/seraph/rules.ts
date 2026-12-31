import { circle, line, nearby, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const spokes = 5
const sweep = 0.26

export const seraph: Boss = {
  description: 'Rings of gold turning inside each other. Its beams sweep like the spokes of a wheel, and the ground dissolves as each ring breaks.',
  health: 22000, touchDamage: 24, strikeDamage: 32, radius: 2.8, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, _, note) => Array.from({ length: spokes }, (_, spoke) => line('beam', boss.position, turned((spoke / spokes) * Math.PI * 2 + note * sweep), 34, 2)),
    (_, player) => [circle('slam', player, 3.8), circle('slam', nearby(player, 9), 3.8), circle('slam', nearby(player, 13), 3.8)],
    (boss, _, note) => starburst(boss.position, 14, note * 0.22),
    (boss, _, note) => Array.from({ length: spokes }, (_, spoke) => line('beam', boss.position, turned((spoke / spokes) * Math.PI * 2 - note * sweep), 34, 2)),
  ],
}
