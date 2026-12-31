import { arc, ball, bothSides, box, cone, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { plume, slab, type Point } from '../../scene/items/relicShapes'

const cloakHalf: Point[] = [[0, 0.62], [0.42, 0.46], [0.62, 0.12], [0.98, -1], [0.72, -0.86], [0.5, -1.08], [0.3, -0.88], [0.12, -1.02]]

const wanderersCloak = () => {
  const back = part(tube(0.4, 0.94, 1.5, 9), '#5d8269', { at: [0, -0.3, -0.08], stretch: [1, 1, 0.5] })
  const tatters = Array.from({ length: 9 }, (_, index) => {
    const angle = ((index + 0.5) / 9) * Math.PI * 2
    return part(cone(0.32, 0.36 + (index % 3) * 0.1, 3), index % 2 ? '#5d8269' : '#4c6d57', { at: [Math.sin(angle) * 0.8, -1.14 - (index % 3) * 0.05, Math.cos(angle) * 0.4 - 0.08], turn: [Math.PI, angle, 0], stretch: [1, 1, 0.5] })
  })
  return assemble(
    [
      back,
      ...tatters,
      ...bothSides((side) => [part(slab(cloakHalf.map(([x, y]): Point => [side * (x + 0.1), y]), 0.1), side > 0 ? '#86ab90' : '#7a9f86', { at: [0, 0, 0.4], turn: [-0.16, side * 0.24, 0] })]),
      part(ball(0.56), '#86ab90', { at: [0, 0.82, -0.08], stretch: [0.95, 1.05, 1] }),
      part(cone(0.34, 0.8, 5), '#7a9f86', { at: [0, 1.12, -0.46], turn: [-0.95, 0, 0] }),
      part(tube(0.34, 0.34, 0.2, 7), '#1d2a2c', { at: [0, 0.76, 0.4], turn: [Math.PI / 2, 0, 0], stretch: [1, 1.2, 1] }),
      part(arc(0.38, 0.085, Math.PI * 2, 7), '#b9d6b8', { at: [0, 0.76, 0.48], stretch: [1, 1.2, 1] }),
      part(box(0.42, 0.36, 0.08), '#c9a46a', { at: [-0.52, -0.5, 0.5], turn: [-0.16, -0.24, 0.25] }),
    ],
    [
      ...bothSides((side) => [part(slab(plume(0.4, 0.26), 0.08), '#ffd45e', { at: [0, 0.2, 0.56], turn: [0, 0, side * 0.75], glow: 1.1 }), part(box(0.1, 0.07, 0.05), '#bdf5d0', { at: [side * 0.13, 0.76, 0.52], glow: 1.4 })]),
    ],
  )
}

const wandererHoodAndCloak = ({ anatomy, mastery }: Wearing): Piece[] => {
  const length = 1.22 + mastery * 0.26
  const width = 0.76 + mastery * 0.2
  const tatterCount = 7
  const backAt = (share: number) => -0.08 - 0.345 * (0.5 + (width - 0.5) * share)
  const cloth = assemble(
    [
      part(tube(0.5, width, length, 8), '#4a7359', { at: [0, 0.04 - length / 2, -0.09], stretch: [1, 1, 0.36] }),
      ...Array.from({ length: tatterCount }, (_, index) => {
        const across = (index / (tatterCount - 1)) * 2 - 1
        return part(cone(0.2, 0.34 + (index % 2) * 0.16, 3), index % 2 ? '#35543f' : '#4a7359', { at: [across * width * 0.86, -length - 0.1, -0.08 - (1 - across * across) * 0.2], turn: [Math.PI, 0, 0], stretch: [1, 1, 0.4] })
      }),
      part(box(0.32, 0.3, 0.06), '#c9a46a', { at: [-0.18, -length * 0.6, backAt(0.6)], turn: [0.06, 0, 0.3] }),
      part(box(0.24, 0.26, 0.06), '#9a6f8c', { at: [0.17, -length * 0.36, backAt(0.36)], turn: [0.06, 0, -0.2] }),
    ],
    mastery > 0.4 ? [-0.5, 0, 0.5].map((across) => part(slab(plume(0.3, 0.2), 0.05), '#ffd45e', { at: [across * width, -length * 0.94, backAt(0.92) + Math.abs(across) * 0.12], glow: 1.15 })) : [],
  )
  const hood = assemble([
    part(ball(0.53), '#5f8a6c', { at: [0, 0.16, -0.16] }),
    part(cone(0.45, 1.05 + mastery * 0.2, 6), '#4a7359', { at: [0, 0.42, -0.46 - mastery * 0.08], turn: [-1, 0, 0] }),
    part(arc(0.38, 0.09, Math.PI, 8), '#a5c49a', { at: [0, 0.12, 0.27], turn: [-0.35, 0, 0] }),
  ])
  const mantle = assemble(
    [part(tube(0.38, 0.72 + mastery * 0.08, 0.36, 9), '#5f8a6c', { at: [0, 1.54, -0.04], stretch: [1, 1, 0.78] })],
    bothSides((side) => [part(slab(plume(0.3, 0.2), 0.07), '#ffd45e', { at: [0, 1.48, 0.5], turn: [-0.4, 0, side * 0.8], glow: 1.1 })]),
  )
  return [{ object: cloth, parent: anatomy.cloak }, { object: hood, parent: anatomy.head }, { object: mantle, parent: anatomy.body }]
}

export const look: RelicLook = { model: wanderersCloak, worn: wandererHoodAndCloak }
