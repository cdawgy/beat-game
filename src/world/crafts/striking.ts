import { enemiesInArc, enemiesInCircle, enemiesInLine, strike } from '../combat'
import type { Battle, BattleEvents, Blast, Enemy, Sweep } from '../state'
import type { Point } from '../maths'
import { angleOf } from './targeting'

type Force = { damage: number; shove: number }

export const burst = (battle: Battle, { weapon, isEvolved, position, radius }: Blast, { damage, shove }: Force, events: BattleEvents) => {
  events.blasts.push({ weapon, isEvolved, position: { ...position }, radius })
  const caught = enemiesInCircle(battle, position, radius)
  caught.forEach((enemy) => strike(battle, enemy, position, damage, shove, events))
  return caught
}

export const sweep = (battle: Battle, shape: Sweep, { damage, shove }: Force, events: BattleEvents, alreadyStruck = new Set<Enemy>()) => {
  const { from, heading, length, halfWidth, halfAngle } = shape
  events.sweeps.push({ ...shape, from: { ...from } })
  const caught = (halfAngle ? enemiesInArc(battle, from, angleOf(heading), halfAngle, length) : enemiesInLine(battle, from, heading, length, halfWidth)).filter((enemy) => !alreadyStruck.has(enemy))
  for (const enemy of caught) {
    alreadyStruck.add(enemy)
    strike(battle, enemy, from, damage, shove, events)
  }
  return caught
}

export const strikeAround = (battle: Battle, centre: Enemy, from: Point, radius: number, { damage, shove }: Force, events: BattleEvents) => {
  for (const enemy of enemiesInCircle(battle, centre.position, radius)) if (enemy !== centre) strike(battle, enemy, from, damage, shove, events)
  strike(battle, centre, from, damage, shove, events)
}

export const strengthOfExtras = (extras: number) => 1 + extras * 0.5
