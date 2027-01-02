import { distanceBetween, headingBetween, type Point } from '../../world/maths'
import { bearing, circle, line, move, onward, starburst, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const roomAfterCharge = 2
const shortOfWall = 4
const shortestCharge = 4
const longestPay = 32
const stoneAside = 6
const walls = new WeakMap<Enemy, Point>()

const wayToWall = (from: Point, angle: number, centre: Point, radius: number) => {
  const away = distanceBetween(from, centre)
  const turn = bearing(from, centre) - angle
  const along = away * Math.cos(turn)
  const aside = away * Math.sin(turn)
  return along + Math.sqrt(Math.max(0, radius * radius - aside * aside))
}

const charge = (from: Point, angle: number, { position, radius }: { position: Point; radius: number }, short: number, most: number) =>
  Math.min(most, Math.max(shortestCharge, wayToWall(from, angle, position, radius - roomAfterCharge) - short))

export const tollBull: Boss = {
  description: 'Charges and stamps, scatters his coins in slow spokes and runs at the wall until his horns stick in it. At half his health a horn stays behind, and he stops short and stamps.',
  health: 3500, touchDamage: 18, strikeDamage: 26, radius: 2.4, hop: 0.4, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1, turns: true,
  phrases: [
    move('pay', (boss, player, note, _, start) => {
      const from = nextDashFrom(boss, start)
      if (note % 2) return [circle('slam', from, 6)]
      const heading = headingBetween(from, player)
      return [line('dash', from, heading, charge(from, bearing(from, player), start.arena, 0, longestPay), 4)]
    }),
    move('change', (boss, _, note, __, start) => starburst(nextDashFrom(boss, start), 8, note * 0.2)),
    move('hornsInTheWall', (boss, _, note, notes, start) => {
      const { target, arena, before } = start
      const wall = before.length ? walls.get(boss) : undefined
      if (!wall) {
        const from = nextDashFrom(boss, start)
        const angle = bearing(from, target)
        const length = charge(from, angle, arena, boss.isBelowHalf ? shortOfWall : 0, arena.radius * 2)
        walls.set(boss, onward(from, angle, length))
        return [line('dash', from, turned(angle), length, 5)]
      }
      if (note === notes - 1) return [circle('slam', wall, 6)]
      if (boss.isBelowHalf) return [circle('slam', wall, 5)]
      const out = Math.max(stoneAside, distanceBetween(arena.position, wall))
      const along = bearing(arena.position, wall) + ((note % 2 ? -1 : 1) * stoneAside) / out
      return [circle('slam', wellInside(onward(arena.position, along, out), arena, 1), 3)]
    }),
  ],
}
