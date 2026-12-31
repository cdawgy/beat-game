import { circle, nearby, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const lampEater: Boss = {
  description: 'A wide mouth on thin legs. It stamps on the light, then spits it back out in every direction.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 1.8, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1,
  phrases: [
    (_, player) => [circle('slam', player, 3.4)],
    (boss, _, note) => starburst(boss.position, 8, note * 0.39),
    (boss, player) => [circle('slam', boss.position, 4.5), circle('slam', nearby(player, 7), 3)],
  ],
}
