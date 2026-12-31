import { arc, bothSides, box, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, ring } from '../../scene/items/pieces'
import { slab, strut, type Point } from '../../scene/items/relicShapes'

const mailHalf: Point[] = [[0, 0.4], [0.28, 0.84], [0.76, 0.76], [1.18, 0.14], [0.86, -0.08], [0.6, 0.22], [0.5, -0.5], [0.8, -1.1], [0.52, -0.92], [0.28, -1.14], [0, -0.94]]

const thornedMail = () => {
  const links = [-0.78, -0.3, -0.06, 0.18].flatMap((y, row) =>
    [-2, -1, 0, 1, 2].filter((column) => row % 2 === 0 || column < 2).map((column) => part(arc(0.11, 0.035, Math.PI * 2, 6), row % 2 ? '#f0b98a' : '#c98452', { at: [(column + (row % 2) / 2) * 0.2, y, 0.36] })),
  )
  const spike = (x: number, y: number, turn: number, length: number, z = 0) => part(cone(0.13, length, 4), '#ffe3bd', { at: [x - Math.sin(turn) * length * 0.5, y + Math.cos(turn) * length * 0.5, z], turn: [0, 0, turn] })
  return assemble(
    [
      part(slab([...mailHalf, ...mailHalf.slice(1, -1).reverse().map(([x, y]): Point => [-x, y])], 0.5, 0.08), '#8c5231'),
      ...links,
      part(box(1.12, 0.16, 0.64), '#5e3622', { at: [0, -0.5, 0] }),
      ...bothSides((side) => [
        spike(side * 0.46, 0.76, side * -0.12, 0.5),
        spike(side * 0.8, 0.66, side * -0.62, 0.56),
        spike(side * 1.02, 0.36, side * -1.1, 0.48),
        spike(side * 0.46, -0.14, side * -1.6, 0.5),
        ...[-0.24, 0.3].map((y) => part(cone(0.1, 0.42, 4), '#ffe3bd', { at: [side * 0.32, y, 0.52], turn: [Math.PI / 2, 0, 0] })),
      ]),
    ],
    [part(gem(0.15), '#ff8a4a', { at: [0, -0.5, 0.36], glow: 1.35 }), ring(0.2, 0.03, '#ffb27a', [0, -0.5, 0.35])],
  )
}

const brambleCoils = ({ anatomy, mastery }: Wearing): Piece[] => {
  const joints = 11
  const coil = (level: number) => {
    const lean = level % 2 ? 0.2 : -0.2
    const pointAt = (index: number): Triple => {
      const angle = (index / joints) * Math.PI * 2 + level * 0.3
      return [Math.sin(angle) * 0.76, 1.2 + [0, 0.24, -0.24][level] + Math.sin(angle) * lean, Math.cos(angle) * 0.6]
    }
    return Array.from({ length: joints }, (_, index) => {
      const [x, y, z] = pointAt(index)
      const reach = 1 + (0.32 + mastery * 0.26) * (index % 2 ? 0.75 : 1)
      return [strut([x, y, z], pointAt(index + 1), 0.06, 0.06, index % 2 ? '#8c5231' : '#b06a3e', 5), strut([x, y, z], [x * reach, y + 0.09, z * reach], 0.075, 0.005, '#ffe3bd', 4)]
    }).flat()
  }
  const coils = Array.from({ length: 1 + Math.round(mastery * 2) }, (_, level) => coil(level)).flat()
  const mail = [
    part(tube(0.41, 0.51, 0.62, 9), '#a8683f', { at: [0, 1.22, 0] }),
    ...[1.06, 1.22, 1.38].map((height) => part(arc(0.5 - (height - 1.06) * 0.2, 0.03, Math.PI * 2, 9), '#e0a070', { at: [0, height, 0], turn: [Math.PI / 2, 0, 0] })),
  ]
  return [{ object: assemble([...mail, ...coils]), parent: anatomy.body }]
}

export const look: RelicLook = { model: thornedMail, worn: brambleCoils }
