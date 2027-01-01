import { circle, line, move, nearby, ring, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const spokes = 16
const openSpokes = 3
const waves = [
  [0, 7],
  [6, 13],
  [12, 19],
]

export const bellkeeper: Boss = {
  description: 'Each toll sends shot across the floor with one gap in it, the lightning looks for you, and the great bell rolls a wave outward in three rings: step in behind it. At half his health the bell cracks and his chains fall, and the wave comes in from the rim instead.',
  health: 6800, touchDamage: 18, strikeDamage: 25, radius: 2.4, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1, turns: true,
  phrases: [
    move('toll', (boss, _, note) => Array.from({ length: spokes - openSpokes }, (_, spoke) => line('shot', boss.position, turned(((spoke + note * 5) / spokes) * Math.PI * 2), 12, 0.6))),
    move('wave', (boss, _, note, notes) => {
      const [hollow, reach] = waves[(boss.isBelowHalf ? notes - 1 - note : note) % waves.length]
      return [ring(boss.position, hollow, reach)]
    }),
    move('lightning', (_, player) => [circle('slam', player, 4.4), circle('slam', nearby(player, 9), 4.4), circle('slam', nearby(player, 12), 4.4)]),
  ],
}
