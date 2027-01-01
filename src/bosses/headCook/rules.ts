import { aimed, bearing, circle, move, onward } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { wellInside } from '../footwork'

const bounceLength = 6.5
const bounceRadius = 4
const roomAtWall = 3

const dumpling = move('dumpling', (boss, player, _, __, { before, arena }) => {
  const from = before[0]?.centre ?? boss.position
  return [circle('slam', wellInside(onward(from, bearing(from, player), bounceLength), arena, roomAtWall), bounceRadius)]
})

export const headCook: Boss = {
  description: 'Stirs a ring of splashes around himself, serves you one after another and lobs a dumpling that bounces after you, once on every note. At half his health the cauldron slides down over his eyes and he boils over.',
  health: 12500, touchDamage: 18, strikeDamage: 26, radius: 2.4, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 4, mostAtOnce: 1, turns: true,
  phrases: [
    move('stir', (boss, _, note) => [circle('slam', onward(boss.position, Math.PI - note * 1.26, 9), 4.5)]),
    dumpling,
    move('serve', (_, player) => [circle('slam', player, 3.5)]),
  ],
  belowHalf: [
    move('boilOver', (boss, player, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 13)] : [-0.2, 0.2].map((aside) => aimed('shot', boss.position, player, 26, 0.8, aside)))),
    dumpling,
  ],
}
