import { distancesTo, softened } from './distanceField'
import { corridorWidth, grid, mouthClearing, startClearing, type MapFrame } from './mapFrame'
import { clamp, smoothstep } from './maths'
import { centreOfCell, kindCodes, type Landmark } from './realmMap'
import type { TerrainRecipe } from './terrainRecipes'
import { visitDisc } from './terrainPainting'

const { cellSize, cellsAcross } = grid
const narrowestGap = 2.2
const shallowRim = 3.2
const terraceStrength = 0.6
const cellsAroundChange = 8
export const lowestHill = 0.6
const tallestMountain = 13

const isBlocking = (kind: number) => kind === kindCodes.deepWater || kind === kindCodes.mountain

export const closeNarrowGaps = (kinds: Uint8Array) => {
  const toBlock = distancesTo(cellsAcross, cellSize, (cell) => isBlocking(kinds[cell]))
  const toOpenCore = distancesTo(cellsAcross, cellSize, (cell) => toBlock[cell] >= narrowestGap)
  const toDeep = distancesTo(cellsAcross, cellSize, (cell) => kinds[cell] === kindCodes.deepWater)
  for (let cell = 0; cell < kinds.length; cell++) {
    if (isBlocking(kinds[cell]) || toOpenCore[cell] <= narrowestGap) continue
    kinds[cell] = toDeep[cell] <= toBlock[cell] ? kindCodes.deepWater : kindCodes.mountain
  }
}

export const rimWithShallows = (kinds: Uint8Array) => {
  const toDeep = distancesTo(cellsAcross, cellSize, (cell) => kinds[cell] === kindCodes.deepWater)
  for (let cell = 0; cell < kinds.length; cell++) if (kinds[cell] === kindCodes.ground && toDeep[cell] < shallowRim) kinds[cell] = kindCodes.shallowWater
}

const roomsOf = (side: number, isBlocked: (cell: number) => boolean) => {
  const toBlock = distancesTo(side, cellSize, isBlocked)
  const toOpen = distancesTo(side, cellSize, (cell) => !isBlocked(cell))
  return softened(toBlock.map((distance, cell) => distance - toOpen[cell]), side)
}

export const measureRooms = (kinds: Uint8Array) => roomsOf(cellsAcross, (cell) => isBlocking(kinds[cell]))

export const remeasureRooms = (rooms: Float32Array, kinds: Uint8Array, changed: number[]) => {
  const columns = changed.map((cell) => cell % cellsAcross)
  const rows = changed.map((cell) => Math.floor(cell / cellsAcross))
  const [west, east, north, south] = [Math.min(...columns), Math.max(...columns), Math.min(...rows), Math.max(...rows)]
  const side = Math.min(cellsAcross, Math.max(east - west, south - north) + 1 + 4 * cellsAroundChange)
  const left = clamp(west - 2 * cellsAroundChange, 0, cellsAcross - side)
  const top = clamp(north - 2 * cellsAroundChange, 0, cellsAcross - side)
  const measured = roomsOf(side, (cell) => isBlocking(kinds[(top + Math.floor(cell / side)) * cellsAcross + left + (cell % side)]))
  const result = Float32Array.from(rooms)
  for (let row = Math.max(top, north - cellsAroundChange); row <= Math.min(top + side - 1, south + cellsAroundChange); row++) {
    for (let column = Math.max(left, west - cellsAroundChange); column <= Math.min(left + side - 1, east + cellsAroundChange); column++) {
      result[row * cellsAcross + column] = measured[(row - top) * side + column - left]
    }
  }
  return result
}

export const terraced = (share: number, terraces: number) => {
  const level = share * terraces
  const step = Math.floor(level)
  return (level + (step + smoothstep(0.1, 0.9, level - step) - level) * terraceStrength) / terraces
}

const levelGround = (heights: Float32Array, { position, radius }: Landmark) => {
  let total = 0
  let count = 0
  visitDisc(position, radius, (cell) => {
    total += heights[cell]
    count += 1
  })
  const level = total / count
  visitDisc(position, radius + 9, (cell, distance) => (heights[cell] += (level - heights[cell]) * (1 - smoothstep(radius, radius + 9, distance))))
}

const flatness = ({ start, corridorEntrance, mouth }: MapFrame, x: number, z: number) =>
  Math.min(
    smoothstep(startClearing - 5, startClearing + 12, Math.hypot(x - start.x, z - start.z)),
    smoothstep(mouthClearing, mouthClearing + 16, Math.hypot(x - mouth.x, z - mouth.z)),
    smoothstep(corridorWidth / 2, corridorWidth / 2 + 6, Math.max(Math.abs(x - corridorEntrance.x), z - corridorEntrance.z)),
  )

export const raiseLand = (kinds: Uint8Array, rises: Float32Array, recipe: TerrainRecipe, frame: MapFrame, landmarks: Landmark[]) => {
  const toWater = distancesTo(cellsAcross, cellSize, (cell) => kinds[cell] <= kindCodes.shallowWater)
  const toLowland = distancesTo(cellsAcross, cellSize, (cell) => kinds[cell] !== kindCodes.mountain)
  const rolling = new Float32Array(kinds.length)
  for (let cell = 0; cell < kinds.length; cell++) {
    if (rises[cell] <= 0) continue
    const x = centreOfCell(grid, cell % cellsAcross)
    const z = centreOfCell(grid, Math.floor(cell / cellsAcross))
    const share = terraced(Math.min(1, rises[cell]), recipe.terraces)
    rolling[cell] = share * recipe.tallestHill * flatness(frame, x, z)
  }
  const heights = softened(softened(rolling, cellsAcross), cellsAcross)
  landmarks.forEach((landmark) => levelGround(heights, landmark))
  for (let cell = 0; cell < kinds.length; cell++) {
    heights[cell] *= smoothstep(0, 11, toWater[cell])
    if (kinds[cell] === kindCodes.mountain) heights[cell] += Math.min(tallestMountain, 1.4 + toLowland[cell] * 0.62) * (0.8 + Math.min(1, Math.max(0, rises[cell])) * 0.4)
    else if (heights[cell] >= lowestHill) kinds[cell] = kindCodes.hill
  }
  return heights
}

