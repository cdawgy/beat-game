import { distanceBetween, headingBetween, type Point } from '../../world/maths'
import { bearing, circle, line, move, onward, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { wellInside } from '../footwork'

const steps = [6, 11, 16]
const humSpots = 5
const triadWidth = 2.2
const loneReach = 20
const circlingDistance = 10
const circlingPace = 0.1
const apart = 2.09
const roomAtWall = 3

const chorusOf = new WeakMap<Enemy, Enemy[]>()

const nextStone = (stone: Enemy) => {
  const singing = (chorusOf.get(stone) ?? []).filter((each) => each === stone || each.health > 0)
  return singing.length > 1 ? singing[(singing.indexOf(stone) + 1) % singing.length] : undefined
}

const isSingingTriad = (chorus: Enemy[]) => {
  const attacks = chorus.flatMap(({ attack }) => attack ?? [])
  const latest = Math.max(...attacks.map(({ startBar }) => startBar))
  return attacks.some(({ move, startBar }) => move === 'triad' && startBar === latest)
}

const sungFrom = (stone: Enemy, player: Point) => {
  const next = nextStone(stone)
  const to = next?.position ?? player
  return line('beam', stone.position, headingBetween(stone.position, to), next ? distanceBetween(stone.position, to) : loneReach, triadWidth)
}

export const stoneChorus: Boss = {
  description: 'Three singing stones that take turns. Each sings to the next, and their notes draw a triangle. At half their health their caps break off and they stand round you.',
  health: 355, touchDamage: 12, strikeDamage: 18, radius: 1.5, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 3, turns: true,
  phrases: [
    move('triad', (boss, player) => [sungFrom(boss, player)]),
    move('canon', (_, player) => [circle('slam', player, 3.2)]),
    move('steps', (boss, player, note) => [circle('slam', onward(boss.position, bearing(boss.position, player), steps[note % steps.length]), 3)]),
    move('hum', (boss, _, note) => Array.from({ length: humSpots }, (_, spot) => {
      const out = turned((spot / humSpots) * Math.PI * 2 + note * 0.6)
      return circle('slam', { x: boss.position.x + out.x * 6, z: boss.position.z + out.z * 6 }, 3)
    })),
  ],
  step: (stone, player, stride, { arena, others }) => {
    const chorus = others.filter(({ kind }) => kind === stone.kind)
    chorusOf.set(stone, chorus)
    if (isSingingTriad(chorus)) return { x: 0, z: 0 }
    if (!stone.isBelowHalf) return null
    const goal = wellInside(onward(player, stone.age * circlingPace + chorus.indexOf(stone) * apart, circlingDistance), arena, roomAtWall)
    const length = Math.min(stride, distanceBetween(stone.position, goal))
    const way = headingBetween(stone.position, goal)
    return { x: way.x * length, z: way.z * length }
  },
}
