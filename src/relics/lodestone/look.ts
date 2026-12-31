import { ball, bothSides, box, part } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble, floating } from '../../scene/items/model'
import { gem, gold, zigzag } from '../../scene/items/pieces'
import { slab, type Point } from '../../scene/items/relicShapes'

const magnetPoint = (radius: number, angle: number): Point => [Math.cos(angle) * radius, Math.sin(angle) * radius - 0.3]

const horseshoe = (outer: number, inner: number, legLength: number): Point[] => {
  const angles = Array.from({ length: 9 }, (_, index) => Math.PI + (index / 8) * Math.PI)
  return [[-outer, legLength], ...angles.map((angle) => magnetPoint(outer, angle)), [outer, legLength], [inner, legLength], ...angles.reverse().map((angle) => magnetPoint(inner, angle)), [-inner, legLength]]
}

const lodestone = () => {
  const pulled = (size: number, colour: string, x: number, y: number, phase: number) => {
    const treasure = assemble([], [part(gem(size), colour, { stretch: [0.8, 1.2, 0.8], glow: 1.25 })])
    treasure.position.set(x, y, 0.05)
    return floating(treasure, 0.08, phase)
  }
  return assemble(
    [
      part(slab(horseshoe(0.86, 0.42, 0.42), 0.36, 0.07), '#dc3346'),
      ...bothSides((side) => [part(box(0.46, 0.36, 0.5), '#e6ecf6', { at: [side * 0.64, 0.56, 0] }), part(box(0.5, 0.08, 0.54), '#8b94ab', { at: [side * 0.64, 0.38, 0] })]),
      part(ball(0.13), gold, { at: [0, -0.94, 0.24] }),
      ...bothSides((side) => [part(ball(0.09), gold, { at: [side * 0.5, -0.72, 0.24] })]),
    ],
    [...bothSides((side) => zigzag('#ffd0d4', [side * 0.64, 0.94, 0], 0.34, side * -0.3))],
    pulled(0.17, '#8ff4ff', 0, 0.62, 0),
    pulled(0.13, '#ffd45e', 0.12, 1.06, 1.6),
    pulled(0.12, '#8dff9a', -0.14, 0.18, 3),
  )
}

const magnetCollar = ({ anatomy, mastery }: Wearing): Piece[] => {
  const thickness = 0.16 + mastery * 0.08
  const outer = 0.68 + mastery * 0.08
  const magnet = assemble([
    part(slab(horseshoe(outer, 0.46, 0.22), thickness, 0.03), '#dc3346', { at: [0, 1.74, 0.18], turn: [Math.PI / 2, 0, 0] }),
    ...bothSides((side) => [part(box(outer - 0.42, thickness + 0.06, 0.24), '#9fabc0', { at: [side * (outer + 0.46) * 0.5, 1.74, 0.48] })]),
  ])
  const colours = ['#8ff4ff', '#ffd45e', '#8dff9a', '#ff9df0']
  const treasures = colours.slice(0, 1 + Math.round(mastery * 3)).map((colour, index) => {
    const treasure = assemble([], [part(gem(0.1 + mastery * 0.02), colour, { stretch: [0.8, 1.2, 0.8], glow: 1.3 })])
    treasure.position.set([0, -0.3, 0.3, 0][index], 1.76, [0.72, 0.86, 0.86, 1.02][index])
    return floating(treasure, 0.07, index * 1.5)
  })
  magnet.add(...treasures)
  return [{ object: magnet, parent: anatomy.body }]
}

export const look: RelicLook = { model: lodestone, worn: magnetCollar }
