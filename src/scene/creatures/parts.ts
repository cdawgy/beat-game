import { BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DodecahedronGeometry, Float32BufferAttribute, IcosahedronGeometry, TorusGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export type Triple = [number, number, number]
type Placement = { at?: Triple; turn?: Triple; stretch?: Triple; glow?: number }

const paint = (geometry: BufferGeometry, colour: string, glow: number) => {
  const { r, g, b } = new Color(colour).multiplyScalar(glow)
  const count = geometry.getAttribute('position').count
  const colours = new Float32Array(count * 3)
  for (let vertex = 0; vertex < count; vertex++) colours.set([r, g, b], vertex * 3)
  geometry.setAttribute('color', new BufferAttribute(colours, 3))
}

export const part = (shape: BufferGeometry, colour: string, { at = [0, 0, 0], turn = [0, 0, 0], stretch = [1, 1, 1], glow = 1 }: Placement = {}) => {
  const geometry = shape.index ? shape.toNonIndexed() : shape
  geometry.deleteAttribute('uv')
  geometry.scale(...stretch).rotateX(turn[0]).rotateY(turn[1]).rotateZ(turn[2]).translate(...at)
  paint(geometry, colour, glow)
  return geometry
}

export const combine = (parts: BufferGeometry[]) => mergeGeometries(parts)

export const bothSides = (build: (side: number) => BufferGeometry[]) => [-1, 1].flatMap(build)

export const box = (width: number, height: number, depth: number) => new BoxGeometry(width, height, depth)
export const ball = (radius: number) => new IcosahedronGeometry(radius, 0)
export const boulder = (radius: number) => new DodecahedronGeometry(radius, 0)
export const cone = (radius: number, height: number, sides = 5) => new ConeGeometry(radius, height, sides)
export const tube = (topRadius: number, bottomRadius: number, height: number, sides = 6) => new CylinderGeometry(topRadius, bottomRadius, height, sides)
export const arc = (radius: number, thickness: number, sweep = Math.PI * 2, segments = 10) => new TorusGeometry(radius, thickness, 4, segments, sweep)

export const membrane = (outline: Triple[]) => {
  const [hub, ...rim] = outline
  const positions: number[] = []
  for (let index = 0; index < rim.length - 1; index++) {
    positions.push(...hub, ...rim[index], ...rim[index + 1])
    positions.push(...hub, ...rim[index + 1], ...rim[index])
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.computeVertexNormals()
  return geometry
}
