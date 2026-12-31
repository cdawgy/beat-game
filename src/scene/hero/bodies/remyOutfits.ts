import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, box, cone, part, tube, type Triple } from '../../creatures/parts'
import { limb, mirror, sheet, spike } from '../../creatures/shapes'

export type RemyOutfit = { coat: string; lining: string; trim: string; button: string; paint: string; skin: string; hair: string; shade: string; eyes: string; lamp: string; glow: number }

const standIn = { paint: '#f4f6ff', skin: '#d89878', hair: '#2a2040', shade: '#34206a' }

export const remyOutfits: RemyOutfit[] = [
  { ...standIn, coat: '#2f7a86', lining: '#e0a850', trim: '#c8d0e0', button: '#ffd860', eyes: '#a0fff0', lamp: '#c8fff0', glow: 1 },
  { ...standIn, coat: '#2a828e', lining: '#eab254', trim: '#d0d8ea', button: '#ffdc60', eyes: '#b0fff4', lamp: '#d0fff2', glow: 1.05 },
  { ...standIn, coat: '#228c98', lining: '#f4bc58', trim: '#dce4f4', button: '#ffe064', eyes: '#c0fff6', lamp: '#d8fff4', glow: 1.1 },
  { ...standIn, coat: '#1a98a4', lining: '#ffc65c', trim: '#e8f0ff', button: '#ffe468', eyes: '#d0fff8', lamp: '#e0fff6', glow: 1.18 },
  { ...standIn, coat: '#10a6b2', lining: '#ffd064', trim: '#f4fbff', button: '#fff078', eyes: '#e8fffc', lamp: '#eafffa', glow: 1.25 },
]

export const torsoGeometry = ({ coat, lining, trim, button, skin, paint, glow }: RemyOutfit, rank: number): BufferGeometry[] => [
  part(tube(0.19, 0.27, 0.66, 6), coat, { at: [0, 1.33, 0], stretch: [1, 1, 0.75] }),
  part(box(0.13, 0.5, 0.05), paint, { at: [0, 1.4, 0.2], turn: [-0.08, 0, 0] }),
  part(tube(0.29, 0.29, 0.08, 6), trim, { at: [0, 1.08, 0], stretch: [1, 1, 0.8] }),
  ...[1.14, 1.32, 1.5].map((y) => part(ball(0.05), button, { at: [0.14, y, 0.22], glow: 1.8 * glow })),
  ...bothSides((side) => [
    part(box(0.36, 0.14, 0.4), coat, { at: [side * 0.34, 1.66, -0.02], turn: [0, 0, -side * 0.22] }),
    sheet([mirror(side, [0.08, 1.68, 0.2]), mirror(side, [0.34, 1.62, 0.17]), mirror(side, [0.12, 1.28, 0.25])], lining, glow),
    limb([side * 0.42, 1.62, 0], [side * 0.6, 1.3, 0.1], 0.11, 0.12, coat, 1, 6),
    limb([side * 0.6, 1.3, 0.1], [side * 0.72, 0.98, 0.28], 0.12, 0.18, coat, 1, 6),
    part(tube(0.19, 0.19, 0.09, 6), lining, { at: [side * 0.71, 1.0, 0.27], turn: [-0.45, 0, side * 0.3], glow }),
    part(ball(0.075), skin, { at: [side * 0.76, 0.9, 0.34] }),
    ...(rank > 1 ? [spike(mirror(side, [0.44, 1.68, -0.04]), mirror(side, [0.64 + rank * 0.03, 1.86 + rank * 0.03, -0.14]), 0.09, lining, glow * 1.3)] : []),
  ]),
  ...(rank > 2 ? [part(arc(0.2, 0.035, Math.PI * 2, 9), button, { at: [0, 1.7, 0], turn: [Math.PI / 2, 0, 0], glow: 1.8 })] : []),
]

