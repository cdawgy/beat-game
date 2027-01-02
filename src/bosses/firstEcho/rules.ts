import { clamp, distanceBetween, headingBetween, type Point } from '../../world/maths'
import { circle, line, move, nearby, onward, turned, type PhraseStart } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const lastSeen = new WeakMap<Enemy, Point>()
const shortest = 3
const longest = 14
const farthest = 26
const dashWidth = 2.8
const huntingDistance = 4
const huntingStride = 2.4
const roomAtWall = 2

const remember = (boss: Enemy, player: Point) => {
  const before = lastSeen.get(boss) ?? player
  lastSeen.set(boss, { ...player })
  return before
}

const dashToward = (boss: Enemy, point: Point, start: PhraseStart, most: number) => {
  const from = nextDashFrom(boss, start)
  const length = clamp(distanceBetween(from, point), shortest, most)
  const way = Math.atan2(point.x - from.x, point.z - from.z)
  const end = wellInside(onward(from, way, length), start.arena, roomAtWall)
  return line('dash', from, headingBetween(from, end), distanceBetween(from, end), dashWidth)
}

const fan = (from: Point, player: Point, blades: number, spread: number, turn = 0) => {
  const aim = Math.atan2(player.x - from.x, player.z - from.z) + turn
  return Array.from({ length: blades }, (_, blade) => line('beam', from, turned(aim + (blade - (blades - 1) / 2) * spread), 28, 1.5))
}

export const firstEcho: Boss = {
  description: 'You, without a face, holding every weapon. It runs the way you ran, one note behind, fans its blades, then brings the floor down. At half its health the weapons fall from its back, and it stays on you.',
  health: 21500, touchDamage: 29, strikeDamage: 40, radius: 2.2, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('yourOwnPath', (boss, player, note, _, start) => {
      remember(boss, player)
      return [dashToward(boss, player, start, note === 0 ? farthest : longest)]
    }),
    move('everyBlade', (boss, player, note) => {
      remember(boss, player)
      return fan(boss.position, player, boss.isBelowHalf ? 3 : 7, 0.34, note % 2 === 0 ? 0 : 0.17)
    }),
    move('whereYouWere', (boss, player, note) => {
      const before = remember(boss, player)
      return [circle('slam', player, 3.6), circle('slam', before, 3.6), circle('slam', nearby(player, 9), 3.6), circle('slam', nearby(player, 13), 3.6), ...(note === 0 ? fan(boss.position, player, 2, 0.8) : [])]
    }),
    move('everything', (boss, player, note, _, start) => {
      const before = remember(boss, player)
      if (note % 3 === 0) return [dashToward(boss, before, start, farthest), circle('slam', player, 3.4)]
      if (note % 3 === 1) return fan(nextDashFrom(boss, start), player, boss.isBelowHalf ? 5 : 9, 0.3, note * 0.1)
      return Array.from({ length: 8 }, (_, spot) => {
        const out = turned((spot / 8) * Math.PI * 2 + note * 0.4)
        return circle('slam', { x: player.x + out.x * 8, z: player.z + out.z * 8 }, 3)
      })
    }),
  ],
  step: ({ isBelowHalf, position }, player, stride) => {
    if (!isBelowHalf) return null
    const length = Math.min(stride * huntingStride, Math.max(0, distanceBetween(position, player) - huntingDistance))
    const way = headingBetween(position, player)
    return { x: way.x * length, z: way.z * length }
  },
}
