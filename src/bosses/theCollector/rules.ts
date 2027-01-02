import { aimed, circle, move, onward, squaresNear, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const panAway = 7.5
const panRadius = 6
const onTheLine = 0.5

export const theCollector: Boss = {
  description: 'Weighs you with long beams, audits the floor square by square, stamps you and tips his scales to the side you stand on. At half his health a pan breaks off, the songs roll out, and he comes to take them.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 2.4, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, turns: true,
  phrases: [
    move('ledgerLines', (boss, player, note) => [aimed('beam', boss.position, player, 38, 3, note % 2 ? -0.35 : 0.35)]),
    move('audit', (_, player, note) => squaresNear(player, 9, 20, note % 2).map((centre) => circle('slam', centre, 4))),
    move('stamp', (boss, player, note, notes) => [circle('slam', player, 4), ...(note === notes - 1 ? [circle('slam', boss.position, 12)] : [])]),
    move('scales', (_, player, note, notes, { aim, target, roll }) => {
      if (note === notes - 1) return [circle('slam', target, 4)]
      const across = (player.x - target.x) * Math.cos(aim) - (player.z - target.z) * Math.sin(aim)
      const side = note && Math.abs(across) > onTheLine ? Math.sign(across) : roll < 0.5 ? -1 : 1
      return [circle('slam', onward(target, aim + (side * Math.PI) / 2, panAway), panRadius)]
    }),
  ],
  belowHalf: [
    move('confiscate', (boss, player, note, _, start) => {
      const from = nextDashFrom(boss, start)
      return note % 2 ? starburst(from, 9, 0) : [aimed('dash', from, player, 36, 4)]
    }),
  ],
}
