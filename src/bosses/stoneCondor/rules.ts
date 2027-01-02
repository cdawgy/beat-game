import { aimed, circle, line, move, onward, riding, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { wellInside } from '../footwork'

const glideStep = 7
const feathers = { length: 11, width: 3, spread: 1 }
const hopRadius = 3.5
const roomAtWall = 8

export const stoneCondor: Boss = {
  description: 'Beats one stone wing and then the other, drops on your head and glides over you, its swept wings marking the ground. At half its health a wing cracks, and it hops where it glided.',
  health: 1700, touchDamage: 30, strikeDamage: 36, radius: 2, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('wingbeat', (boss, player, note) => [aimed('beam', boss.position, player, 26, 4, note % 2 ? 0.5 : -0.5)]),
    move('drop', (_, player, note, notes) => [note === notes - 1 ? circle('leap', player, 5) : circle('slam', player, 3)]),
    move('glide', (boss, _, __, ___, { aim, before, arena }) => {
      const to = wellInside(onward(before[0]?.centre ?? boss.position, aim, glideStep), arena, roomAtWall)
      if (boss.isBelowHalf) return [circle('leap', to, hopRadius)]
      const [left, right] = [-1, 1].map((side) => line('beam', to, turned(aim + Math.PI + side * feathers.spread), feathers.length, feathers.width))
      return [riding(left, to), right]
    }),
  ],
}
