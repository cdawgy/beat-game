import { part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, gold } from '../../scene/items/pieces'
import { slab, strut, type Point } from '../../scene/items/relicShapes'

const quillFeather = (glow = 1) => {
  const vane: Point[] = [[0, 0], [0.24, 0.3], [0.34, 0.72], [0.24, 0.8], [0.35, 0.92], [0.32, 1.3], [0.14, 1.66], [-0.06, 1.86], [-0.2, 1.4], [-0.12, 1.32], [-0.26, 1.2], [-0.27, 0.62], [-0.16, 0.24]]
  return [part(slab(vane, 0.07), '#fff6de', { glow }), part(slab(vane.map(([x, y]): Point => [x * 0.55 + 0.02, y * 0.55 + 0.82]), 0.1), '#e8c98a', { glow }), strut([0, -0.62, 0], [0.03, 1.5, 0], 0.05, 0.025, '#c9964a', 5, glow)]
}

const scholarsQuill = () => {
  const feather = assemble(quillFeather())
  feather.position.set(0.05, -0.2, 0)
  feather.rotation.z = -0.42
  return assemble(
    [
      part(tube(0.46, 0.62, 0.56, 6), '#4d5fb0', { at: [-0.16, -0.72, 0] }),
      part(tube(0.24, 0.46, 0.16, 6), '#6076cc', { at: [-0.16, -0.38, 0] }),
      part(tube(0.3, 0.3, 0.12, 6), gold, { at: [-0.16, -0.26, 0] }),
      part(tube(0.66, 0.68, 0.12, 6), gold, { at: [-0.16, -1, 0] }),
    ],
    [
      part(tube(0.22, 0.22, 0.02, 6), '#8fb0ff', { at: [-0.16, -0.19, 0], glow: 1.3 }),
      part(gem(0.17), '#ffe08a', { at: [-0.16, -0.7, 0.54], stretch: [1, 1.2, 0.5], glow: 1.3 }),
    ],
    feather,
  )
}

const quillInHood = ({ anatomy, mastery }: Wearing): Piece[] =>
  [0, 1, 2].slice(0, 1 + Math.round(mastery * 2)).map((index) => {
    const feather = assemble(quillFeather(0.4), [part(gem(0.1), '#ffe08a', { at: [0, -0.6, 0], glow: 1.4 })])
    feather.scale.setScalar(0.58 + mastery * 0.16 - index * 0.14)
    feather.rotation.set(-0.55 - index * 0.35, 0.35, 0.36 + index * 0.24)
    feather.position.set(-0.4, 0.42 - index * 0.1, -0.12 - index * 0.08)
    return { object: feather, parent: anatomy.head }
  })

export const look: RelicLook = { model: scholarsQuill, worn: quillInHood }
