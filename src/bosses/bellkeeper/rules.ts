import { circle, line, nearby, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const spokes = 16
const openSpokes = 3

export const bellkeeper: Boss = {
  description: 'Each toll sends a ring across the floor with one gap in it. Then the lightning looks for you.',
  health: 6800, touchDamage: 18, strikeDamage: 25, radius: 2.4, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1,
  phrases: [
    (boss, _, note) =>
      Array.from({ length: spokes - openSpokes }, (_, spoke) => line('shot', boss.position, turned(((spoke + note * 5) / spokes) * Math.PI * 2), 12, 0.6)),
    (_, player) => [circle('slam', player, 3.4), circle('slam', nearby(player, 9), 3.4), circle('slam', nearby(player, 12), 3.4)],
    (boss, _, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 12)] : [circle('slam', boss.position, 6)]),
  ],
}
