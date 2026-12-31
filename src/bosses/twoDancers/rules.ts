import { headingBetween } from '../../world/maths'
import { circle, line, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const twoDancers: Boss = {
  description: 'A blade and a cape, always facing each other across you. Their rushes cross where you stand.',
  health: 1350, touchDamage: 17, strikeDamage: 25, radius: 1.4, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 2, opposes: true,
  phrases: [
    (boss, player) => [line('dash', boss.position, headingBetween(boss.position, player), 16, 2.4)],
    (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const facing = Math.atan2(heading.x, heading.z)
      return note % 2 ? [circle('slam', player, 3.6)] : [-0.45, 0.45].map((twist) => line('beam', boss.position, turned(facing + twist), 26, 1.6))
    },
    (boss, player, note) => [line('dash', boss.position, headingBetween(boss.position, player), 16, 2.4), ...starburst(boss.position, 6, note * 0.5)],
  ],
}
