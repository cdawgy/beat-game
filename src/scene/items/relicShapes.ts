import { ExtrudeGeometry, Path, Shape, Vector2, type BufferGeometry } from 'three'
import { part, tube, type Triple } from '../creatures/parts'

export type Point = [number, number]

const asVectors = (points: Point[]) => points.map(([x, y]) => new Vector2(x, y))

export const slab = (outline: Point[], depth: number, bevel = 0, holes: Point[][] = []) => {
  const shape = new Shape(asVectors(outline))
  shape.holes.push(...holes.map((hole) => new Path(asVectors(hole))))
  return new ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments: 1 }).translate(0, 0, -depth / 2)
}

export const mirrored = (outline: Point[]): Point[] => outline.map(([x, y]) => [-x, y])

export const almond = (halfWidth: number, halfHeight: number, steps = 6): Point[] => {
  const curve = Array.from({ length: steps }, (_, index): Point => {
    const x = -1 + (index / steps) * 2
    return [x * halfWidth, (1 - x * x) * halfHeight]
  })
  return [...curve, ...curve.map(([x, y]): Point => [-x, -y])]
}

export const roundOutline = (radius: number, sides = 10): Point[] => Array.from({ length: sides }, (_, index) => [Math.cos((index / sides) * Math.PI * 2) * radius, Math.sin((index / sides) * Math.PI * 2) * radius])

export const plume = (length: number, width: number): Point[] => [[0, 0], [width * 0.42, length * 0.3], [width * 0.5, length * 0.62], [width * 0.2, length * 0.92], [0, length], [-width * 0.3, length * 0.8], [-width * 0.45, length * 0.4]]

export const strut = (from: Triple, to: Triple, startRadius: number, endRadius: number, colour: string, sides = 5, glow = 1): BufferGeometry => {
  const [x, y, z] = [to[0] - from[0], to[1] - from[1], to[2] - from[2]]
  const length = Math.hypot(x, y, z)
  return part(tube(endRadius, startRadius, length, sides), colour, {
    at: [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2],
    turn: [Math.acos(y / length), Math.atan2(x, z), 0],
    glow,
  })
}

export const taperedPath = (points: Triple[], startRadius: number, endRadius: number, colour: string, sides = 5, glow = 1) => {
  const radiusAt = (index: number) => startRadius + ((endRadius - startRadius) * index) / (points.length - 1)
  return points.slice(1).map((point, index) => strut(points[index], point, radiusAt(index), radiusAt(index + 1), colour, sides, glow))
}
