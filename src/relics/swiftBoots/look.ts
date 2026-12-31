import { ball, bothSides, box, cone, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, gold } from '../../scene/items/pieces'
import { plume, slab, strut, type Point } from '../../scene/items/relicShapes'

const bootSide: Point[] = [[-0.44, -0.72], [0.62, -0.72], [0.98, -0.6], [1.12, -0.28], [0.94, -0.36], [0.66, -0.24], [0.28, 0], [0.22, 0.96], [-0.42, 0.96], [-0.36, -0.1]]

const swiftBoots = () =>
  assemble(
    [
      part(slab(bootSide, 0.42, 0.07), '#3f93d4'),
      part(box(0.62, 0.16, 0.6), '#7a4a2a', { at: [0.42, -0.8, 0] }),
      part(box(0.36, 0.26, 0.58), '#7a4a2a', { at: [-0.28, -0.84, 0] }),
      part(tube(0.52, 0.42, 0.3, 8), '#eaf6ff', { at: [-0.1, 1.02, 0], stretch: [1, 1, 0.9] }),
      part(tube(0.46, 0.46, 0.1, 8), gold, { at: [-0.1, 0.82, 0], stretch: [1, 1, 0.9] }),
      part(box(0.84, 0.13, 0.6), gold, { at: [0, -0.12, 0], turn: [0, 0, -0.3] }),
      part(ball(0.12), gold, { at: [1.12, -0.22, 0] }),
    ],
    [
      ...bothSides((side) =>
        [0, 1, 2, 3].map((index) => part(slab(plume(1.3 - index * 0.2, 0.36), 0.05), index % 2 ? '#8fe0ff' : '#ffffff', { at: [-0.14, 0.06 - index * 0.05, side * (0.36 + index * 0.02)], turn: [0, 0, 0.98 + index * 0.27], glow: 1.05 })),
      ),
      part(gem(0.13), '#8fe0ff', { at: [0.08, -0.14, 0.33], glow: 1.4 }),
    ],
  )

const windBoots = ({ anatomy, mastery }: Wearing): Piece[] =>
  anatomy.legs.map((leg, index) => {
    const side = index ? 1 : -1
    const streaks = Array.from({ length: 1 + Math.round(mastery * 3) }, (_, streak) => {
      const length = 0.45 + mastery * 0.5 - streak * 0.08
      const height = -0.56 + streak * 0.13
      return strut([side * (0.04 + streak * 0.03), height, -0.16], [side * (0.1 + streak * 0.07), height + 0.12, -0.16 - length], 0.07, 0.008, streak % 2 ? '#ffffff' : '#8fe0ff', 4, 1.15)
    })
    const boot = assemble(
      [
        part(tube(0.17, 0.16, 0.4, 7), '#2f7fc4', { at: [side * 0.03, -0.24, 0.02], stretch: [1, 1, 1.2] }),
        part(box(0.29, 0.22, 0.56), '#2f7fc4', { at: [side * 0.03, -0.5, 0.12] }),
        part(cone(0.15, 0.34, 4), '#4a9fe0', { at: [side * 0.03, -0.45, 0.5], turn: [1.05, 0, 0] }),
        part(tube(0.2 + mastery * 0.04, 0.17, 0.14, 7), '#b9d3e6', { at: [side * 0.05, -0.02, 0.02], stretch: [1, 1, 1.2] }),
        part(tube(0.19, 0.19, 0.05, 7), gold, { at: [side * 0.04, -0.12, 0.02], stretch: [1, 1, 1.2] }),
        part(box(0.31, 0.07, 0.36), gold, { at: [side * 0.03, -0.37, 0.06], turn: [-0.35, 0, 0] }),
        part(ball(0.06 + mastery * 0.03), gold, { at: [side * 0.03, -0.35, 0.66] }),
      ],
      [part(box(0.31, 0.05, 0.6), '#6fd0ff', { at: [side * 0.03, -0.615, 0.12] }), ...streaks],
    )
    return { object: boot, parent: leg }
  })

export const look: RelicLook = { model: swiftBoots, worn: windBoots }
