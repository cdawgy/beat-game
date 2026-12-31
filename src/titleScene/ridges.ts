import { Color, Group, Mesh, MeshLambertMaterial } from 'three'
import { plainsLevel } from './composition'
import { facetedSurface } from './meshes'
import { valueNoise } from './terrainShape'

type Ridge = { depth: number; tallest: number; colour: string; seed: number }

const halfWidth = 620
const columns = 110

const ridge = ({ depth, tallest, colour, seed }: Ridge) => {
  const tint = new Color(colour)
  const crest = (x: number) => {
    const jagged = valueNoise(x * 0.022 + seed, seed) * 0.7 + valueNoise(x * 0.08 + seed, 3) * 0.3
    const calmerLeft = 0.6 + 0.4 * Math.min(1, Math.max(0, (x + 200) / 240))
    return plainsLevel + 4 + jagged ** 1.6 * tallest * calmerLeft
  }
  const geometry = facetedSurface(columns, 1, (column, row) => {
    const x = -halfWidth + (column / columns) * halfWidth * 2 + (row ? 0 : valueNoise(column, seed) * 8)
    return { place: [x, row ? plainsLevel - 4 : crest(x), depth + (row ? 18 : 0)], colour: tint }
  })
  return new Mesh(geometry, new MeshLambertMaterial({ vertexColors: true, flatShading: true }))
}

export const createRidges = () =>
  new Group().add(
    ridge({ depth: -330, tallest: 34, colour: '#5a3a78', seed: 4 }),
    ridge({ depth: -385, tallest: 56, colour: '#46386e', seed: 17 }),
  )
