import { headingBetween } from '../../world/maths'
import { line, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const wraith: Boss = {
  description: 'Two of them take turns to rush across you and scatter shots.',
  health: 6000, touchDamage: 18, strikeDamage: 26, radius: 1.5, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 2,
  phrases: [
    (boss, player) => [line('dash', boss.position, headingBetween(boss.position, player), 26, 2.6)],
    (boss, player, note) => [...starburst(boss.position, 6, note * 0.5), line('dash', boss.position, headingBetween(boss.position, player), 22, 2.6)],
  ],
}
