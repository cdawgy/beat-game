import { clamp, headingBetween } from '../../world/maths'
import { bearing, circle, line, move, nearby, onward, riding, starburst, turned, wedge } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const laneWidth = 10
const shortestFlight = 24
const roomAtWall = 5
const landingRadius = 6.5
const sweepStep = 0.36
const sweepSpread = 0.24

export const dragon: Boss = {
  description: 'Breathes a river of fire, rains it in circles and rings you with it. Then it climbs, and flies the whole length of its throne, setting light to the ground one wingbeat at a time. From half its health it never lands again, and its breath sweeps.',
  health: 22000, touchDamage: 16, strikeDamage: 20, radius: 3, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, turns: true, soars: true,
  phrases: [
    move('breath', (boss, player, note, notes, { aim }) => (boss.isBelowHalf ? [wedge(boss.position, aim + (note - (notes - 1) / 2) * sweepStep, sweepSpread, 30)] : [line('beam', boss.position, headingBetween(boss.position, player), 40, 5.5)])),
    move('rain', (_, player) => [circle('slam', player, 4), circle('slam', nearby(player, 10), 4), circle('slam', nearby(player, 10), 4), circle('slam', nearby(player, 14), 4)]),
    move('flight', (boss, _, note, notes, { aim, arena }) => {
      const length = clamp(wayToWall(boss.position, aim, arena.position, arena.radius - roomAtWall), shortestFlight / 2, arena.radius * 2)
      const stretch = length / notes
      const from = onward(boss.position, aim, stretch * note)
      const to = onward(from, aim, stretch)
      const lane = riding(line('beam', from, turned(aim), stretch, laneWidth), to)
      return note === notes - 1 ? [lane, circle('slam', to, landingRadius)] : [lane]
    }),
    move('ring', (boss, _, note) => starburst(boss.position, 14, note * 0.22)),
  ],
}

const wayToWall = (from: { x: number; z: number }, aim: number, centre: { x: number; z: number }, radius: number) => {
  const away = Math.hypot(centre.x - from.x, centre.z - from.z)
  const turn = bearing(from, centre) - aim
  const along = away * Math.cos(turn)
  const aside = away * Math.sin(turn)
  return along + Math.sqrt(Math.max(0, radius * radius - aside * aside))
}
