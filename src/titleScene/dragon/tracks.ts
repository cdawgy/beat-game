import { Vector3 } from 'three'
import { clamp } from './vectors'

export type Key = [bar: number, value: number]

const segmentAt = (bars: number[], bar: number) => {
  let index = 0
  while (index < bars.length - 2 && bar >= bars[index + 1]) index++
  return index
}

export const track = (...keys: Key[]) => {
  const bars = keys.map(([bar]) => bar)
  return (bar: number) => {
    if (keys.length === 1) return keys[0][1]
    const index = segmentAt(bars, bar)
    const [from, start] = keys[index]
    const [until, end] = keys[index + 1]
    const share = clamp((bar - from) / (until - from), 0, 1)
    return start + (end - start) * share * share * (3 - 2 * share)
  }
}

export const steadyTrack = (...keys: Key[]) => {
  const bars = keys.map(([bar]) => bar)
  return (bar: number) => {
    const index = segmentAt(bars, bar)
    const [from, start] = keys[index]
    const [until, end] = keys[index + 1]
    return start + ((end - start) * (bar - from)) / (until - from)
  }
}

export type Waypoint = { bar: number; place: Vector3; velocity?: Vector3 }

export const flightPath = (waypoints: Waypoint[], loopBars: number) => {
  const bars = waypoints.map(({ bar }) => bar)
  const count = waypoints.length - 1
  const slope = (index: number) =>
    waypoints[index + 1].place.clone().sub(waypoints[index].place).divideScalar(waypoints[index + 1].bar - waypoints[index].bar)
  const velocities = waypoints.map(({ velocity }, index) => {
    if (velocity) return velocity
    const before = slope(index === 0 ? count - 1 : index - 1)
    const after = slope(index === count ? 0 : index)
    return before.add(after).multiplyScalar(0.5)
  })
  return (anyBar: number, into: Vector3) => {
    const bar = ((anyBar % loopBars) + loopBars) % loopBars
    const index = segmentAt(bars, bar)
    const span = bars[index + 1] - bars[index]
    const share = clamp((bar - bars[index]) / span, 0, 1)
    const square = share * share
    const cube = square * share
    return into
      .set(0, 0, 0)
      .addScaledVector(waypoints[index].place, 2 * cube - 3 * square + 1)
      .addScaledVector(velocities[index], (cube - 2 * square + share) * span)
      .addScaledVector(waypoints[index + 1].place, 3 * square - 2 * cube)
      .addScaledVector(velocities[index + 1], (cube - square) * span)
  }
}