export const headGeometry = ({ paint, skin, hair, eyes, lining, glow }: RemyOutfit, rank: number): BufferGeometry[] => [
  part(ball(0.3), skin, { at: [0.035, 0.04, 0], stretch: [0.9, 1, 0.92] }),
  part(ball(0.3), paint, { at: [-0.04, 0.04, 0.012], stretch: [0.9, 1, 0.92] }),
  part(ball(0.33), hair, { at: [0, 0.17, -0.08], stretch: [1, 0.85, 1] }),
  spike([0.05, 0.36, 0.1], [-0.34, 0.2, 0.3], 0.13, hair),
  spike([0.05, 0.38, 0], [0.42, 0.5 + rank * 0.02, 0.05], 0.13, hair),
  spike([0, 0.4, -0.1], [0.12, 0.7 + rank * 0.03, -0.3], 0.11, hair),
  part(box(0.09, 0.05, 0.04), eyes, { at: [-0.11, 0.07, 0.29], glow: 2.8 }),
  part(box(0.09, 0.05, 0.04), eyes, { at: [0.12, 0.07, 0.28], glow: 2.8 }),
  part(box(0.04, 0.22, 0.03), hair, { at: [-0.11, 0.06, 0.27] }),
  spike([0.29, 0.06, -0.02], [0.4, 0.14, -0.08], 0.05, skin),
  ...(rank > 3 ? [spike([-0.2, 0.3, -0.05], [-0.42, 0.62, -0.12], 0.07, lining, glow * 1.4)] : []),
]

export const cloakGeometry = ({ coat, lining, glow }: RemyOutfit, rank: number): BufferGeometry[] =>
  [-1, 1].flatMap((side) => {
    const length = 1.2 + rank * 0.06
    const outline: Triple[] = [mirror(side, [0.03, 0, 0.1]), mirror(side, [0.3, 0.02, 0.1]), mirror(side, [0.54 + rank * 0.03, -length, -0.16]), mirror(side, [0.3, -length * 0.86, -0.12]), mirror(side, [0.06, -length * 1.04, -0.14])]
    return [sheet(outline, coat), limb(mirror(side, [0.06, -length * 1.04, -0.14]), mirror(side, [0.54 + rank * 0.03, -length, -0.16]), 0.022, 0.022, lining, glow * 1.3)]
  })

export const legGeometry = ({ hair, trim, paint }: RemyOutfit, side: number): BufferGeometry[] => [
  limb([0, 0.1, 0], mirror(side, [0.03, -0.28, 0.06]), 0.09, 0.065, hair, 1, 6),
  limb(mirror(side, [0.03, -0.28, 0.06]), mirror(side, [0.04, -0.56, 0]), 0.065, 0.05, hair, 1, 6),
  part(box(0.16, 0.1, 0.34), side < 0 ? paint : trim, { at: mirror(side, [0.04, -0.6, 0.08]) }),
  part(cone(0.07, 0.16, 4), side < 0 ? paint : trim, { at: mirror(side, [0.04, -0.59, 0.3]), turn: [Math.PI / 2, 0, 0] }),
]

export const shadowGeometry = ({ shade }: RemyOutfit): BufferGeometry[] => [
  sheet([[0, 0, 0.1], [-0.16, 0, -0.45], [-0.5, 0, 0.35], [-0.26, 0, 0.55], [-0.66, 0, 0.6], [-0.2, 0, 0.82], [0, 0, 0.8], [0.2, 0, 0.82], [0.66, 0, 1.1], [0.28, 0, 0.55], [0.5, 0, 0.35], [0.16, 0, -0.45], [-0.16, 0, -0.45]], shade),
  sheet([[0, 0, 1.08], [-0.24, 0, 0.98], [-0.2, 0, 1.3], [-0.36, 0, 1.5], [0, 0, 1.4], [0.14, 0, 1.55], [0.24, 0, 1.1], [0.1, 0, 0.82], [-0.1, 0, 0.82], [-0.24, 0, 0.98]], shade),
]
