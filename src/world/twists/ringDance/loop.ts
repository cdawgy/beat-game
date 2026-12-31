import { distanceBetween, type Point } from '../../maths'
import type { Dancer } from './state'

export const shortestRing = 5
const leastArea = 10

export const loopOf = (hero: Point, line: Dancer[], size: number): Point[] => [{ ...hero }, ...line.slice(0, size).map(({ position }) => ({ ...position }))]

export const areaOf = (points: Point[]) =>
  Math.abs(points.reduce((total, { x, z }, index) => {
    const next = points[(index + 1) % points.length]
    return total + x * next.z - next.x * z
  }, 0)) / 2

export const isWithin = (points: Point[], { x, z }: Point) => {
  let isInside = false
  for (let index = 0, last = points.length - 1; index < points.length; last = index++) {
    const a = points[index]
    const b = points[last]
    if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) isInside = !isInside
  }
  return isInside
}

const distanceToSide = ({ x, z }: Point, from: Point, to: Point) => {
  const alongX = to.x - from.x
  const alongZ = to.z - from.z
  const share = Math.min(1, Math.max(0, ((x - from.x) * alongX + (z - from.z) * alongZ) / (alongX * alongX + alongZ * alongZ || 1)))
  return Math.hypot(x - from.x - alongX * share, z - from.z - alongZ * share)
}

export const isCaughtBy = (points: Point[], point: Point, reach: number) =>
  isWithin(points, point) || points.some((from, index) => distanceToSide(point, from, points[(index + 1) % points.length]) <= reach)

const enclosedArea = (hero: Point, line: Dancer[], size: number) => {
  let total = 0
  let from = hero
  for (let index = 0; index < size; index++) {
    const next = line[index].position
    total += from.x * next.z - next.x * from.z
    from = next
  }
  return Math.abs(total + from.x * hero.z - hero.x * from.z) / 2
}

export const closingSize = (hero: Point, line: Dancer[], reach: number) => {
  for (let size = line.length; size >= shortestRing; size--) {
    if (distanceBetween(hero, line[size - 1].position) <= reach && enclosedArea(hero, line, size) >= leastArea) return size
  }
  return 0
}
