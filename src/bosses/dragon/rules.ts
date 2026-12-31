import { headingBetween } from '../../world/maths'
import { circle, line, nearby, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const dragon: Boss = {
  description: 'Breathes a river of fire, rains it in circles, rings you with it and dives.',
  health: 22000, touchDamage: 16, strikeDamage: 20, radius: 3, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1,
  phrases: [
    (boss, player) => [line('beam', boss.position, headingBetween(boss.position, player), 40, 5.5)],
    (_, player) => [circle('slam', player, 4), circle('slam', nearby(player, 10), 4), circle('slam', nearby(player, 10), 4), circle('slam', nearby(player, 14), 4)],
    (boss, _, note) => starburst(boss.position, 14, note * 0.22),
    (boss, player) => [line('dash', boss.position, headingBetween(boss.position, player), 30, 5)],
  ],
}
