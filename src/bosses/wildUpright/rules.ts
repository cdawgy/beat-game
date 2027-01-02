import { aimed, bearing, circle, line, move, onward, riding, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const laneWidth = 4.5
const laneLength = 16
const roomForLanes = 12

export const slideWay = (roll: number) => (roll < 0.5 ? -1 : 1)

export const wildUpright: Boss = {
  description: 'Thumps left and right of you, runs up the keys and slides sideways across you, biting the ground before them. At half its health its lid flies off and it comes off the rails.',
  health: 8000, touchDamage: 10, strikeDamage: 19, radius: 2.4, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1, turns: true,
  phrases: [
    move('leftHand', (boss, player, note) => [circle('slam', onward(player, bearing(boss.position, player) + (note % 2 ? -1 : 1) * (Math.PI / 2), 5), 4.5)]),
    move('run', (boss, player, note) => [aimed('beam', boss.position, player, 30, 2, -0.6 + 0.3 * note)]),
    move('glissando', (boss, _, note, notes, { aim, roll, arena, before }) => {
      const across = aim + (slideWay(roll) * Math.PI) / 2
      const from = before[0] ? onward(before[0].centre, across, laneWidth) : onward(wellInside(boss.position, arena, roomForLanes), across, laneWidth * (note - (notes - 1) / 2))
      return [riding(line('beam', from, turned(aim), laneLength, laneWidth), from)]
    }),
  ],
  belowHalf: [
    move('offTheRails', (boss, player, note, _, start) => {
      const from = nextDashFrom(boss, start)
      return [note % 2 ? circle('slam', from, 5) : aimed('dash', from, player, 36, 5)]
    }),
  ],
}
