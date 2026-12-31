import { BufferGeometry, Quaternion, Vector3 } from 'three'
import { arc, ball, boulder, box, cone, membrane, part, tube, type Triple } from './parts'

const upward = new Vector3(0, 1, 0)

export const limb = (from: Triple, to: Triple, startRadius: number, endRadius: number, colour: string, glow = 1, sides = 5) => {
  const start = new Vector3(...from)
  const reach = new Vector3(...to).sub(start)
  const shape = tube(endRadius, startRadius, reach.length(), sides)
  shape.applyQuaternion(new Quaternion().setFromUnitVectors(upward, reach.clone().normalize()))
  return part(shape, colour, { at: start.addScaledVector(reach, 0.5).toArray(), glow })
}

export const spike = (from: Triple, to: Triple, radius: number, colour: string, glow = 1, sides = 4) => {
  const start = new Vector3(...from)
  const reach = new Vector3(...to).sub(start)
  const shape = cone(radius, reach.length(), sides)
  shape.applyQuaternion(new Quaternion().setFromUnitVectors(upward, reach.clone().normalize()))
  return part(shape, colour, { at: start.addScaledVector(reach, 0.5).toArray(), glow })
}

export const block = (size: Triple, colour: string, at: Triple, turn: Triple = [0, 0, 0], glow = 1) => part(box(...size), colour, { at, turn, glow })

export const orb = (radius: number, colour: string, at: Triple, stretch: Triple = [1, 1, 1], glow = 1) => part(ball(radius), colour, { at, stretch, glow })

export const rock = (radius: number, colour: string, at: Triple, stretch: Triple = [1, 1, 1], glow = 1) => part(boulder(radius), colour, { at, stretch, glow })

export const band = (radius: number, thickness: number, colour: string, at: Triple, glow = 1) => part(arc(radius, thickness), colour, { at, turn: [Math.PI / 2, 0, 0], glow })

export const sheet = (outline: Triple[], colour: string, glow = 1) => part(membrane(outline), colour, { glow })

export const eyes = (colour: string, spread: number, height: number, forward: number, size = 0.14, glow = 2.8): BufferGeometry[] =>
  [-1, 1].map((side) => block([size, size * 0.75, size * 0.5], colour, [side * spread, height, forward], [0, 0, side * 0.25], glow))

export const mirror = (side: number, [x, y, z]: Triple): Triple => [side * x, y, z]

export const ringOf = <Item>(count: number, build: (angle: number, index: number) => Item) =>
  Array.from({ length: count }, (_, index) => build((index / count) * Math.PI * 2, index))
