import { circle, line, nearby, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const lich: Boss = {
  description: 'Fills the hall with soul bolts, bursts underfoot and fans of three beams.',
  health: 6800, touchDamage: 16, strikeDamage: 24, radius: 1.6, hop: 0.5, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1,
  phrases: [
    (boss, _, note) => starburst(boss.position, 9, note * 0.35),
    (_, player) => [circle('slam', player, 3.4), circle('slam', nearby(player, 8), 3.4)],
    (boss, player) => [-0.35, 0, 0.35].map((twist) => line('beam', boss.position, turned(Math.atan2(player.x - boss.position.x, player.z - boss.position.z) + twist), 26, 1.8)),
  ],
}
