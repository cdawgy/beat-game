import { BufferAttribute, BufferGeometry, DoubleSide, DynamicDrawUsage, Mesh, MeshBasicMaterial } from 'three'
import type { Point } from '../../../world/maths'
import { groundAt } from '../../terrain/ground'

type Vertex = { angle: number; share: number; inset: number }
type Shape = { vertices: Vertex[]; indices: number[] }

const sides = 16
const cuts = 4
const segments = sides * cuts
const stepBeforeLaying = 0.05

const facetted = (angle: number) => {
  const side = (Math.PI * 2) / sides
  const along = ((angle % side) + side) % side
  return Math.cos(side / 2) / Math.cos(along - side / 2)
}

const angleOf = (segment: number) => (segment / segments) * Math.PI * 2

const band = (bands: number, at: (ring: number) => Omit<Vertex, 'angle'>, isDrawn: (segment: number) => boolean = () => true): Shape => {
  const across = bands + 1
  const vertices = Array.from({ length: segments }, (_, segment) => Array.from({ length: across }, (_, ring) => ({ angle: angleOf(segment), ...at(ring) }))).flat()
  const indices = Array.from({ length: segments }, (_, segment) => segment).filter(isDrawn).flatMap((segment) =>
    Array.from({ length: bands }, (_, ring) => {
      const near = segment * across + ring
      const far = ((segment + 1) % segments) * across + ring
      return [near, near + 1, far + 1, near, far + 1, far]
    }).flat())
  return { vertices, indices }
}

export const shapes = {
  disc: () => band(4, (ring) => ({ share: ring / 4, inset: 0 })),
  rim: () => band(1, (ring) => ({ share: 1, inset: ring ? -0.15 : 0.55 })),
  dashes: () => band(1, (ring) => ({ share: 1, inset: ring ? 0 : 0.35 }), (segment) => segment % cuts < 2),
  teeth: (): Shape => {
    const vertices = Array.from({ length: sides }, (_, side) => [
      { angle: angleOf(side * cuts + 1), share: 1, inset: 0.4 },
      { angle: angleOf(side * cuts + 3), share: 1, inset: 0.4 },
      { angle: angleOf(side * cuts + 2), share: 1, inset: 1.9 },
    ]).flat()
    return { vertices, indices: vertices.map((_, index) => index) }
  },
}

export const createDrape = ({ vertices, indices }: Shape, lift: number, order: number) => {
  const positions = new BufferAttribute(new Float32Array(vertices.length * 3), 3).setUsage(DynamicDrawUsage)
  const material = new MeshBasicMaterial({ transparent: true, depthWrite: false, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  const mesh = new Mesh(new BufferGeometry().setAttribute('position', positions).setIndex(indices), material)
  mesh.frustumCulled = false
  mesh.renderOrder = order

  const acrossOf = Float32Array.from(vertices, ({ angle }) => Math.sin(angle))
  const downOf = Float32Array.from(vertices, ({ angle }) => Math.cos(angle))
  const reachOf = Float32Array.from(vertices, ({ angle, share }) => (share ? facetted(angle) : 0))
  const shareOf = Float32Array.from(vertices, ({ share }) => share)
  const insetOf = Float32Array.from(vertices, ({ inset }) => inset)
  const point = { x: 0, z: 0 }
  const laid = { x: Infinity, z: Infinity, radius: 0 }

  return {
    mesh,
    material,
    lay({ x, z }: Point, radius: number) {
      if (Math.abs(x - laid.x) < stepBeforeLaying && Math.abs(z - laid.z) < stepBeforeLaying && Math.abs(radius - laid.radius) < stepBeforeLaying) return
      laid.x = x
      laid.z = z
      laid.radius = radius
      for (let index = 0; index < reachOf.length; index++) {
        const away = Math.max(0, radius * shareOf[index] - insetOf[index]) * reachOf[index]
        point.x = x + acrossOf[index] * away
        point.z = z + downOf[index] * away
        positions.setXYZ(index, point.x, groundAt(point) + lift, point.z)
      }
      positions.needsUpdate = true
    },
  }
}
