import { arc, ball, bothSides, box, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, gold, leather, steel, whiteGold } from '../../scene/items/pieces'

const giantsBelt = () =>
  assemble(
    [
      part(tube(0.92, 0.92, 0.46, 12), leather, { stretch: [1, 1, 0.55] }),
      part(tube(0.95, 0.95, 0.08, 12), '#6e3f24', { at: [0, 0.22, 0], stretch: [1, 1, 0.55] }),
      part(tube(0.95, 0.95, 0.08, 12), '#6e3f24', { at: [0, -0.22, 0], stretch: [1, 1, 0.55] }),
      part(box(0.82, 0.72, 0.14), gold, { at: [0, 0, 0.55] }),
      part(box(0.52, 0.42, 0.18), '#6e3f24', { at: [0, 0, 0.57] }),
      part(box(0.1, 0.46, 0.22), whiteGold, { at: [0, 0, 0.61] }),
      ...bothSides((side) => [0.55, 0.78].map((x) => part(ball(0.07), steel, { at: [side * x, 0, x > 0.7 ? 0.34 : 0.44] }))),
    ],
    [...bothSides((side) => [part(gem(0.09), '#ff9d7d', { at: [side * 0.3, 0.25, 0.64], glow: 1.3 }), part(gem(0.09), '#ff9d7d', { at: [side * 0.3, -0.25, 0.64], glow: 1.3 })])],
  )

const belt = ({ anatomy, mastery }: Wearing): Piece[] => {
  const waist = assemble(
    [part(tube(0.52, 0.54, 0.24, 8), leather, { at: [0, 0.9, 0] }), part(box(0.42, 0.36, 0.1), gold, { at: [0, 0.9, 0.53] }), part(box(0.42, 0.36, 0.1), gold, { at: [0, 0.9, -0.53] })],
    [part(gem(0.11), '#ff9d7d', { at: [0, 0.9, 0.62], glow: 1.3 })],
  )
  const shoulders = assemble(
    bothSides((side) => [
      part(ball(0.3 + mastery * 0.08), '#8a6a52', { at: [side * 0.54, 1.58, 0], stretch: [1, 0.75, 1.1] }),
      part(arc(0.3 + mastery * 0.08, 0.05, Math.PI * 2, 10), gold, { at: [side * 0.54, 1.52, 0], turn: [Math.PI / 2, 0, 0] }),
    ]),
  )
  return [{ object: waist, parent: anatomy.body }, { object: shoulders, parent: anatomy.body }]
}

export const look: RelicLook = { model: giantsBelt, worn: belt }
