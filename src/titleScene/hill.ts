import { Color, DodecahedronGeometry, Group, Mesh, type MeshLambertMaterial } from 'three'
import { combine, part } from '../scene/creatures/parts'
import { placeInstances, type Placement } from '../scene/world/instances'
import { grassTuft, wildflower } from '../scene/world/props/plainsProps'
import { between, createRandom, type Random } from '../scene/world/random'
import { plainsLevel } from './composition'
import { createGlowMaterial, createLandMaterial, facetedSurface, type SurfacePoint } from './meshes'
import { valueNoise } from './terrainShape'

const sides = 46
const profile: [number, number][] = [[0, 0], [1.3, 0], [2.6, -0.08], [3.7, -0.35], [4.3, -1.3], [4.6, -2.3], [4.9, -3.6], [6, -4.4], [6.4, -6], [6.6, -7.8], [7.2, -9.5], [11, plainsLevel - 1]]

const turf = new Color('#6a5a26')
const moss = new Color('#4a5426')
const stone = new Color('#4a3458')
const darkStone = new Color('#2c2042')

const pointAt = (column: number, row: number): SurfacePoint => {
  const side = column % sides
  const [reach, height] = profile[row]
  const angle = (side / sides) * Math.PI * 2
  const craggy = row > 2 ? (valueNoise(side * 1.7, row * 2.3) - 0.5) * (0.8 + row * 0.25) : (valueNoise(side, row) - 0.5) * 0.5
  const towardRight = Math.max(0, Math.sin(angle)) * (row > 2 ? 2.6 : 1.4) + Math.max(0, Math.cos(angle)) * 1.2
  const radius = reach ? reach + craggy + towardRight * Math.min(1, row / 3) : 0
  const lift = row > 1 && row < profile.length - 1 ? (valueNoise(side * 2.9, row) - 0.5) * 1.1 : 0
  return { place: [Math.sin(angle) * radius, height + lift, Math.cos(angle) * radius], colour: row < 4 ? turf : stone }
}

const faceColour = (random: Random) => (corners: SurfacePoint[]) => {
  const lowest = Math.min(...corners.map(({ place }) => place[1]))
  const base = lowest > -0.7 ? (random() > 0.5 ? turf : moss) : random() > 0.55 ? stone : darkStone
  return base.clone().multiplyScalar(0.8 + random() * 0.4)
}

const boulders = () => {
  const spots: [number, number, number, number][] = [[2.7, 0.05, -1, 0.5], [-3.3, -0.3, -0.6, 0.7], [-2.6, -0.1, 1.9, 0.4], [2.3, 0, 2.2, 0.45], [0.8, -0.05, -3.2, 0.5], [-4.3, -1.6, 1, 1.2], [6.4, -3.6, 1.2, 1.5], [-3.9, -3.2, -2.6, 1.3], [-2.2, -3.4, 4.6, 1.2], [1.4, -5.2, 5.4, 1.7], [-4.4, -6.2, 4.4, 2], [4.6, -4.4, 4, 1.4], [0, -2.1, 4.3, 0.8]]
  return combine(
    spots.map(([x, y, z, size], index) =>
      part(new DodecahedronGeometry(size, 0), index % 2 ? '#5a4470' : '#46325a', { at: [x, y, z], turn: [index, index * 2.1, 0], stretch: [1.2, 0.8, 1] }),
    ),
  )
}

const onTop = (random: Random, count: number, size: [number, number], nearest: number, farthest: number): Placement[] =>
  Array.from({ length: count }, () => {
    const angle = random() * Math.PI * 2
    const reach = between(random, nearest, farthest)
    return { x: Math.sin(angle) * reach, y: reach > 2.6 ? -(reach - 2.6) * 0.22 : 0, z: Math.cos(angle) * reach, turn: random() * Math.PI, size: between(random, ...size) }
  })

const bendInWind = (material: MeshLambertMaterial, time: { value: number }) => {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.time = time
    shader.vertexShader = `uniform float time;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float gust = sin(time * 2.1 + instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2] * 0.6) * 0.5 + 0.6;
      transformed.x += gust * position.y * position.y * 0.45;`,
    )
  }
  material.customProgramCacheKey = () => 'title-wind'
  return material
}

export const createHill = () => {
  const random = createRandom(303)
  const group = new Group()
  const time = { value: 0 }
  const swayed = bendInWind(createLandMaterial(), time)
  const grass = grassTuft('#94782e').solid
  const shade = grassTuft('#4c5c28').solid
  const flowers = wildflower('#38a8ff')
  group.add(new Mesh(facetedSurface(sides, profile.length - 1, pointAt, faceColour(random)), createLandMaterial()), new Mesh(boulders(), createLandMaterial()))
  if (grass) group.add(placeInstances(grass, swayed, onTop(random, 140, [0.3, 0.72], 0.9, 4.2)))
  if (shade) group.add(placeInstances(shade, swayed, onTop(random, 100, [0.35, 0.75], 1.1, 4.4)))
  const blooms = onTop(random, 11, [0.35, 0.55], 1.3, 3.8)
  if (flowers.solid) group.add(placeInstances(flowers.solid, swayed, blooms))
  if (flowers.glow) group.add(placeInstances(flowers.glow, createGlowMaterial(1.05), blooms))

  return {
    group,
    update(elapsed: number) {
      time.value = elapsed
    },
  }
}
