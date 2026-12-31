import type { Point } from '../maths'

export const bandWidth = 16
const bendReach = 6
const bendLength = 40

export const bendAt = (x: number) => Math.sin(x / bendLength) * bendReach

export const bandAt = ({ x, z }: Point) => Math.floor((z + bendAt(x)) / bandWidth)

export const sideOfBand = (band: number) => (band % 2 === 0 ? 1 : -1)

export const alongBandsAt = (x: number): Point => {
  const slope = -(Math.cos(x / bendLength) * bendReach) / bendLength
  const length = Math.hypot(1, slope)
  return { x: 1 / length, z: slope / length }
}
