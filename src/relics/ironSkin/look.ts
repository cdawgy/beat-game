import { ball, bothSides, box, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, gold } from '../../scene/items/pieces'
import { slab, strut, type Point } from '../../scene/items/relicShapes'

const gauntletCuff: Point[] = [[-0.62, -1.02], [0.62, -1.02], [0.34, -0.3], [-0.34, -0.3]]

const ironSkin = () =>
  assemble(
    [
      part(slab(gauntletCuff, 0.62, 0.1), '#7d8aa3'),
      part(box(1.34, 0.16, 0.82), '#dbe4f2', { at: [0, -1, 0] }),
      part(box(0.98, 0.12, 0.76), '#dbe4f2', { at: [0, -0.66, 0] }),
      part(tube(0.36, 0.36, 0.24, 8), '#4b556e', { at: [0, -0.24, 0] }),
      part(box(1.24, 0.7, 0.5), '#59647e', { at: [0, 0.28, -0.12] }),
      ...[0, 1, 2, 3].flatMap((finger) => {
        const x = -0.52 + finger * 0.345
        const lift = [0, 0.08, 0.06, -0.03][finger]
        return [
          part(tube(0.2, 0.2, 0.27, 7), '#dbe4f2', { at: [x, 0.76 + lift, 0.06], turn: [0, 0, Math.PI / 2] }),
          part(box(0.27, 0.4, 0.26), '#b4c0d4', { at: [x, 0.52 + lift, 0.24] }),
          part(box(0.25, 0.22, 0.2), '#8f9cb5', { at: [x, 0.2 + lift, 0.2] }),
        ]
      }),
      strut([0.6, -0.12, 0.02], [0.84, 0.24, 0.24], 0.17, 0.19, '#b4c0d4', 6),
      strut([0.86, 0.2, 0.26], [0.06, 0.14, 0.5], 0.19, 0.14, '#dbe4f2', 6),
      ...bothSides((side) => [part(ball(0.08), gold, { at: [side * 0.5, -1, 0.42] }), part(ball(0.07), gold, { at: [side * 0.34, -0.66, 0.4] })]),
    ],
    [part(gem(0.15), '#dfe9ff', { at: [0, -0.84, 0.4], stretch: [1.2, 1, 0.5], glow: 1.15 })],
  )

const ironPlates = ({ anatomy, mastery }: Wearing): Piece[] => {
  const lames = 2 + Math.round(mastery * 2)
  const skirtPlates = 4 + Math.round(mastery * 4)
  const breast: Point[] = [[0.03, -0.26], [0.03, 0.2], [0.3, 0.26], [0.36, 0], [0.24, -0.28]]
  const plates = assemble(
    [
      ...bothSides((side) => [
        part(slab(breast.map(([x, y]): Point => [side * x, y]), 0.08, 0.02), '#8894ac', { at: [0, 1.28, 0.47], turn: [-0.12, side * 0.5, 0] }),
        ...Array.from({ length: lames }, (_, index) => {
          const share = index / 3
          const width = 0.25 + mastery * 0.07 - index * 0.018
          return part(tube(width * 0.72, width, 0.17, 6), index % 2 ? '#5f6b85' : '#a3b0c6', { at: [side * (0.52 + share * 0.1), 1.44 - share * 0.42, 0.01 + share * 0.12], turn: [-0.25, 0, side * 0.25] })
        }),
        part(tube(0.2 + mastery * 0.03, 0.15, 0.2, 6), '#a3b0c6', { at: [side * 0.6, 0.94, 0.16], turn: [-0.25, 0, side * 0.15] }),
        part(box(0.2, 0.18, 0.22), '#5f6b85', { at: [side * 0.61, 0.8, 0.2] }),
      ]),
      ...Array.from({ length: skirtPlates }, (_, index) => {
        const angle = ((index + 0.5) / skirtPlates) * Math.PI * 2
        return part(box(0.34, 0.32 + mastery * 0.1, 0.07), index % 2 ? '#5f6b85' : '#8894ac', { at: [Math.sin(angle) * 0.55, 0.7, Math.cos(angle) * 0.52], turn: [-0.32, angle, 0] })
      }),
    ],
    mastery > 0.4 ? bothSides((side) => [part(gem(0.07 + mastery * 0.03), '#dfe9ff', { at: [side * 0.27, 1.4, 0.5], glow: 1.3 }), part(gem(0.08), '#dfe9ff', { at: [side * 0.62, 0.98, 0.36], glow: 1.3 })]) : [],
  )
  return [{ object: plates, parent: anatomy.body }]
}

export const look: RelicLook = { model: ironSkin, worn: ironPlates }
