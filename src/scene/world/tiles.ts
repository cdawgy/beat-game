import { heightAt, kindAt } from '../../world/mapOf'
import { distanceBetween, type Point } from '../../world/maths'
import type { RealmMap, TerrainKind } from '../../world/realmMap'
import { looks } from '../looks'
import { boundsOf } from '../terrain/bounds'
import { deepSurface } from '../terrain/ground'
import { hashAt } from './random'

export const tileRadius = 1.25

const columnSpacing = Math.sqrt(3) * tileRadius
const rowSpacing = 1.5 * tileRadius
const bedDepth = 0.5
const slopeReach = 2.2
const viewSouth = [2.2, 4.4, 7, 10]
const closeBehind = 7
const sightSlope = 1.1
const leastRise = 2.4
const tallestShown = 9

export type Tile = Point & {
  kind: TerrainKind
  isArena: boolean
  height: number
  top: number
  slope: number
  hidesWalkable: boolean
  neighbours: Tile[]
}

export const isWaterKind = (kind: TerrainKind) => kind === 'deepWater' || kind === 'shallowWater'
export const isWalkableLand = (kind: TerrainKind) => kind === 'ground' || kind === 'hill'

export const arenaReachOf = (map: RealmMap) => map.arena.radius + looks[map.realm.id].arena.groundBeyondEdge

const lowestWalkableBehind = (map: RealmMap, { x, z }: Point) => {
  let cap = tallestShown
  let isClose = false
  for (const away of viewSouth) {
    const behind = { x, z: z - away }
    if (kindAt(map, behind) === 'mountain') continue
    cap = Math.min(cap, heightAt(map, behind) + Math.max(leastRise, away * sightSlope))
    isClose ||= away <= closeBehind
  }
  return { cap, isClose }
}

const tileAt = (map: RealmMap, point: Point): Tile => {
  const isArena = distanceBetween(point, map.arena.position) < arenaReachOf(map)
  const kind = isArena ? 'ground' : kindAt(map, point)
  const height = heightAt(map, point)
  const sunward = heightAt(map, { x: point.x - slopeReach, z: point.z + slopeReach })
  const slope = Math.max(-1, Math.min(1, height - sunward))
  const tile = { ...point, kind, isArena, height, top: height, slope, hidesWalkable: false, neighbours: [] }
  if (kind === 'shallowWater') return { ...tile, top: height - bedDepth }
  if (kind === 'deepWater') return { ...tile, top: deepSurface }
  if (kind !== 'mountain') return tile
  const { cap, isClose } = lowestWalkableBehind(map, point)
  const jag = hashAt(point.x, point.z)
  return { ...tile, top: Math.min(cap, height * 0.8 + jag * 1.7), hidesWalkable: isClose }
}

const neighbourSteps = (isOddRow: boolean) => {
  const east = isOddRow ? 1 : 0
  return [[1, 0], [east, 1], [east - 1, 1], [-1, 0], [east - 1, -1], [east, -1]]
}

export const layTiles = (map: RealmMap) => {
  const { west, east, north, south } = boundsOf(map)
  const firstRow = Math.floor(north / rowSpacing)
  const firstColumn = Math.floor(west / columnSpacing)
  const columns = Math.ceil(east / columnSpacing) - firstColumn + 1
  const rows = Math.ceil(south / rowSpacing) - firstRow + 1
  const tiles: Tile[] = []
  for (let row = 0; row < rows; row++) {
    const z = (firstRow + row) * rowSpacing
    const shift = Math.abs(firstRow + row) % 2 ? 0.5 : 0
    for (let column = 0; column < columns; column++) tiles.push(tileAt(map, { x: (firstColumn + column + shift) * columnSpacing, z }))
  }
  tiles.forEach((tile, index) => {
    const row = Math.floor(index / columns)
    const column = index % columns
    tile.neighbours = neighbourSteps(Math.abs(firstRow + row) % 2 === 1).map(([across, down]) => {
      const isInside = column + across >= 0 && column + across < columns && row + down >= 0 && row + down < rows
      return isInside ? tiles[index + across + down * columns] : tile
    })
  })
  return tiles
}

export const shareOfNeighbours = (tile: Tile, matches: (other: Tile) => boolean) => tile.neighbours.filter(matches).length / 6
