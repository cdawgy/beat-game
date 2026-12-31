import { aimed, circle } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const whiteElk: Boss = {
  description: 'Lowers a fan of shining antlers, then gallops at you and kicks up the road.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 1.9, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => (note % 2 ? [-0.45, 0, 0.45] : [-0.7, -0.25, 0.25, 0.7]).map((aside) => aimed('beam', boss.position, player, 30, 2, aside)),
    (boss, player, note) => [note % 2 ? circle('slam', player, 3.5) : aimed('dash', boss.position, player, 34, 4)],
  ],
}
