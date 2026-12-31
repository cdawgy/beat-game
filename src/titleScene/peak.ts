import { Color, Group, Mesh } from 'three'
import { createRandom } from '../scene/world/random'
import type { VeilBank } from './haze'
import { createLandMaterial, facetedSurface, type SurfacePoint } from './meshes'
import { valueNoise } from './terrainShape'

type Cone = { radius: number; height: number; crown: number; seed: number; lift: [number, number] }

const rock = new Color('#3c3a72')
const snow = new Color('#dfe8ff')
const sides = 17
const tiers = 11

export const mountainGeometry = ({ radius, height, crown, seed, lift }: Cone, paint: (heightShare: number, side: number) => Color) => {
  const random = createRandom(seed)
  const jitter = Array.from({ length: sides * (tiers + 1) }, () => random())
  const pointAt = (column: number, row: number): SurfacePoint => {
    const side = column % sides
    const share = row / tiers
    const rough = jitter[side + row * sides]
    const angle = ((side + (row % 2) * 0.5) / sides) * Math.PI * 2
    const flank = crown + (radius - crown) * (1 - share) ** 1.55
    const reach = flank * (0.78 + rough * 0.44 * (1 - share * 0.5) + (side % 3 === 0 ? 0.2 * (1 - share) : 0))
    const rise = share * height + (row && row < tiers ? (rough - 0.5) * (height / tiers) * 0.8 : 0)
    return { place: [Math.sin(angle) * reach + lift[0] * share, rise, Math.cos(angle) * reach + lift[1] * share], colour: rock }
  }
  const colourOf = (corners: SurfacePoint[]) => {
    const [x, y, z] = corners[0].place
    return paint(y / height, Math.atan2(x, z)).clone().multiplyScalar(0.85 + valueNoise(x * 0.4, z * 0.4 + y) * 0.3)
  }
  return facetedSurface(sides, tiers, pointAt, colourOf)
}

const snowPaint = (heightShare: number, side: number) => (heightShare > 0.55 + valueNoise(side * 2.6, 3) * 0.24 - 0.12 ? snow : rock)

export const createPeak = ({ hang }: VeilBank) => {
  const group = new Group()
  const material = createLandMaterial()
  material.emissive.set('#161440')
  const summit = new Mesh(mountainGeometry({ radius: 58, height: 66, crown: 0.4, seed: 57, lift: [4, 0] }, snowPaint), material)
  const shoulder = new Mesh(mountainGeometry({ radius: 36, height: 38, crown: 0.6, seed: 71, lift: [-3, 0] }, snowPaint), material)
  shoulder.position.set(-34, 0, 8)
  const clouds = hang({ width: 150, height: 17, colour: '#e8a0c4', strength: 0.85, drift: 0.09, puffiness: 1 })
  clouds.position.set(0, 27, 46)
  const lowerClouds = hang({ width: 120, height: 12, colour: '#9a7ad0', strength: 0.7, drift: -0.07, puffiness: 1 })
  lowerClouds.position.set(-18, 17, 52)
  group.add(summit, shoulder, clouds, lowerClouds)
  return group
}
