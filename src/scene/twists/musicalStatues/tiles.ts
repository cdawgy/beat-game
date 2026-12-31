import type { Wall } from '../../../world/twists/musicalStatues/walls'

const tileLength = 4.25

export type Tile = { x: number; z: number; sizeX: number; sizeZ: number; isEnd: boolean }

export const tilesOf = ({ x, z, halfX, halfZ }: Wall): Tile[] => {
  const isAlongX = halfX > halfZ
  const length = (isAlongX ? halfX : halfZ) * 2
  const count = Math.max(1, Math.round(length / tileLength))
  const step = length / count
  return Array.from({ length: count }, (_, index) => {
    const offset = (index + 0.5) * step - length / 2
    const isEnd = index === 0 || index === count - 1
    return isAlongX ? { x: x + offset, z, sizeX: step, sizeZ: halfZ * 2, isEnd } : { x, z: z + offset, sizeX: halfX * 2, sizeZ: step, isEnd }
  })
}
