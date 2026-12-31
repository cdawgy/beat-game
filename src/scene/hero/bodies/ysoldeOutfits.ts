import { ball, bothSides, box, combine, cone, part, tube } from '../../creatures/parts'
import { limb, sheet } from '../../creatures/shapes'

export type CourtOutfit = { cape: string; lining: string; collar: string; bodice: string; trim: string; hose: string; hair: string; eyes: string; lamp: string }

export const courtOutfits: CourtOutfit[] = [
  { cape: '#3c2450', lining: '#9c1840', collar: '#b81c48', bodice: '#55366c', trim: '#c8c4d8', hose: '#382448', hair: '#e8e4f4', eyes: '#ff70a0', lamp: '#f0d0ff' },
  { cape: '#46285c', lining: '#a81c46', collar: '#c41e4c', bodice: '#60407a', trim: '#dcd8ec', hose: '#3e2850', hair: '#eeeaf8', eyes: '#ff80ac', lamp: '#f4d8ff' },
  { cape: '#502e68', lining: '#b4204c', collar: '#cc2252', bodice: '#6c4888', trim: '#e8c878', hose: '#452c58', hair: '#f4f0fc', eyes: '#ff94ba', lamp: '#f8e0ff' },
  { cape: '#5a3474', lining: '#c02454', collar: '#d42658', bodice: '#785296', trim: '#f4d474', hose: '#4c3262', hair: '#f8f6ff', eyes: '#ffb0cc', lamp: '#fce8ff' },
  { cape: '#663c84', lining: '#d02c5e', collar: '#e02e62', bodice: '#865ea6', trim: '#ffe488', hose: '#56386e', hair: '#ffffff', eyes: '#ffd4e4', lamp: '#fff0ff' },
]

const skin = '#f4e4ec'

export const torsoGeometry = ({ bodice, trim, lining, collar }: CourtOutfit, rank: number) =>
  combine([
    part(tube(0.24, 0.17, 0.62, 7), bodice, { at: [0, 1.38, 0], stretch: [1.1, 1, 0.82] }),
    part(tube(0.18, 0.36, 0.34, 7), bodice, { at: [0, 0.95, 0], stretch: [1, 1, 0.82] }),
    part(tube(0.2, 0.2, 0.1, 7), trim, { at: [0, 1.11, 0], stretch: [1, 1, 0.85] }),
    part(box(0.07, 0.56, 0.05), lining, { at: [0, 1.4, 0.2], turn: [0.05, 0, 0] }),
    part(ball(0.08), trim, { at: [0, 1.64, 0.22], glow: rank > 1 ? 1.5 : 1.1 }),
    sheet([[0, 1.66, -0.2], [-0.5, 1.85, 0.05], [-0.56, 2.45, -0.18], [-0.26, 2.3, -0.36], [0, 2.55, -0.42], [0.26, 2.3, -0.36], [0.56, 2.45, -0.18], [0.5, 1.85, 0.05]], collar, 1.1),
    ...(rank > 2 ? bothSides((side) => [part(cone(0.05, 0.3, 4), trim, { at: [side * 0.57, 2.55, -0.18], glow: 1.3 })]) : []),
    ...bothSides((side) => [
      part(ball(rank ? 0.17 : 0.14), rank ? trim : bodice, { at: [side * 0.34, 1.6, 0] }),
      limb([side * 0.34, 1.56, 0], [side * 0.56, 1.22, 0.06], 0.09, 0.07, bodice),
      limb([side * 0.56, 1.22, 0.06], [side * 0.64, 0.9, 0.24], 0.07, 0.11, rank > 1 ? trim : lining),
      part(ball(0.085), skin, { at: [side * 0.65, 0.84, 0.27] }),
    ]),
  ])

export const headGeometry = ({ hair, eyes, lining, trim }: CourtOutfit) =>
  combine([
    part(ball(0.3), skin, { at: [0, 0.02, 0.06], stretch: [0.92, 1.08, 0.95] }),
    part(ball(0.33), hair, { at: [0, 0.13, -0.07] }),
    part(cone(0.24, 0.85, 6), hair, { at: [0, -0.18, -0.3], turn: [2.85, 0, 0] }),
    part(cone(0.1, 0.3, 4), hair, { at: [0, 0.3, 0.24], turn: [2.5, 0, 0] }),
    part(box(0.1, 0.03, 0.04), lining, { at: [0, -0.15, 0.33] }),
    part(ball(0.07), trim, { at: [0.2, 0.34, 0], glow: 1.4 }),
    ...bothSides((side) => [
      part(box(0.1, 0.055, 0.05), eyes, { at: [side * 0.11, 0.04, 0.33], turn: [0, 0, side * 0.22], glow: 2.6 }),
      part(cone(0.016, 0.07, 4), '#ffffff', { at: [side * 0.035, -0.19, 0.33], turn: [Math.PI, 0, 0], glow: 1.4 }),
    ]),
  ])

export const capeGeometry = ({ cape, lining, trim }: CourtOutfit, rank: number) => {
  const drop = -1.1 - rank * 0.08
  const width = 0.66 + rank * 0.05
  return combine([
    sheet([[-0.2, 0.06, 0], [-0.46, 0, 0.08], [-width - 0.16, drop * 0.55, -0.06], [-width, drop, -0.16], [-width * 0.55, drop * 0.82, -0.22], [-0.2, drop * 1.04, -0.2], [0.14, drop * 0.7, -0.14], [0.04, -0.3, -0.06]], cape),
    sheet([[-0.2, 0, 0.02], [-width - 0.08, drop * 0.55, -0.03], [-width + 0.08, drop * 0.94, -0.12], [-0.2, drop * 0.9, -0.16]], lining),
    part(ball(0.09), trim, { at: [-0.44, 0.02, 0.1], glow: 1.3 }),
  ])
}

export const legGeometry = ({ hose, trim }: CourtOutfit) =>
  combine([
    limb([0, 0, 0], [0, -0.62, 0.01], 0.11, 0.06, hose),
    part(box(0.14, 0.11, 0.3), hose, { at: [0, -0.6, 0.07] }),
    part(tube(0.1, 0.09, 0.07, 6), trim, { at: [0, -0.34, 0.01] }),
  ])
