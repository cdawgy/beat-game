import { BufferAttribute, Color, Vector3, type BufferGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { powers, type PowerId } from '../../world/powers'
import { plate, starOutline, type Outline } from '../items/shapes'

type Layer = { outline: Outline; hex: string; forward: number; thickness: number; bevel?: number }

const lightFrom = new Vector3(-0.45, 0.75, 0.6).normalize()
const faintestLight = 0.45
const outlineHex = '#160a20'

const shaded = (source: BufferGeometry, hex: string) => {
  const geometry = source.index ? source.toNonIndexed() : source
  geometry.deleteAttribute('uv')
  geometry.computeVertexNormals()
  const normals = geometry.getAttribute('normal')
  const colours = new Float32Array(normals.count * 3)
  const colour = new Color(hex)
  const normal = new Vector3()
  const lit = new Color()
  for (let vertex = 0; vertex < normals.count; vertex++) {
    const light = faintestLight + (1.25 - faintestLight) * Math.max(0, normal.fromBufferAttribute(normals, vertex).dot(lightFrom))
    lit.copy(colour).multiplyScalar(light).toArray(colours, vertex * 3)
  }
  return geometry.setAttribute('color', new BufferAttribute(colours, 3))
}

const symbol = (backing: Outline, layers: Layer[]) =>
  mergeGeometries([
    shaded(plate(backing, 0.12), outlineHex),
    ...layers.map(({ outline, hex, forward, thickness, bevel = 0.06 }) => shaded(plate(outline, thickness, bevel).translate(0, 0, forward), hex)),
  ])

const grown = (outline: Outline, amount: number): Outline => {
  const area = outline.reduce((sum, [x, y], index) => sum + x * outline[(index + 1) % outline.length][1] - outline[(index + 1) % outline.length][0] * y, 0)
  const side = Math.sign(area)
  return outline.map(([x, y], index) => {
    const [beforeX, beforeY] = outline[(index - 1 + outline.length) % outline.length]
    const [afterX, afterY] = outline[(index + 1) % outline.length]
    const into = Math.hypot(x - beforeX, y - beforeY)
    const away = Math.hypot(afterX - x, afterY - y)
    const normalX = side * ((y - beforeY) / into + (afterY - y) / away)
    const normalY = -side * ((x - beforeX) / into + (afterX - x) / away)
    const lengthSquared = Math.max(0.6, (normalX ** 2 + normalY ** 2) / 2)
    return [x + (normalX / lengthSquared) * amount, y + (normalY / lengthSquared) * amount]
  })
}

const scaled = (outline: Outline, share: number, up = 0): Outline => outline.map(([x, y]) => [x * share, y * share + up])

const star = starOutline(8, 1.1, 0.58)
const blade: Outline = [[0, 1.3], [0.34, 0.85], [0.3, -0.3], [0.78, -0.34], [0.78, -0.62], [0.17, -0.66], [0.17, -1.02], [0.3, -1.2], [0, -1.36], [-0.3, -1.2], [-0.17, -1.02], [-0.17, -0.66], [-0.78, -0.62], [-0.78, -0.34], [-0.3, -0.3], [-0.34, 0.85]]
const bolt: Outline = [[0.3, 1.25], [-0.72, -0.1], [-0.12, -0.1], [-0.42, -1.25], [0.74, 0.28], [0.1, 0.28], [0.72, 1.25]]
const wing: Outline = [[-0.95, -0.75], [-0.98, 0.1], [-0.55, 0.8], [0.2, 1.08], [1.3, 1.1], [0.82, 0.62], [1.12, 0.48], [0.62, 0.12], [0.86, -0.06], [0.3, -0.34], [0.48, -0.55], [-0.2, -0.7]]
const feather: Outline = [[-0.72, -0.4], [-0.7, 0.05], [-0.3, 0.6], [0.3, 0.84], [0.78, 0.86], [0.1, 0.5], [-0.36, 0]]
const shield: Outline = [[0, 1.12], [0.92, 0.82], [0.88, -0.1], [0.55, -0.75], [0, -1.22], [-0.55, -0.75], [-0.88, -0.1], [-0.92, 0.82]]
const crest: Outline = [[0, 0.62], [0.14, 0.18], [0.5, 0.18], [0.5, -0.1], [0.14, -0.1], [0, -0.66], [-0.14, -0.1], [-0.5, -0.1], [-0.5, 0.18], [-0.14, 0.18]]
const bladeRidge: Outline = [[0, 1.08], [0.13, 0.75], [0.1, -0.26], [-0.1, -0.26], [-0.13, 0.75]]

const edge = 0.13

const symbols: Record<PowerId, () => BufferGeometry> = {
  blast: () => symbol(grown(star, edge), [
    { outline: star, hex: powers.blast.colour, forward: 0.1, thickness: 0.3 },
    { outline: starOutline(8, 0.68, 0.36, Math.PI / 8), hex: '#ffd23f', forward: 0.26, thickness: 0.2 },
    { outline: starOutline(8, 0.3, 0.24), hex: '#fff8dc', forward: 0.4, thickness: 0.16 },
  ]),
  fury: () => symbol(grown(blade, edge), [
    { outline: blade, hex: powers.fury.colour, forward: 0.1, thickness: 0.28 },
    { outline: bladeRidge, hex: '#ffe0f2', forward: 0.24, thickness: 0.16, bevel: 0.03 },
  ]),
  frenzy: () => symbol(grown(bolt, edge), [
    { outline: bolt, hex: powers.frenzy.colour, forward: 0.12, thickness: 0.34 },
  ]),
  swiftness: () => symbol(grown(wing, edge), [
    { outline: wing, hex: powers.swiftness.colour, forward: 0.1, thickness: 0.28 },
    { outline: feather, hex: '#e6fdff', forward: 0.24, thickness: 0.16, bevel: 0.03 },
  ]),
  aegis: () => symbol(grown(shield, edge), [
    { outline: shield, hex: powers.aegis.colour, forward: 0.1, thickness: 0.28 },
    { outline: scaled(shield, 0.72), hex: '#7a4fe0', forward: 0.2, thickness: 0.2 },
    { outline: crest, hex: '#fff4c8', forward: 0.32, thickness: 0.14, bevel: 0.03 },
  ]),
}

export const powerOutlines: Record<PowerId, Outline> = { blast: star, fury: blade, frenzy: bolt, swiftness: wing, aegis: shield }

export const createPowerSymbol = (power: PowerId) => symbols[power]()
