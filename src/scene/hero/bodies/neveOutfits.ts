import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, box, cone, part, tube } from '../../creatures/parts'
import { limb, mirror, ringOf, sheet, spike } from '../../creatures/shapes'

export type NeveOutfit = { coat: string; facet: string; fold: string; inside: string; trim: string; tear: string; skin: string; hair: string; eyes: string; lamp: string; glow: number }

const quiet = { inside: '#4c5478', skin: '#c8b4b8', hair: '#d8e4f4', eyes: '#2c3c6c' }

export const neveOutfits: NeveOutfit[] = [
  { ...quiet, coat: '#c4cee4', facet: '#dce4f4', fold: '#96a4c8', trim: '#8498c4', tear: '#58c8ff', lamp: '#c8e8ff', glow: 1 },
  { ...quiet, coat: '#c8d2e8', facet: '#e0e8f8', fold: '#98a8d0', trim: '#88a0d0', tear: '#60d0ff', lamp: '#c8ecff', glow: 1.05 },
  { ...quiet, coat: '#ccd6ec', facet: '#e4ecfa', fold: '#9cacd8', trim: '#8cacdc', tear: '#68d8ff', lamp: '#d0f0ff', glow: 1.1 },
  { ...quiet, coat: '#d0daf0', facet: '#e8f0fc', fold: '#a0b4e0', trim: '#90b8e8', tear: '#70e0ff', lamp: '#d8f4ff', glow: 1.15 },
  { ...quiet, coat: '#d4def4', facet: '#eef4ff', fold: '#a4bce8', trim: '#98c8f4', tear: '#80ecff', lamp: '#e0f8ff', glow: 1.2 },
]

export const torsoGeometry = ({ coat, facet, fold, trim, tear, skin, glow }: NeveOutfit, rank: number): BufferGeometry[] => [
  part(tube(0.24, 0.33, 0.55, 6), coat, { at: [0, 1.45, 0] }),
  part(tube(0.33, 0.56, 0.62, 6), coat, { at: [0, 0.88, 0] }),
  ...ringOf(8, (angle, index) =>
    spike([Math.sin(angle) * 0.4, 0.92, Math.cos(angle) * 0.4], [Math.sin(angle) * 0.62, 0.34 + (index % 2) * 0.1, Math.cos(angle) * 0.62], 0.2, index % 2 ? fold : facet, 1, 3),
  ),
  ...bothSides((side) => [
    limb([side * 0.27, 1.66, 0], [side * 0.48, 1.25, 0.12], 0.11, 0.15, facet),
    limb([side * 0.48, 1.25, 0.12], [side * 0.1, 1.16, 0.4], 0.15, 0.11, coat),
    part(ball(0.07), skin, { at: [side * 0.06, 1.17, 0.44] }),
    spike(mirror(side, [0.24, 1.66, -0.02]), mirror(side, [0.55 + rank * 0.03, 1.8 + rank * 0.02, -0.18]), 0.11, rank > 1 ? facet : fold),
  ]),
  limb([-0.14, 1.72, 0.24], [0, 1.45, 0.36], 0.012, 0.012, trim, 1, 4),
  limb([0.14, 1.72, 0.24], [0, 1.45, 0.36], 0.012, 0.012, trim, 1, 4),
  part(cone(0.085, 0.16, 5), tear, { at: [0, 1.4, 0.38], glow: 2 * glow }),
  part(ball(0.085), tear, { at: [0, 1.31, 0.38], glow: 2 * glow }),
  ...ringOf(6, (angle) => part(box(0.09, 0.09, 0.04), trim, { at: [Math.sin(angle) * 0.47, 0.72, Math.cos(angle) * 0.47], turn: [0, angle, Math.PI / 4], glow: glow * (rank > 2 ? 1.6 : 1) })),
]

export const headGeometry = ({ coat, facet, fold, inside, skin, hair, eyes, trim, tear, glow }: NeveOutfit, rank: number): BufferGeometry[] => [
  part(ball(0.25), skin, { at: [0, 0, 0.06], stretch: [0.92, 1, 0.85] }),
  part(ball(0.37), coat, { at: [0, 0.08, -0.1], stretch: [1, 1.05, 0.95] }),
  part(arc(0.29, 0.07, Math.PI * 2, 8), facet, { at: [0, 0.02, 0.18], stretch: [1, 1.12, 1] }),
  part(arc(0.24, 0.025, Math.PI * 2, 8), inside, { at: [0, 0.01, 0.23], stretch: [1, 1.12, 1] }),
  spike([0, 0.3, -0.1], [0, 0.78 + rank * 0.03, -0.38], 0.2, fold),
  part(box(0.3, 0.11, 0.08), hair, { at: [0, 0.17, 0.27], turn: [-0.2, 0, 0.05] }),
  ...bothSides((side) => [
    part(box(0.075, 0.03, 0.03), eyes, { at: [side * 0.085, 0.02, 0.285] }),
    limb([side * 0.18, 0.1, 0.22], [side * 0.22, -0.34, 0.24], 0.05, 0.02, hair),
  ]),
  ...(rank > 2 ? [part(ball(0.06), tear, { at: [0, 0.34, 0.24], glow: 2 * glow })] : []),
  part(box(0.1, 0.02, 0.02), trim, { at: [0, -0.11, 0.27] }),
]

export const cloakGeometry = ({ facet, fold, coat, tear, glow }: NeveOutfit, rank: number): BufferGeometry[] => [
  ...[-2, -1, 0, 1, 2].map((step) => {
    const x = step * 0.17
    const long = 0.95 + (step % 2 ? 0.22 : 0) + rank * 0.04
    return sheet([[x * 0.6, 0.1, 0], [x - 0.13, -long * 0.55, -0.22], [x * 1.7, -long, -0.34], [x + 0.13, -long * 0.55, -0.22], [x * 0.6, 0.1, 0]], step % 2 ? fold : step ? coat : facet)
  }),
  ...(rank > 0 ? [-0.34, 0.34] : []).map((x) => part(box(0.07, 0.07, 0.04), tear, { at: [x, -1.0 - rank * 0.04, -0.34], turn: [0, 0, Math.PI / 4], glow: 1.6 * glow })),
]

export const legGeometry = ({ fold, trim, inside }: NeveOutfit): BufferGeometry[] => [
  part(tube(0.09, 0.08, 0.5, 6), inside, { at: [0, -0.22, 0] }),
  part(tube(0.12, 0.1, 0.14, 6), fold, { at: [0, -0.5, 0] }),
  part(box(0.17, 0.11, 0.3), trim, { at: [0, -0.6, 0.06] }),
]
