import { arc, ball, bothSides, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { darkSteel, gem, steel } from '../../scene/items/pieces'
import { slab, strut, taperedPath, type Point } from '../../scene/items/relicShapes'

const vampireFang = () => {
  const wing: Point[] = [[0, 0.3], [0.34, 0.5], [0.62, 0.92], [1.2, 0.98], [1.16, 0.44], [0.94, 0.56], [0.78, 0.16], [0.54, 0.34], [0.34, -0.02], [0, 0.08]]
  const curve: Triple[] = [[0, 0.2, 0.04], [0.03, -0.24, 0.1], [0, -0.64, 0.08], [-0.12, -1.02, 0]]
  return assemble(
    [
      ...taperedPath(curve, 0.32, 0.02, '#fff4dc', 6),
      part(tube(0.36, 0.38, 0.3, 7), steel, { at: [0, 0.26, 0.04] }),
      part(tube(0.41, 0.41, 0.08, 7), darkSteel, { at: [0, 0.12, 0.04] }),
      part(arc(0.17, 0.05, Math.PI * 2, 9), steel, { at: [0, 0.58, 0] }),
      ...bothSides((side) => [
        part(slab(wing.map(([x, y]): Point => [side * x, y]), 0.08), '#a31f3c', { at: [side * 0.22, 0, -0.02], turn: [0, side * 0.15, 0] }),
        strut([side * 0.3, 0.38, 0.06], [side * 0.84, 0.92, 0.02], 0.055, 0.035, '#5c1428'),
        strut([side * 0.84, 0.92, 0.02], [side * 1.4, 0.96, -0.12], 0.045, 0.02, '#5c1428'),
        strut([side * 0.84, 0.92, 0.02], [side * 1.1, 0.5, -0.06], 0.035, 0.015, '#5c1428'),
      ]),
    ],
    [
      part(gem(0.17), '#ff2d4f', { at: [0, 0.27, 0.4], stretch: [1, 1.1, 0.6], glow: 1.35 }),
      part(ball(0.12), '#ff2d4f', { at: [-0.12, -1.24, 0], glow: 1.2 }),
      part(cone(0.1, 0.22, 5), '#ff2d4f', { at: [-0.12, -1.1, 0], glow: 1.2 }),
    ],
  )
}

const fangCollar = ({ anatomy, mastery }: Wearing): Piece[] => {
  const height = 0.85 + mastery * 0.4
  const outline: Point[] = [[0, 0], [0.52, 0], [0.84, height], [0.42, height * 0.62], [0, height * 0.42]]
  const lining = outline.map(([x, y]): Point => [x * 0.88, y * 0.9 + 0.02])
  const fangLength = 0.3 + mastery * 0.2
  const collar = assemble(
    bothSides((side) => [
      part(slab(outline.map(([x, y]): Point => [side * x, y]), 0.07), '#4a2440', { at: [0, 1.5, -0.5], turn: [-0.2, side * -0.62, 0] }),
      part(slab(lining.map(([x, y]): Point => [side * x, y]), 0.05), '#d0274a', { at: [0, 1.5, -0.45], turn: [-0.2, side * -0.62, 0] }),
      ...taperedPath([[side * 0.3, 1.62, 0.42], [side * 0.34, 1.62 - fangLength * 0.55, 0.55], [side * 0.27, 1.62 - fangLength, 0.56]], 0.11, 0.01, '#fff4dc', 5),
      part(ball(0.12), '#c3cbdc', { at: [side * 0.3, 1.64, 0.4] }),
    ]),
    [part(gem(0.11 + mastery * 0.05), '#ff2d4f', { at: [0, 1.6, 0.46], stretch: [1, 1.3, 0.7], glow: 1.35 })],
  )
  return [{ object: collar, parent: anatomy.body }]
}

export const look: RelicLook = { model: vampireFang, worn: fangCollar }
