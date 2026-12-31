import type { ClimbPlan, Island } from '../../world/climb/climbMap'
import { clamp, distanceBetween, headingBetween, type Point } from '../../world/maths'
import { hashAt } from './random'
import type { Tile } from './tiles'

const shallowestHang = 1.6
const hangPerRing = 2.3
const laneHalfWidth = 6.5
const laneIntoIsland = 11
const laneStride = 50

type Path = { from: Island; to: Island }

const ringsFromEdge = (tiles: Tile[]) => {
  const rings = new Map<Tile, number>()
  let rim = tiles.filter((tile) => tile.kind !== 'deepWater' && tile.neighbours.some((other) => other.kind === 'deepWater'))
  rim.forEach((tile) => rings.set(tile, 0))
  for (let ring = 1; rim.length; ring++) {
    const inner: Tile[] = []
    for (const tile of rim) {
      for (const other of tile.neighbours) {
        if (other.kind === 'deepWater' || rings.has(other)) continue
        rings.set(other, ring)
        inner.push(other)
      }
    }
    rim = inner
  }
  return rings
}

const walkedAlong = ({ from, to }: Path, point: Point) => {
  const heading = headingBetween(from.centre, to.centre)
  return (point.x - from.centre.x) * heading.x + (point.z - from.centre.z) * heading.z
}

const isOnLane = (path: Path, point: Point) => {
  const { from, to } = path
  const heading = headingBetween(from.centre, to.centre)
  const walked = clamp(walkedAlong(path, point), 0, distanceBetween(from.centre, to.centre))
  const beside = distanceBetween(point, { x: from.centre.x + heading.x * walked, z: from.centre.z + heading.z * walked })
  return beside < laneHalfWidth && [from, to].every(({ centre, radius }) => distanceBetween(point, centre) > radius - laneIntoIsland)
}

export const climbTraitsOf = ({ islands, summit }: ClimbPlan, tiles: Tile[], deepestHang: number) => {
  const rings = ringsFromEdge(tiles)
  const paths: Path[] = islands.map((from, index) => ({ from, to: islands[index + 1] ?? summit }))
  return new Map(tiles.map((tile) => {
    const hang = Math.min(deepestHang, shallowestHang + (rings.get(tile) ?? 0) * hangPerRing * (0.65 + hashAt(tile.x, tile.z) * 0.7))
    const lane = paths.findIndex((path) => isOnLane(path, tile))
    return [tile, [hang, lane + 1, lane < 0 ? 0 : walkedAlong(paths[lane], tile) / laneStride]] as const
  }))
}
