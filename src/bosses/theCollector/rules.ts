import { aimed, circle, starburst, squaresNear } from '../../world/strikeShapes'
import type { Boss } from '../boss'

export const theCollector: Boss = {
  description: 'Weighs you with long beams, audits the floor square by square, stamps you and takes what is his.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 2.4, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1,
  phrases: [
    (boss, player, note) => [aimed('beam', boss.position, player, 38, 3, note % 2 ? -0.35 : 0.35)],
    (_, player, note) => squaresNear(player, 9, 20, note % 2).map((centre) => circle('slam', centre, 4)),
    (boss, player, note, notes) => [circle('slam', player, 4), ...(note === notes - 1 ? [circle('slam', boss.position, 12)] : [])],
  ],
  belowHalf: [
    (boss, player, note) => (note % 2 ? starburst(boss.position, 9, 0) : [aimed('dash', boss.position, player, 36, 4)]),
  ],
}
