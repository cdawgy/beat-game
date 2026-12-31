import { aimed, circle, line, onward, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const witheredOne: Boss = {
  description: 'Turns its roots like spokes, drinks the ground around it and drops its dead branches on you.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 2.8, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1,
  phrases: [
    (boss, _, note) => Array.from({ length: 6 }, (_, root) => line('beam', boss.position, turned(root * 1.05 + note * 0.17), 38, 2.6)),
    (boss, player, note, notes) => (note === notes - 1 ? Array.from({ length: 10 }, (_, sip) => circle('slam', onward(boss.position, (sip / 10) * Math.PI * 2, 12), 3.5)) : [circle('slam', player, 4)]),
    (_, player) => {
      const angle = Math.random() * Math.PI * 2
      return [circle('slam', player, 5), circle('slam', onward(player, angle, 9), 5), circle('slam', onward(player, angle + Math.PI, 9), 5)]
    },
  ],
  belowHalf: [
    (boss, player, note) => (note === 0 || note === 3 ? [aimed('dash', boss.position, player, 26, 6)] : starburst(boss.position, 12, note * 0.26)),
  ],
}
