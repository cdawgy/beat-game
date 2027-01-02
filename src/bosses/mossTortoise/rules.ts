import { distanceBetween, headingBetween, type Point } from '../../world/maths'
import { aimed, bearing, circle, line, move, onward, riding, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const laneWidth = 6
const roomAtWall = 4
const shortestRoll = 6
const bounceLength = 18
const leastBounce = 0.55
const landingRadius = 6
const scrapeRadius = 6

const wayToWall = (from: Point, angle: number, centre: Point, radius: number) => {
  const away = distanceBetween(from, centre)
  const turn = bearing(from, centre) - angle
  const along = away * Math.cos(turn)
  const aside = away * Math.sin(turn)
  return along + Math.sqrt(Math.max(0, radius * radius - aside * aside))
}

const bouncedOff = (heading: Point, wall: Point, centre: Point, roll: number): Point => {
  const out = headingBetween(centre, wall)
  const into = Math.max(0, heading.x * out.x + heading.z * out.z)
  const back = Math.atan2(-heading.x, -heading.z)
  const turn = Math.atan2(heading.x - 2 * into * out.x, heading.z - 2 * into * out.z) - back
  const aside = Math.atan2(Math.sin(turn), Math.cos(turn))
  const side = Math.abs(aside) > 0.05 ? Math.sign(aside) : roll < 0.5 ? -1 : 1
  return turned(back + side * Math.max(leastBounce, Math.abs(aside)))
}

const lane = (from: Point, to: Point) => riding(line('beam', from, headingBetween(from, to), distanceBetween(from, to), laneWidth), to)

export const mossTortoise: Boss = {
  description: 'Drops one heavy beat, puffs village smoke across your way, and pulls in its head to roll at you and bounce off the wall. At half its health the village slides off its back, and it starts to charge.',
  health: 2700, touchDamage: 27, strikeDamage: 26, radius: 3, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 4, mostAtOnce: 1, turns: true,
  phrases: [
    move('oneDrop', (boss, player, note, notes) => [note === notes - 1 ? circle('slam', boss.position, 11) : circle('slam', player, 3.5)]),
    move('villageSmoke', (boss, player) => {
      const across = bearing(player, boss.position) + Math.PI / 2
      return [-7, 0, 7].map((aside) => circle('slam', onward(player, across, aside), 4))
    }),
    move('rollingHill', (boss, _, note, notes, { aim, before, arena, roll }) => {
      const rolled = before.find(({ effect }) => effect === 'beam')
      const from = rolled?.ride?.[0] ?? boss.position
      const isLast = note === notes - 1
      if (rolled && isLast && notes > 2) return [circle('slam', from, landingRadius)]
      const wall = arena.radius - roomAtWall
      const heading = !rolled ? turned(aim) : distanceBetween(from, arena.position) > wall - 0.5 ? bouncedOff(rolled.heading, from, arena.position, roll) : rolled.heading
      const length = rolled ? bounceLength / Math.max(1, notes - 2) : Math.max(shortestRoll, wayToWall(from, aim, arena.position, wall))
      const to = wellInside({ x: from.x + heading.x * length, z: from.z + heading.z * length }, arena, roomAtWall - 1)
      return isLast ? [lane(from, to), circle('slam', to, landingRadius)] : [lane(from, to)]
    }),
  ],
  belowHalf: [
    move('slowCharge', (boss, player, note, notes, start) => {
      const from = nextDashFrom(boss, start)
      return [note === notes - 1 ? aimed('dash', from, player, 30, 7) : circle('slam', from, scrapeRadius)]
    }),
  ],
}
