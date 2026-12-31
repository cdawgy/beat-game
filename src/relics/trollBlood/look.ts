import { ball, bothSides, box, part, tube, type Triple } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble, floating } from '../../scene/items/model'
import { gem, wood } from '../../scene/items/pieces'
import { slab, taperedPath, type Point } from '../../scene/items/relicShapes'

const trollBlood = () => {
  const bubble = (radius: number, at: Triple, phase: number) => {
    const drop = assemble([], [part(ball(radius), '#9dff6a', { glow: 1.2 })])
    drop.position.set(...at)
    return floating(drop, 0.07, phase)
  }
  return assemble(
    [
      part(tube(0.24, 0.3, 0.5, 7), '#d5efe2', { at: [0, 0.42, 0] }),
      part(tube(0.36, 0.36, 0.12, 8), '#e9fff2', { at: [0, 0.66, 0] }),
      part(tube(0.24, 0.2, 0.26, 7), wood, { at: [0, 0.82, 0] }),
      part(tube(0.42, 0.68, 0.34, 8), '#d5efe2', { at: [0, 0.08, 0] }),
      part(tube(0.45, 0.6, 0.12, 8), '#3a4a34', { at: [0, -1.02, 0] }),
      ...bothSides((side) => [
        part(slab(([[0, -0.2], [0.34, -0.12], [0.86, 0.3], [0.4, 0.26], [0, 0.2]] as Point[]).map(([x, y]): Point => [x * side, y]), 0.12, 0.03), '#4fae3c', { at: [side * 0.6, -0.3, 0], turn: [0, side * 0.2, 0] }),
        ...taperedPath([[side * 0.26, -0.72, 0.6], [side * 0.34, -0.52, 0.76], [side * 0.3, -0.26, 0.8]], 0.1, 0.015, '#fff0cf', 5),
      ]),
      part(ball(0.17), '#4fae3c', { at: [0, -0.4, 0.74], stretch: [0.9, 1.1, 1] }),
      part(box(0.56, 0.07, 0.1), '#27541f', { at: [0, -0.7, 0.62] }),
      part(tube(0.34, 0.34, 0.16, 8), '#6a4a2c', { at: [0, 0.3, 0] }),
    ],
    [
      part(tube(0.7, 0.76, 0.34, 8), '#57c944', { at: [0, -0.24, 0] }),
      part(tube(0.76, 0.5, 0.56, 8), '#3fa436', { at: [0, -0.69, 0] }),
      part(tube(0.7, 0.7, 0.06, 8), '#b6ff7a', { at: [0, -0.07, 0], glow: 1.15 }),
      ...bothSides((side) => [part(gem(0.12), '#fff3a0', { at: [side * 0.3, -0.24, 0.68], stretch: [1.2, 0.8, 0.6], glow: 1.4 })]),
    ],
    bubble(0.13, [0.14, 1.12, 0], 0),
    bubble(0.09, [-0.12, 1.32, 0.05], 2),
  )
}

const hipFlasks = ({ anatomy, mastery }: Wearing): Piece[] => {
  const size = 0.19 + mastery * 0.06
  const angles = [0.75, -0.75, 1.75, -1.75, 0].slice(0, 2 + Math.round(mastery * 3))
  const places = angles.map((angle): Triple => [Math.sin(angle) * 0.68, 0.62, Math.cos(angle) * 0.62])
  const glass = places.flatMap(([x, y, z]) => [
    part(tube(size * 0.4, size * 0.55, size * 0.9, 6), '#d5efe2', { at: [x, y + size * 1.1, z] }),
    part(tube(size * 0.45, size * 0.4, size * 0.5, 6), wood, { at: [x, y + size * 1.7, z] }),
  ])
  const blood = places.flatMap(([x, y, z]) => [part(tube(size * 0.8, size, size * 0.8, 7), '#7dea55', { at: [x, y + size * 0.4, z] }), part(tube(size, size * 0.55, size * 0.7, 7), '#4fbf3c', { at: [x, y - size * 0.35, z] })])
  const strap = [part(tube(0.53, 0.55, 0.1, 9), '#6a4a2c', { at: [0, 0.8, 0] })]
  const bubbles = places.slice(0, 1 + Math.round(mastery * 3)).map(([x, y, z], index) => {
    const bubble = assemble([], [part(ball(0.05 + mastery * 0.02), '#b6ff7a', { glow: 1.25 })])
    bubble.position.set(x * 1.05, y + size * 2.7, z * 1.05)
    return floating(bubble, 0.1, index * 1.7)
  })
  return [{ object: assemble([...glass, ...strap], blood, ...bubbles), parent: anatomy.body }]
}

export const look: RelicLook = { model: trollBlood, worn: hipFlasks }
