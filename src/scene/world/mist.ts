import { createGroundGlows } from './groundGlows'
import { between, createRandom } from './random'
import { isWaterKind, type Tile } from './tiles'

const banksPerTile = 0.012
const hexes = ['#4a70b0', '#2a9088', '#6a58a8']

export const createMist = (tiles: Tile[]) => {
  const random = createRandom(617)
  const banks = tiles
    .filter((tile) => isWaterKind(tile.kind) && random() < banksPerTile * 3)
    .map(({ x, z }, index) => ({ x, z, radius: between(random, 4, 8), hex: hexes[index % hexes.length], height: 1.4 }))
  const mist = createGroundGlows(banks)
  mist.uniforms.brightness.value = 0.16
  return mist.mesh
}
