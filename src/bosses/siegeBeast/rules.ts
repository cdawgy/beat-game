import { clamp, distanceBetween, headingBetween, type Point } from '../../world/maths'
import type { Enemy } from '../../world/state'
import { bearing, circle, line, move, nearby, onward, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const beamLength = 14
const weightLength = 9
const clodReach = 7
const clodFan = 1.2

const clod = (boss: Enemy, at: Point) => onward(boss.position, bearing(boss.position, at), clamp(distanceBetween(boss.position, at), 0, clodReach))
const besideClod = (boss: Enemy, at: Point, side: number) => onward(boss.position, bearing(boss.position, at) + side * clodFan, clodReach)

export const siegeBeast: Boss = {
  description: 'A war boar with a trebuchet on its back. It lobs stones near you, swings its beam in front and its weight behind, then charges. At half its health the arm snaps off and it throws clods with its tusks.',
  health: 1100, touchDamage: 15, strikeDamage: 22, radius: 2, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('lob', (boss, player, _, __, { roll }) => (boss.isBelowHalf
      ? [circle('slam', clod(boss, player), 3.4), circle('slam', besideClod(boss, player, roll < 0.5 ? -1 : 1), 3)]
      : [circle('slam', player, 3.4), circle('slam', nearby(player, 7), 3)])),
    move('beamAndWeight', (boss, _, note, __, { aim }) => [note === 0
      ? line('beam', boss.position, turned(aim), beamLength, 3.5)
      : line('beam', boss.position, turned(aim + Math.PI), weightLength, 4.5)]),
    move('stoneThenCharge', (boss, player, note, notes, start) => {
      const from = nextDashFrom(boss, start)
      return note === notes - 1 ? [line('dash', from, headingBetween(from, player), 24, 3)] : [circle('slam', player, 3.6)]
    }),
    move('volley', (boss, player, note) => [-1, 0, 1].map((side) => {
      if (!boss.isBelowHalf) return circle('slam', { x: player.x + side * 7, z: player.z + (note ? side * 3 : 0) }, 3)
      return circle('slam', side ? besideClod(boss, player, side) : clod(boss, player), 3)
    })),
  ],
}
