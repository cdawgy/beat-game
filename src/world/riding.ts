import { mapOf } from './mapOf'
import type { Battle, Enemy } from './state'
import type { Shape } from './strikeShapes'
import { keepOnLand } from './walking'

const barsBeforeFirstStop = 0.2
const bodyRadius = 1

export const planRide = (boss: Enemy, shapes: Shape[], hitBar: number) => {
  const points = shapes.flatMap(({ ride = [] }) => ride)
  if (!points.length) return
  const stops = boss.ride ?? [{ bar: hitBar - barsBeforeFirstStop, point: { ...boss.position } }]
  const { bar } = stops[stops.length - 1]
  boss.ride = [...stops, ...points.map((point, index) => ({ bar: bar + ((hitBar - bar) * (index + 1)) / points.length, point }))]
}

export const rideAlong = (battle: Battle, boss: Enemy, bar: number) => {
  const stops = boss.ride
  if (!stops) return false
  const next = stops.findIndex((stop) => stop.bar > bar)
  if (next === 0) return true
  const to = stops[next < 0 ? stops.length - 1 : next]
  const from = stops[next < 0 ? stops.length - 1 : next - 1]
  const share = next < 0 ? 1 : (bar - from.bar) / (to.bar - from.bar)
  boss.position = { x: from.point.x + (to.point.x - from.point.x) * share, z: from.point.z + (to.point.z - from.point.z) * share }
  if (next >= 0) return true
  boss.ride = undefined
  boss.isAloft = false
  if (!battle.climb) keepOnLand(mapOf(battle), boss.position, bodyRadius)
  return true
}
