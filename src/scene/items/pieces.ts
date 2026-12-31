import { OctahedronGeometry, type BufferGeometry } from 'three'
import { arc, ball, bothSides, box, cone, membrane, part, tube, type Triple } from '../creatures/parts'
import { assemble, floating, spinning } from './model'

export const gold = '#ffc94d'
export const whiteGold = '#fff1c2'
export const steel = '#c3cbdc'
export const darkSteel = '#6c7390'
export const wood = '#8a5530'
export const leather = '#a5663a'

export const gem = (radius: number) => new OctahedronGeometry(radius, 0)

export const glyph = (size: number, colour: string, [x, y, z]: Triple, glow = 1.3) => [
  part(box(size * 0.18, size, size * 0.12), colour, { at: [x, y, z], glow }),
  ...[0.3, -0.02].map((rise) => part(box(size * 0.15, size * 0.46, size * 0.12), colour, { at: [x + size * 0.17, y + size * rise, z], turn: [0, 0, -0.85], glow })),
]

export const flame = (height: number, [x, y, z]: Triple, lean = 0) => [
  part(cone(height * 0.32, height, 5), '#ff7a1f', { at: [x, y + height / 2, z], turn: [0, 0, lean] }),
  part(ball(height * 0.3), '#ff7a1f', { at: [x, y + height * 0.14, z] }),
  part(cone(height * 0.18, height * 0.68, 4), '#ffe07a', { at: [x, y + height * 0.34, z + height * 0.18], turn: [0, 0, lean], glow: 1.15 }),
]

export const zigzag = (colour: string, [x, y, z]: Triple, length: number, turn = 0) =>
  [0, 1, 2].map((segment) => {
    const along = (segment - 1) * length * 0.3
    const across = segment === 1 ? length * 0.1 : -length * 0.05
    return part(box(length * 0.07, length * 0.42, length * 0.07), colour, {
      at: [x - Math.sin(turn) * along + Math.cos(turn) * across, y + Math.cos(turn) * along + Math.sin(turn) * across, z],
      turn: [0, 0, turn + (segment === 1 ? 0.75 : -0.3)],
      glow: 1.35,
    })
  })

export const ring = (radius: number, thickness: number, colour: string, at: Triple = [0, 0, 0], turn: Triple = [0, 0, 0], glow = 1.1) =>
  part(arc(radius, thickness, Math.PI * 2, 20), colour, { at, turn, glow })

export const rays = (count: number, radius: number, length: number, colour: string, at: Triple = [0, 0, 0], glow = 1.15) =>
  Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2
    const reach = radius + length / 2
    return part(cone(length * 0.16, length * (index % 2 ? 0.6 : 1), 4), colour, {
      at: [at[0] - Math.sin(angle) * reach, at[1] + Math.cos(angle) * reach, at[2]],
      turn: [0, 0, angle],
      glow,
    })
  })

export const orbit = (count: number, radius: number, shape: (index: number) => BufferGeometry[], turnsPerSecond: number, y = 0) => {
  const carried = Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2
    const item = assemble([], shape(index))
    item.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius)
    item.rotation.y = angle
    return floating(item, 0.09, angle * 2)
  })
  const carrier = assemble([], [], ...carried)
  carrier.position.y = y
  return spinning(carrier, turnsPerSecond)
}

export const shard = (size: number, colour: string, glow = 1.25) => part(gem(size), colour, { stretch: [0.55, 1.6, 0.4], glow })

export const feathers = (colour: string, tip: string, span: number) =>
  bothSides((side) =>
    [0, 1, 2, 3, 4].flatMap((index) => {
      const lift = 0.95 - index * 0.36
      const length = span * (1 - index * 0.13)
      const end: Triple = [side * length * Math.cos(lift), length * Math.sin(lift), -0.04 * index]
      return [
        part(membrane([[side * 0.04, 0.05, 0], [end[0] * 0.55, end[1] * 0.55 + span * 0.13, end[2]], end, [end[0] * 0.5, end[1] * 0.5 - span * 0.1, end[2]]]), index % 2 ? tip : colour, { glow: 1.05 }),
      ]
    }),
  )

export const wingPair = (colour: string, tip: string, span: number) => assemble([], feathers(colour, tip, span))

export const sunHalo = (radius: number) =>
  assemble([], [ring(radius, radius * 0.07, whiteGold), ring(radius * 0.76, radius * 0.035, gold), ...rays(12, radius, radius * 0.6, gold)])

export const axe = (metal: string, edge: string, edgeGlow = 1) =>
  [
    part(tube(0.07, 0.08, 1.6), wood),
    part(tube(0.1, 0.1, 0.18), gold, { at: [0, -0.8, 0] }),
    part(tube(0.11, 0.11, 0.34), darkSteel, { at: [0, 0.56, 0] }),
    part(tube(0.34, 0.34, 0.12, 8), metal, { at: [0.3, 0.56, 0], turn: [Math.PI / 2, 0, 0], stretch: [1, 1.35, 1] }),
    part(arc(0.38, 0.05, Math.PI * 0.85, 8), edge, { at: [0.33, 0.56, 0], turn: [0, 0, -Math.PI * 0.425], stretch: [1, 1.2, 1], glow: edgeGlow }),
    part(cone(0.12, 0.34, 4), metal, { at: [-0.24, 0.56, 0], turn: [0, 0, Math.PI / 2] }),
    part(cone(0.09, 0.26, 4), gold, { at: [0, 0.9, 0] }),
  ]
