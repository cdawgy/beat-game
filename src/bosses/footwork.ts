import { distanceBetween, headingBetween, type Point } from '../world/maths'

const slack = 1

export const toward = (from: Point, to: Point, mostLength: number): Point => {
  const heading = headingBetween(from, to)
  const length = Math.min(distanceBetween(from, to), mostLength)
  return { x: heading.x * length, z: heading.z * length }
}

export const hurryTo = (from: Point, player: Point, mostLength: number, comfortableDistance: number) => toward(from, player, Math.min(mostLength, Math.max(0, distanceBetween(from, player) - comfortableDistance - slack)))
