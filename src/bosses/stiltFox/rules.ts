import { aimed, bearing, circle, line, onward, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const stiltFox: Boss = {
  description: 'Stamps across you on his stilts, throws his hat and cane, and asks for one more dance.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 1.6, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1,
  phrases: [
    (boss, player, note, notes) => {
      const angle = bearing(boss.position, player)
      const stamp = line('dash', boss.position, turned(angle), 18, 2.4)
      return note === notes - 1 ? [stamp, circle('slam', onward(boss.position, angle, 18), 3)] : [stamp]
    },
    (boss, player, note) => (note % 2 ? [-0.3, 0, 0.3].map((aside) => aimed('shot', boss.position, player, 24, 0.6, aside)) : [circle('slam', player, 4)]),
  ],
}
