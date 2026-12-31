import { layered, type Noise } from './gradientNoise'
import { grid, roomInArena, roomInCorridor, roomInsideEdge, type MapFrame } from './mapFrame'
import type { Point } from './maths'
import { cellOf, centreOfCell, kindCodes } from './realmMap'
import type { TerrainRecipe } from './terrainRecipes'

const warpReach = 13
const warpScale = 46
const sampleStride = 7

export type Painting = { kinds: Uint8Array; rises: Float32Array }

const thresholdFor = (values: number[], share: number) => values[Math.min(values.length - 1, Math.floor(values.length * (1 - share)))]

export const paintTerrain = (recipe: TerrainRecipe, frame: MapFrame, warp: Noise): Painting => {
  const cells = grid.cellsAcross ** 2
  const kinds = new Uint8Array(cells).fill(kindCodes.mountain)
  const rises = new Float32Array(cells)
  const wetness = new Float32Array(cells)
  const ruggedness = new Float32Array(cells)
  const inside: number[] = []
  const bend = layered(warp, 2)

  for (let row = 0; row < grid.cellsAcross; row++) {
    const z = centreOfCell(grid, row)
    for (let column = 0; column < grid.cellsAcross; column++) {
      const x = centreOfCell(grid, column)
      const cell = row * grid.cellsAcross + column
      if (roomInCorridor(frame, x, z) > 0 || roomInArena(frame, x, z) > 0) {
        kinds[cell] = kindCodes.ground
        continue
      }
      if (Math.hypot(x, z) > 160 || roomInsideEdge(warp, x, z) <= 0) continue
      const bentX = x + bend(x / warpScale, z / warpScale) * warpReach
      const bentZ = z + bend(x / warpScale + 40, z / warpScale + 40) * warpReach
      wetness[cell] = recipe.wetness(bentX, bentZ)
      ruggedness[cell] = recipe.ruggedness(bentX, bentZ)
      rises[cell] = recipe.rise(bentX, bentZ)
      inside.push(cell)
    }
  }

  const sampled = inside.filter((_, index) => index % sampleStride === 0)
  const wetSamples = sampled.map((cell) => wetness[cell]).sort((a, b) => a - b)
  const ruggedSamples = sampled.map((cell) => ruggedness[cell]).sort((a, b) => a - b)
  const deepFrom = thresholdFor(wetSamples, recipe.deepShare)
  const shallowFrom = thresholdFor(wetSamples, recipe.deepShare + recipe.shallowShare)
  const mountainFrom = thresholdFor(ruggedSamples, recipe.mountainShare)
  for (const cell of inside) {
    kinds[cell] =
      wetness[cell] > deepFrom ? kindCodes.deepWater
      : ruggedness[cell] > mountainFrom ? kindCodes.mountain
      : wetness[cell] > shallowFrom ? kindCodes.shallowWater
      : kindCodes.ground
  }
  return { kinds, rises }
}

export const visitDisc = (centre: Point, radius: number, visit: (cell: number, distance: number) => void) => {
  const reach = Math.ceil(radius / grid.cellSize)
  const middleColumn = cellOf(grid, centre.x)
  const middleRow = cellOf(grid, centre.z)
  for (let row = middleRow - reach; row <= middleRow + reach; row++) {
    for (let column = middleColumn - reach; column <= middleColumn + reach; column++) {
      if (row < 0 || column < 0 || row >= grid.cellsAcross || column >= grid.cellsAcross) continue
      const distance = Math.hypot(centreOfCell(grid, column) - centre.x, centreOfCell(grid, row) - centre.z)
      if (distance <= radius) visit(row * grid.cellsAcross + column, distance)
    }
  }
}

export const clearDisc = (kinds: Uint8Array, centre: Point, radius: number, shallowsMayStay: boolean) =>
  visitDisc(centre, radius, (cell) => {
    if (!shallowsMayStay || kinds[cell] === kindCodes.mountain) kinds[cell] = kindCodes.ground
    else if (kinds[cell] === kindCodes.deepWater) kinds[cell] = kindCodes.shallowWater
  })
