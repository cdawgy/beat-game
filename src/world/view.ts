import type { Point } from './maths'

const furthestNorth = 26
const furthestSouth = 14
const halfWidthAtPlayer = 26
const wideningPerUnitNorth = 0.44

export const isInView = (player: Point, { x, z }: Point, margin: number) => {
  const south = z - player.z
  if (south < -furthestNorth - margin || south > furthestSouth + margin) return false
  return Math.abs(x - player.x) < halfWidthAtPlayer - south * wideningPerUnitNorth + margin
}
