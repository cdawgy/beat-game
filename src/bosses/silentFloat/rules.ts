import { distanceBetween, type Point } from '../../world/maths'
import { aimed, bearing, circle, move, onward } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const radius = 3.2
const fromMiddle = 4 + radius
const beforeCorner = 14
const spacing = 5
const roomAtWall = 3
const parades = new WeakMap<Enemy, { from: Point; ahead: number; way: number }>()

type Parade = { from: Point; ahead: number; way: number }

const cornerOf = ({ from, ahead }: Parade) => onward(from, ahead, beforeCorner)

const streetAt = (parade: Parade, along: number, aside: number) => {
  const isPast = along > beforeCorner
  const heading = isPast ? parade.ahead + (parade.way * Math.PI) / 2 : parade.ahead
  const middle = isPast ? onward(cornerOf(parade), heading, along - beforeCorner) : onward(parade.from, heading, along)
  return onward(middle, heading + Math.PI / 2, aside)
}

const distanceToLeg = (point: Point, from: Point, angle: number, length: number) => {
  const along = (point.x - from.x) * Math.sin(angle) + (point.z - from.z) * Math.cos(angle)
  return distanceBetween(point, onward(from, angle, Math.min(length, Math.max(0, along))))
}

const isOffStreet = (parade: Parade, point: Point) =>
  Math.min(distanceToLeg(point, parade.from, parade.ahead, beforeCorner), distanceToLeg(point, cornerOf(parade), parade.ahead + (parade.way * Math.PI) / 2, Infinity)) > fromMiddle - 0.1

export const silentFloat: Boss = {
  description: 'Marches two rows of blows down a street that turns a corner, and throws streamers. At half its health its nails fly out, its mouth falls open and it runs away with itself.',
  health: 7000, touchDamage: 20, strikeDamage: 28, radius: 2.6, hop: 0.2, shoveability: 0, worth: 0, comfortableDistance: 11, mostAtOnce: 1, turns: true,
  phrases: [
    move('procession', (boss, _, note, __, { target, roll, arena, before }) => {
      const known = before.length ? parades.get(boss) : undefined
      const ahead = bearing(boss.position, target)
      const way = roll < 0.5 ? -1 : 1
      const leadsOut = distanceBetween(streetAt({ from: boss.position, ahead, way }, beforeCorner * 2, 0), arena.position) > arena.radius - roomAtWall
      const parade = known ?? { from: { ...boss.position }, ahead, way: leadsOut ? -way : way }
      parades.set(boss, parade)
      return [0, 1, 2]
        .flatMap((place) => [-fromMiddle, fromMiddle].map((aside) => streetAt(parade, (note + place) * spacing, aside)))
        .filter((point) => isOffStreet(parade, point))
        .map((point) => circle('slam', point, radius))
    }),
    move('streamers', (boss, player, note, _, start) => {
      const from = nextDashFrom(boss, start)
      return [-0.6, -0.3, 0, 0.3, 0.6].map((aside) => aimed('shot', from, player, 32, 0.8, aside + (note % 2 ? 0.15 : 0)))
    }),
  ],
  belowHalf: [
    move('runaway', (boss, player, note, notes, start) => {
      if (note !== notes - 1) return [circle('slam', player, 3)]
      return [aimed('dash', nextDashFrom(boss, start), player, 38, 7)]
    }),
  ],
  guards: { kind: 'footman', count: 3 },
}
