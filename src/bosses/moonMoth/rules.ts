import { headingBetween } from '../../world/maths'
import { circle, line, nearby, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const moonMoth: Boss = {
  description: 'Shakes spirals of dust from its wings, sends pale moths ahead and sweeps through them.',
  health: 12500, touchDamage: 18, strikeDamage: 26, radius: 2, hop: 0.75, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, _, note) => starburst(boss.position, 10, note * 0.24),
    (boss, player, note) => (note % 2 ? [circle('slam', nearby(player, 6), 3.2), circle('slam', nearby(player, 10), 3.2)] : [line('dash', boss.position, headingBetween(boss.position, player), 24, 3)]),
    (boss, _, note) => [...starburst(boss.position, 6, note * 0.3), ...starburst(boss.position, 6, -note * 0.3)],
  ],
  guards: { kind: 'drifter', count: 3 },
}
