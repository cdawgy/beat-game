import { circle, move, nearby, riding, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { wellInside } from '../footwork'

const lampRoom = 2.6
const biteRoom = 6.5
const roomAtWall = 3

export const lampEater: Boss = {
  description: 'A wide mouth on thin legs. It stamps on the light and spits it back out, and it sets its little lamp down in the dark to bite whatever comes to it. At half its health the lamp breaks off, and it swallows the light.',
  health: 1100, touchDamage: 17, strikeDamage: 25, radius: 1.8, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, turns: true,
  phrases: [
    move('stamp', (_, player) => [circle('slam', player, 3.4)]),
    move('spit', (boss, _, note) => starburst(boss.position, 8, note * 0.39)),
    move('gulp', (boss, player) => [circle('slam', boss.position, 4.5), circle('slam', nearby(player, 7), 3)]),
    move('lure', (_, __, note, ___, { target, arena }) => {
      const lamp = wellInside(target, arena, roomAtWall)
      return [note ? riding(circle('leap', lamp, biteRoom), lamp) : circle('slam', lamp, lampRoom)]
    }),
  ],
}
