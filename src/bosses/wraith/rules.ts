import { headingBetween } from '../../world/maths'
import { bearing, circle, line, move, onward, ring, starburst } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const eye = 4.2
const harvestReach = 11.5
const circlingDistance = 12
const circlingPace = 0.5
const fastestStep = 2.2

export const wraith: Boss = {
  description: 'Two of them take turns to rush across you, scatter shots and send their scythes round you: one twin cuts the ring, the other cuts the middle. When the pair has lost half its health they never leave your sides, one always opposite the other.',
  health: 9800, touchDamage: 16, strikeDamage: 22, radius: 1.5, hop: 0.7, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 2, turns: true,
  phrases: [
    move('rush', (boss, player, _, __, { arena }) => {
      const from = nextDashFrom(boss, arena)
      return [line('dash', from, headingBetween(from, player), 26, 2.6)]
    }),
    move('harvest', (boss, _, note, __, { target }) => [note % 2 === (boss.isBelowHalf ? 1 : 0) ? ring(target, eye, harvestReach) : circle('slam', target, eye + 0.3)]),
    move('scatter', (boss, player, note, _, { arena }) => {
      const from = nextDashFrom(boss, arena)
      return [...starburst(from, 6, note * 0.5), line('dash', from, headingBetween(from, player), 22, 2.6)]
    }),
  ],
  step: ({ isBelowHalf, position, age, kind }, player, stride, { others }) => {
    if (!isBelowHalf) return null
    const twins = others.filter((other) => other.kind === kind)
    const side = twins.findIndex((twin) => twin.position === position)
    const goal = onward(player, age * circlingPace + side * Math.PI, circlingDistance)
    const length = Math.min(stride * fastestStep, Math.hypot(goal.x - position.x, goal.z - position.z))
    const way = bearing(position, goal)
    return { x: Math.sin(way) * length, z: Math.cos(way) * length }
  },
}
