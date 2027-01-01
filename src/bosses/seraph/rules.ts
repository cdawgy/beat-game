import { distanceBetween } from '../../world/maths'
import { bearing, circle, line, move, nearby, onward, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const spokes = 5
const sweep = 0.26
const starReach = 17
const starWidth = 3.9
const starHeart = 7

export const starPoint = (centre: { x: number; z: number }, aim: number, point: number) => onward(centre, aim + Math.PI + (point * Math.PI * 2) / spokes, starReach)

export const seraph: Boss = {
  description: 'Rings of gold turning inside each other. Its beams sweep like the spokes of a wheel, and its five eyes fly to the rim and draw a star across the summit, one line for every note, before the heart of it burns. At half its health a ring breaks away and the wheel turns the other way.',
  health: 22000, touchDamage: 24, strikeDamage: 32, radius: 2.8, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('wheel', (boss, _, note) => Array.from({ length: spokes }, (_, spoke) => line('beam', boss.position, turned((spoke / spokes) * Math.PI * 2 + note * (boss.isBelowHalf ? -sweep : sweep)), 34, 2))),
    move('star', (_, __, note, notes, { aim, arena }) => {
      const from = starPoint(arena.position, aim, note * 2)
      const to = starPoint(arena.position, aim, note * 2 + 2)
      const side = line('beam', from, turned(bearing(from, to)), distanceBetween(from, to), starWidth)
      return note === notes - 1 ? [side, circle('slam', arena.position, starHeart)] : [side]
    }),
    move('judgement', (_, player) => [circle('slam', player, 3.8), circle('slam', nearby(player, 9), 3.8), circle('slam', nearby(player, 13), 3.8)]),
    move('halo', (boss, _, note) => starburst(boss.position, 14, note * 0.22)),
  ],
}
