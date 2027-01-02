import { allBut, bearing, circle, move, onward } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { toward } from '../footwork'

const stillness = 2.5
const hushReach = 7
const singingDistance = 5
const driftingPace = 0.7

const petals = (around: Point, count: number, reach: number, radius: number, turn: number) =>
  Array.from({ length: count }, (_, index) => circle('slam', onward(around, (index / count) * Math.PI * 2 + turn, reach), radius))

const sungAround = (boss: Enemy, player: Point) => (boss.isBelowHalf ? boss.position : player)

export const theLullaby: Boss = {
  description: 'A soft moth of a mother with her eyes shut. Her circles open like petals all round you, and when she hushes, only lying still will spare you. At half her health what she was rocking falls, and she sings round herself.',
  health: 7000, touchDamage: 21, strikeDamage: 29, radius: 2, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('petals', (boss, player, note) => (note % 2 ? [circle('slam', player, 3.2)] : petals(sungAround(boss, player), 6, 7, 3, 0.3 + note * 0.26))),
    move('threePetals', (boss, player, note) => petals(sungAround(boss, player), 3, 5.5, 3, note * 1.05)),
    move('cradle', (boss, player, note) => (note === 0 ? [circle('slam', player, 3.4), ...petals(player, 3, 9, 3.2, 0.9)] : petals(boss.position, 5, 7, 3, note * 0.6))),
    move('hush', (_, player) => [allBut(player, stillness, player, hushReach)]),
  ],
  step: ({ isBelowHalf, position }, player, stride) => (isBelowHalf ? toward(position, onward(player, bearing(player, position), singingDistance), stride * driftingPace) : null),
}
