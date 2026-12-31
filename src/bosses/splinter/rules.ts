import { circle, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const splinter: Boss = {
  description: 'A star of living glass. Its bursts turn as they come and grow more points, and between them a shard falls where you stand.',
  health: 2700, touchDamage: 17, strikeDamage: 25, radius: 1.8, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, flies: true,
  phrases: [
    (boss, _, note) => starburst(boss.position, 4, note * 0.4),
    (boss, player, note) => (note % 2 ? [circle('slam', player, 3.2)] : starburst(boss.position, 6, -note * 0.3)),
    (boss, _, note) => starburst(boss.position, 6, note * 0.24),
    (boss, player, note) => (note % 2 ? [circle('slam', player, 3.2)] : starburst(boss.position, 9, -note * 0.17)),
  ],
}
