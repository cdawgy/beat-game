import { aimed, circle, onward } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const cannonRooster: Boss = {
  description: 'Fires broadsides with gaps to stand in, struts a ring around you and bursts into confetti.',
  health: 12500, touchDamage: 18, strikeDamage: 26, radius: 2.2, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => [-0.5, -0.25, 0, 0.25, 0.5].map((aside) => aimed('shot', boss.position, player, 30, 0.8, aside + (note % 2 ? 0.125 : 0))),
    (_, player, note) => [circle('leap', onward(player, note * 1.26, 8), 4.5)],
  ],
  belowHalf: [
    (_, player) => Array.from({ length: 6 }, () => circle('slam', onward(player, Math.random() * Math.PI * 2, Math.sqrt(Math.random()) * 12), 2.6)),
  ],
}
