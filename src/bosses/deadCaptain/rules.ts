import { clamp, distanceBetween, headingBetween, type Point } from '../../world/maths'
import type { Enemy } from '../../world/state'
import { aimed, arc, bearing, circle, line, move, nearby, onward, riding, starburst, type PhraseStart } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { wellInside } from '../footwork'

const guns = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
const gunSpacing = 2.5
const gapWidth = 1
const shortestSide = 8
const longestSide = 16
const bend = 4
const halfLane = 2.5
const pointsPerPart = 3
const landing = 4.5
const roomAtWall = 3

type Swing = { centre: Point; radius: number; from: number; sweep: number; first: number; parts: number }

const swings = new WeakMap<Enemy, Swing>()

const planSwing = (boss: Enemy, { target, roll }: PhraseStart, first: number, parts: number): Swing => {
  const side = roll < 0.5 ? -1 : 1
  const reach = clamp(distanceBetween(boss.position, target), shortestSide, longestSide)
  const radius = reach ** 2 / (2 * bend)
  const halfSweep = Math.asin(Math.sqrt(reach ** 2 - bend ** 2) / radius)
  const apex = bearing(boss.position, target) - side * Math.asin(bend / reach) + (side * Math.PI) / 2
  return { centre: onward(target, apex + Math.PI, radius), radius, from: apex + side * halfSweep, sweep: -side * halfSweep * 2, first, parts }
}

const broadside = (from: Point, heading: Point, gap: number) =>
  guns
    .filter((gun) => Math.abs(gun - gap) > gapWidth)
    .map((gun) => line('shot', { x: from.x - heading.z * gun * gunSpacing, z: from.z + heading.x * gun * gunSpacing }, heading, 14, 1.1))

export const deadCaptain: Boss = {
  description: 'Half man, half figurehead. Swings across on a rope and cuts where he passes, fires broadsides with one gap in each row and leaps the rail at you. At half his health his peg leg snaps off, and he shoots instead of leaping.',
  health: 7000, touchDamage: 17, strikeDamage: 30, radius: 2.3, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 12, mostAtOnce: 1, turns: true,
  phrases: [
    move('swing', (boss, _, note, notes, start) => {
      if (!start.before.length || !swings.has(boss)) swings.set(boss, planSwing(boss, start, note, Math.max(1, notes - 1 - note)))
      const { centre, radius, from, sweep, first, parts } = swings.get(boss)!
      const at = (share: number) => wellInside(onward(centre, from + sweep * share, radius), start.arena, roomAtWall)
      if (note === notes - 1) return [circle('slam', at(1), landing)]
      const part = note - first
      const cut = arc(centre, from + (sweep * (part + 0.5)) / parts, Math.abs(sweep) / parts / 2, radius - halfLane, radius + halfLane)
      return [riding(cut, ...Array.from({ length: pointsPerPart }, (_, point) => at((part + (point + 1) / pointsPerPart) / parts)))]
    }),
    move('mortarAndLeap', (boss, player, note, notes) => {
      if (note < notes - 1) return [circle('slam', player, 3.4), circle('slam', nearby(player, 9), 3.4)]
      return [boss.isBelowHalf ? aimed('beam', boss.position, player, 24, 2) : circle('leap', player, 4.5)]
    }),
    move('flankBroadside', (boss, player, note) => {
      const heading = headingBetween(boss.position, player)
      const side = note % 2 ? 1 : -1
      const from = { x: player.x - heading.z * 14 * side, z: player.z + heading.x * 14 * side }
      return broadside(from, headingBetween(from, player), ((note * 2) % 5) - 2)
    }),
    move('powderBurst', (boss, _, note) => starburst(boss.position, 11, note * 0.29)),
  ],
}
