import { BufferGeometry, CatmullRomCurve3, ExtrudeGeometry, Float32BufferAttribute, MathUtils, Shape, Vector2, Vector3 } from 'three'
import type { Triple } from '../creatures/parts'

export type Outline = [number, number][]

const thinnestEdge = 0.001

export const plate = (outline: Outline, thickness: number, bevel = 0) => {
  const core = thickness - bevel * 2
  const shape = new Shape(outline.map(([x, y]) => new Vector2(x, y)))
  return new ExtrudeGeometry(shape, { depth: core, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 1 }).translate(0, 0, -core / 2)
}

export const curvedBlade = (radius: number, from: number, to: number, widths: number[]): Outline => {
  const angleAt = (index: number) => from + ((to - from) * index) / (widths.length - 1)
  const onCircle = (angle: number, distance: number): [number, number] => [Math.cos(angle) * distance, Math.sin(angle) * distance]
  const outer = widths.map((_, index) => onCircle(angleAt(index), radius))
  const inner = widths.flatMap((width, index) => (width > thinnestEdge ? [onCircle(angleAt(index), radius - width)] : []))
  return [...outer, ...inner.reverse()]
}

export const starOutline = (points: number, tip: number, notch: number, lean = 0): Outline =>
  Array.from({ length: points * 2 }, (_, index) => {
    const angle = Math.PI / 2 + lean + (index / points) * Math.PI
    const distance = index % 2 ? notch : tip
    return [Math.cos(angle) * distance, Math.sin(angle) * distance]
  })

const radiusAlong = (radii: number[], share: number) => {
  const place = share * (radii.length - 1)
  const before = Math.min(radii.length - 2, Math.floor(place))
  return MathUtils.lerp(radii[before], radii[before + 1], place - before)
}

export const limb = (path: Triple[], radii: number[], sides = 6, segments = (path.length - 1) * 4) => {
  const curve = new CatmullRomCurve3(path.map((point) => new Vector3(...point)))
  const { normals, binormals } = curve.computeFrenetFrames(segments)
  const centres = normals.map((_, index) => curve.getPointAt(index / segments))
  const onRing = (index: number, side: number) => {
    const angle = (side / sides) * Math.PI * 2
    const radius = radiusAlong(radii, index / segments)
    return centres[index]
      .clone()
      .addScaledVector(normals[index], Math.cos(angle) * radius)
      .addScaledVector(binormals[index], Math.sin(angle) * radius)
  }
  const corners: Vector3[] = []
  for (let side = 0; side < sides; side++) {
    for (let index = 0; index < segments; index++) {
      const [near, nearNext, far, farNext] = [onRing(index, side), onRing(index, side + 1), onRing(index + 1, side), onRing(index + 1, side + 1)]
      corners.push(near, nearNext, far, nearNext, farNext, far)
    }
    corners.push(centres[0], onRing(0, side + 1), onRing(0, side), centres[segments], onRing(segments, side), onRing(segments, side + 1))
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(corners.flatMap(({ x, y, z }) => [x, y, z]), 3))
  geometry.computeVertexNormals()
  return geometry
}

export const circlePath = (radius: number, from: number, to: number, points: number): Triple[] =>
  Array.from({ length: points }, (_, index) => {
    const angle = from + ((to - from) * index) / (points - 1)
    return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0]
  })
