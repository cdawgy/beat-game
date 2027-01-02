import { aimed, circle, move, onward, riding } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { wellInside } from '../footwork'

const kick = 4
const roomAtWall = 3

export const cannonRooster: Boss = {
  description: 'Fires broadsides with gaps to stand in, struts a ring around you and turns his back to fire his tail, every shot kicking him a step away. At half his health his big barrel bursts off, and the rest fires confetti.',
  health: 12500, touchDamage: 18, strikeDamage: 22, radius: 2.2, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, turns: true,
  phrases: [
    move('broadside', (boss, player, note) => [-0.5, -0.25, 0, 0.25, 0.5].map((aside) => aimed('shot', boss.position, player, 30, 0.8, aside + (note % 2 ? 0.125 : 0)))),
    move('strut', (_, player, note) => [circle('leap', onward(player, note * 1.26, 8), 4.5)]),
    move('recoil', (boss, _, __, ___, { aim, target, arena, before }) => {
      const from = before[0]?.ride?.[0] ?? boss.position
      return [riding(aimed('beam', from, target, 26, 3.5), wellInside(onward(from, aim + Math.PI, kick), arena, roomAtWall))]
    }),
  ],
  belowHalf: [
    move('confetti', (_, player) => Array.from({ length: 6 }, () => circle('slam', onward(player, Math.random() * Math.PI * 2, Math.sqrt(Math.random()) * 12), 2.6))),
  ],
}
