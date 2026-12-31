import { BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DodecahedronGeometry, IcosahedronGeometry, OctahedronGeometry, SphereGeometry, TorusGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export type Triple = [number, number, number]
export type Part = { geometry: BufferGeometry; hex: string; isGlow: boolean }
export type Prop = { solid: BufferGeometry | null; glow: BufferGeometry | null }

const paint = (source: BufferGeometry, hex: string) => {
  const geometry = source.index ? source.toNonIndexed() : source
  geometry.deleteAttribute('uv')
  const colour = new Color(hex)
  const vertexCount = geometry.getAttribute('position').count
  const colours = new Float32Array(vertexCount * 3)
  for (let vertex = 0; vertex < vertexCount; vertex++) colour.toArray(colours, vertex * 3)
  return geometry.setAttribute('color', new BufferAttribute(colours, 3))
}

const place = (geometry: BufferGeometry, [x, y, z]: Triple, [leanX, turnY, leanZ]: Triple) =>
  geometry.rotateX(leanX).rotateZ(leanZ).rotateY(turnY).translate(x, y, z)

const part = (geometry: BufferGeometry, hex: string, at: Triple, lean: Triple = [0, 0, 0]): Part => ({ geometry: place(geometry, at, lean), hex, isGlow: false })

export const glow = (source: Part): Part => ({ ...source, isGlow: true })

export const box = (hex: string, [width, height, depth]: Triple, at: Triple, lean?: Triple) => part(new BoxGeometry(width, height, depth), hex, at, lean)

export const cone = (hex: string, radius: number, height: number, at: Triple, lean?: Triple, sides = 6) =>
  part(new ConeGeometry(radius, height, sides), hex, at, lean)

export const tube = (hex: string, topRadius: number, bottomRadius: number, height: number, at: Triple, lean?: Triple, sides = 6) =>
  part(new CylinderGeometry(topRadius, bottomRadius, height, sides), hex, at, lean)

export const rock = (hex: string, [width, height, depth]: Triple, at: Triple, lean?: Triple) =>
  part(new DodecahedronGeometry(1).scale(width, height, depth), hex, at, lean)

export const ball = (hex: string, [width, height, depth]: Triple, at: Triple) => part(new IcosahedronGeometry(1, 1).scale(width, height, depth), hex, at)

export const gem = (hex: string, [width, height, depth]: Triple, at: Triple, lean?: Triple) =>
  part(new OctahedronGeometry(1).scale(width, height, depth), hex, at, lean)

export const dome = (hex: string, radius: number, squash: number, at: Triple) =>
  part(new SphereGeometry(radius, 9, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, squash, 1), hex, at)

export const hoop = (hex: string, radius: number, thickness: number, arc: number, at: Triple, lean?: Triple) =>
  part(new TorusGeometry(radius, thickness, 5, 14, arc), hex, at, lean)

const mergePainted = (parts: Part[]) => (parts.length ? mergeGeometries(parts.map(({ geometry, hex }) => paint(geometry, hex))) : null)

export const buildProp = (parts: Part[]): Prop => ({
  solid: mergePainted(parts.filter((each) => !each.isGlow)),
  glow: mergePainted(parts.filter((each) => each.isGlow)),
})
