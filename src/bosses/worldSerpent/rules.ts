import { distanceBetween, headingBetween, type Point } from '../../world/maths'
import { arc, bearing, circle, line, move, nearby, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const bandSpread = 0.9
const bandHalfWidth = 2
const leastBandDistance = 5
const biteLength = 30
const biteWidth = 4

const fan = (from: Point, to: Point, count: number, spread: number) => {
  const facing = bearing(from, to)
  return Array.from({ length: count }, (_, ray) => line('beam', from, turned(facing + (ray - (count - 1) / 2) * spread), 30, 1.8))
}

export const worldSerpent: Boss = {
  description: 'The head itself, risen from the ground. Fans of beams, venom underfoot, a starburst from its crown, and a length of its back that rises under you along the turning floor. At half its health its horns break off and its head strikes.',
  health: 24000, touchDamage: 30, strikeDamage: 38, radius: 3, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 12, mostAtOnce: 1, turns: true,
  phrases: [
    move('fans', (boss, player, note) => fan(boss.position, player, note % 2 ? 2 : 5, note % 2 ? 0.84 : 0.42)),
    move('venom', (boss, player) => [circle('slam', player, 3.6), circle('slam', nearby(player, 11), 3.6), ...fan(boss.position, player, 2, 0.7)]),
    move('crownBurst', (boss, player, note) => {
      if (!boss.isBelowHalf) return starburst(boss.position, 10, note * 0.22)
      return note % 2 ? [circle('slam', player, 3.2)] : [line('beam', boss.position, headingBetween(boss.position, player), biteLength, biteWidth)]
    }),
    move('backRises', (_, player, __, ___, { arena }) => {
      const distance = Math.max(leastBandDistance, distanceBetween(arena.position, player))
      return [arc(arena.position, bearing(arena.position, player), bandSpread, distance - bandHalfWidth, distance + bandHalfWidth)]
    }),
  ],
}
