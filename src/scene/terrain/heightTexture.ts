import { DataTexture, FloatType, RedFormat, Vector4 } from 'three'
import type { RealmMap } from '../../world/realmMap'
import { boundsOf } from './bounds'
import { surfaceHeight } from './ground'

const texelSize = 1
const reach = 1

const emptyTexture = () => {
  const texture = new DataTexture(new Float32Array(1), 1, 1, RedFormat, FloatType)
  texture.needsUpdate = true
  return texture
}

export const terrainUniforms = {
  terrainHeights: { value: emptyTexture() },
  terrainSpan: { value: new Vector4(0, 0, 1, 1) },
}

const highestNearby = (heights: Float32Array, across: number, down: number) => {
  const highest = new Float32Array(heights.length)
  for (let row = 0; row < down; row++) {
    for (let column = 0; column < across; column++) {
      let best = -Infinity
      for (let nearRow = Math.max(0, row - reach); nearRow <= Math.min(down - 1, row + reach); nearRow++) {
        for (let near = Math.max(0, column - reach); near <= Math.min(across - 1, column + reach); near++) best = Math.max(best, heights[nearRow * across + near])
      }
      highest[row * across + column] = best
    }
  }
  return highest
}

export const bakeTerrain = (map: RealmMap) => {
  const { west, east, north, south } = boundsOf(map)
  const across = Math.ceil((east - west) / texelSize)
  const down = Math.ceil((south - north) / texelSize)
  const heights = new Float32Array(across * down)
  for (let row = 0; row < down; row++) {
    for (let column = 0; column < across; column++) {
      heights[row * across + column] = surfaceHeight(map, { x: west + (column + 0.5) * texelSize, z: north + (row + 0.5) * texelSize })
    }
  }
  const texture = new DataTexture(highestNearby(heights, across, down), across, down, RedFormat, FloatType)
  texture.needsUpdate = true
  terrainUniforms.terrainHeights.value.dispose()
  terrainUniforms.terrainHeights.value = texture
  terrainUniforms.terrainSpan.value.set(west, north, across * texelSize, down * texelSize)
}
