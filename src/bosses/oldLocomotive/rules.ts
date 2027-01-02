import { distanceBetween, headingBetween, type Point } from '../../world/maths'
import type { Landmark } from '../../world/realmMap'
import { allBut, bearing, circle, line, move, onward, turned, type Shape } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const chargeLength = 16
const runeSpacing = 9
const rows = [-1.5, -0.5, 0.5, 1.5].map((row) => row * runeSpacing)
const onRowAlready = 2
const backing = 2
const roomAtWall = 2
const shortRun = 8
const smokeHollow = 3
const smokeReach = 9
const slamRadius = 3.2

const charges = new WeakMap<object, number>()

const dashTo = (from: Point, to: Point, width: number): Shape => line('dash', from, headingBetween(from, to), distanceBetween(from, to), width)

const rowEnd = (arena: Landmark, side: number, z: number): Point => {
  const deep = z - arena.position.z
  const most = arena.radius - roomAtWall
  return { x: arena.position.x + side * Math.sqrt(Math.max(0, most * most - deep * deep)), z }
}

const ontoRow = (from: Point, target: Point, arena: Landmark) => {
  const row = rows.map((offset) => arena.position.z + offset).reduce((best, z) => (Math.abs(z - target.z) < Math.abs(best - target.z) ? z : best))
  if (Math.abs(row - from.z) >= onRowAlready) return dashTo(from, wellInside({ x: from.x, z: row }, arena, roomAtWall), 4.5)
  const away = target.x > from.x ? -1 : 1
  return dashTo(from, wellInside({ x: from.x + away * backing, z: row }, arena, roomAtWall), 4.5)
}

const alongRow = (from: Point, player: Point, arena: Landmark) => {
  const side = player.x < from.x ? -1 : 1
  const ahead = rowEnd(arena, side, from.z)
  return dashTo(from, Math.abs(ahead.x - from.x) < shortRun ? rowEnd(arena, -side, from.z) : ahead, 5)
}

const sideways = (from: Point, angle: number, length: number, width: number) => [-1, 1].map((side) => line('beam', from, turned(angle + side * (Math.PI / 2)), length, width))

const smoke = (from: Point) => allBut(from, smokeHollow, from, smokeReach)

export const oldLocomotive: Boss = {
  description: 'A dwarf-faced engine that has left its rails. It backs onto the row of runes you stand in and runs it to the wall, charges in straight lines and lets off steam to both sides. At half its health the chimney snaps off and the steam leaves only one way out.',
  health: 1100, touchDamage: 15, strikeDamage: 15, radius: 2.4, hop: 0.2, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('shunt', (boss, player, _, __, start) => {
      const from = nextDashFrom(boss, start)
      return [start.before.length ? alongRow(from, player, start.arena) : ontoRow(from, start.target, start.arena)]
    }),
    move('chargeAndSteam', (boss, player, _, __, start) => {
      const from = nextDashFrom(boss, start)
      if (!start.before.length) {
        const dash = dashTo(from, wellInside(onward(from, bearing(from, player), chargeLength), start.arena, roomAtWall), 4)
        charges.set(boss, Math.atan2(dash.heading.x, dash.heading.z))
        return [dash]
      }
      return boss.isBelowHalf ? [smoke(from)] : sideways(from, charges.get(boss) ?? bearing(from, player), 11, 3)
    }),
    move('steam', (boss, player, note) => {
      const angle = bearing(boss.position, player)
      const from = onward(boss.position, angle, 3 + (note % 2) * 6)
      return boss.isBelowHalf ? [smoke(from)] : sideways(from, angle, 14, 3.4)
    }),
    move('cinders', (_, player, note, __, { roll }) => {
      const lean = (roll + note * 0.3) * Math.PI * 2
      return [circle('slam', player, slamRadius), ...[0, 1].map((side) => circle('slam', onward(player, lean + side * Math.PI * 0.8, 7 + side * 1.5), slamRadius))]
    }),
  ],
}
