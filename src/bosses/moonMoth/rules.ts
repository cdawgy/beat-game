import { distanceBetween, headingBetween } from '../../world/maths'
import { allBut, bearing, circle, line, move, nearby, onward, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom, toward } from '../footwork'

const moonlightRoom = 4.4
const moonlightStep = 3
const darkness = 21
const roomAtWall = 8
const comfortableDistance = 9
const dartingDistance = 10.5
const dartSeconds = 1.1
const dartAngle = 1.1
const fastestDart = 1.7

export const moonMoth: Boss = {
  description: 'Shakes spirals of dust from its wings, sends pale moths ahead and sweeps through them. Then it spreads its wings across the moon, and only one spot of moonlight is safe. Follow it. From half its health every eye on its wings is open, and it darts from side to side.',
  health: 17500, touchDamage: 18, strikeDamage: 23, radius: 2, hop: 0.75, shoveability: 0, worth: 0, comfortableDistance, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('spiral', (boss, _, note) => starburst(boss.position, 10, note * 0.24)),
    move('moonlight', (_, __, note, ___, { target, roll, arena }) => {
      const isNearRim = distanceBetween(target, arena.position) > arena.radius - roomAtWall
      const first = isNearRim ? onward(target, bearing(target, arena.position), moonlightStep) : target
      const way = bearing(first, arena.position) + (roll - 0.5) * 1.6
      return [allBut(onward(first, way, moonlightStep * (note + 0.5)), moonlightRoom, first, darkness)]
    }),
    move('sweep', (boss, player, note, _, { arena }) => {
      if (note % 2) return [circle('slam', nearby(player, 6), 3.2), circle('slam', nearby(player, 10), 3.2)]
      const from = nextDashFrom(boss, arena)
      return [line('dash', from, headingBetween(from, player), 24, 3)]
    }),
    move('twinSpiral', (boss, _, note) => [...starburst(boss.position, 6, note * 0.3), ...starburst(boss.position, 6, -note * 0.3)]),
  ],
  guards: { kind: 'drifter', count: 3 },
  step: ({ isBelowHalf, position, age }, player, stride) => {
    if (!isBelowHalf) return null
    const side = Math.floor(age / dartSeconds) % 2 ? dartAngle : -dartAngle
    return toward(position, onward(player, bearing(player, position) + side, dartingDistance), stride * fastestDart)
  },
}
