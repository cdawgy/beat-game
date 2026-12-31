import { Color, Mesh } from 'three'
import { createRandom } from '../scene/world/random'
import { createLandMaterial, facetedSurface, type SurfacePoint } from './meshes'
import { glade, plainsHeight, shareFromRiver, valueNoise } from './terrainShape'

const columns = 150
const rows = 110
const halfWidth = 420
const nearest = 14
const farthest = -460

const goldenGrass = new Color('#b98a2c')
const paleGrass = new Color('#d9b052')
const deepGrass = new Color('#4c5a22')
const rustGrass = new Color('#8a4c24')
const sand = new Color('#7a5c40')
const mossShade = new Color('#163c3a')

const colourAt = (x: number, z: number) => {
  const field = valueNoise(x * 0.045 + 31, z * 0.06)
  const patch = valueNoise(x * 0.02, z * 0.025 + 9)
  const colour = goldenGrass.clone().lerp(field > 0.5 ? paleGrass : deepGrass, Math.min(1, Math.abs(field - 0.5) * 3.4))
  colour.lerp(rustGrass, Math.max(0, patch - 0.55) * 2.2)
  if (shareFromRiver(x, z) < 1.7) colour.lerp(sand, Math.min(1, (1.7 - shareFromRiver(x, z)) * 1.6))
  return colour.lerp(mossShade, glade(x, z) * 0.85)
}

const pointAt = (column: number, row: number): SurfacePoint => {
  const spread = (column / columns) * 2 - 1
  const depthShare = (row / rows) ** 1.5
  const z = nearest + (farthest - nearest) * (1 - depthShare)
  const x = spread * halfWidth * (0.28 + 0.72 * Math.abs(spread))
  return { place: [x, plainsHeight(x, z), z], colour: colourAt(x, z) }
}

export const createPlains = () => {
  const random = createRandom(91)
  const shadeFaces = (corners: SurfacePoint[]) => corners[0].colour.clone().multiplyScalar(0.86 + random() * 0.28)
  return new Mesh(facetedSurface(columns, rows, pointAt, shadeFaces), createLandMaterial())
}
