import { distanceBetween, headingBetween, type Point } from '../world/maths'
import type { Landmark } from '../world/realmMap'
import type { Enemy } from '../world/state'

const slack = 1
const roomAfterDash = 2

export const toward = (from: Point, to: Point, mostLength: number): Point => {
  const heading = headingBetween(from, to)
  const length = Math.min(distanceBetween(from, to), mostLength)
  return { x: heading.x * length, z: heading.z * length }
}

export const hurryTo = (from: Point, player: Point, mostLength: number, comfortableDistance: number) => toward(from, player, Math.min(mostLength, Math.max(0, distanceBetween(from, player) - comfortableDistance - slack)))

export const wellInside = (point: Point, { position, radius }: Landmark, room: number): Point => {
  const away = distanceBetween(point, position)
  const most = radius - room
  if (away <= most) return { ...point }
  const heading = headingBetween(position, point)
  return { x: position.x + heading.x * most, z: position.z + heading.z * most }
}

export const nextDashFrom = ({ position, dash, attack }: Enemy, arena: Landmark): Point => {
  const called = attack?.notes.flatMap(({ shapes }) => shapes).filter(({ effect }) => effect === 'dash').at(-1)
  const [from, heading, length] = called ? [called.centre, called.heading, called.length] : dash ? [position, dash.heading, dash.distanceLeft] : [position, null, 0]
  return heading ? wellInside({ x: from.x + heading.x * length, z: from.z + heading.z * length }, arena, roomAfterDash) : position
}
