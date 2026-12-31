import { arc, ball, bothSides, box, combine, cone, part, tube } from '../../creatures/parts'
import { limb } from '../../creatures/shapes'

export type PimOutfit = { motley: string; patch: string; trim: string; bell: string; mask: string; boots: string; eyes: string; lamp: string; glow: number }

export const pimOutfits: PimOutfit[] = [
  { motley: '#6c3c84', patch: '#e0a828', trim: '#d8c8a0', bell: '#ffd040', mask: '#f4ecd8', boots: '#3c2c48', eyes: '#70f0e0', lamp: '#ffe4a0', glow: 1 },
  { motley: '#7a4498', patch: '#28a89c', trim: '#d8e0ec', bell: '#ffd850', mask: '#f6f0e0', boots: '#41345c', eyes: '#90fff0', lamp: '#e8e8ff', glow: 1 },
  { motley: '#8850b0', patch: '#f0b020', trim: '#ffd860', bell: '#ffe070', mask: '#f8f2e2', boots: '#5a3c60', eyes: '#b0fff4', lamp: '#ffe8a0', glow: 1.05 },
  { motley: '#b08cd0', patch: '#ffc838', trim: '#ffe490', bell: '#fff0a0', mask: '#fbf6e8', boots: '#8c6c38', eyes: '#d8fff8', lamp: '#fff0c0', glow: 1.1 },
  { motley: '#f0e8f8', patch: '#ffd050', trim: '#ffc830', bell: '#fff6c0', mask: '#fffaf0', boots: '#e0a830', eyes: '#ffffff', lamp: '#fff4d8', glow: 1.2 },
]

export const torsoGeometry = ({ motley, patch, trim, bell, mask, glow }: PimOutfit, rank: number) =>
  combine([
    part(tube(0.24, 0.42, 0.75, 6), motley, { at: [0, 1.15, 0.02] }),
    part(box(0.3, 0.42, 0.1), patch, { at: [-0.14, 1.18, 0.32], turn: [-0.2, 0, 0], glow }),
    part(ball(0.34), motley, { at: [0.06, 1.45, -0.26], stretch: [1, 0.95, 0.9] }),
    part(ball(0.17), patch, { at: [0.1, 1.56, -0.48] }),
    ...[-0.34, -0.17, 0, 0.17, 0.34].flatMap((x, index) => [
      part(cone(0.13, 0.32, 4), index % 2 ? patch : trim, { at: [x, 1.43, 0.26 - Math.abs(x) * 0.3], turn: [Math.PI, 0, 0], glow }),
      part(ball(rank > 1 ? 0.075 : 0.055), bell, { at: [x, 1.24, 0.3 - Math.abs(x) * 0.3], glow: 1.5 }),
    ]),
    ...bothSides((side) => [
      limb([side * 0.3, 1.45, 0], [side * 0.58, 1.12, 0.1], 0.11, 0.09, side > 0 ? patch : motley),
      limb([side * 0.58, 1.12, 0.1], [side * 0.6, 0.86, 0.26], 0.09, 0.13, side > 0 ? patch : motley),
      part(ball(0.1), mask, { at: [side * 0.62, 0.8, 0.3] }),
      ...(rank > 2 ? [part(cone(0.14, 0.5, 4), trim, { at: [side * 0.42, 1.68, -0.05], turn: [0, 0, -side * 0.8], glow: 1.4 })] : []),
    ]),
  ])

export const headGeometry = ({ motley, patch, trim, bell, mask, eyes, glow }: PimOutfit) =>
  combine([
    part(ball(0.34), motley, { at: [0, 0.04, -0.02] }),
    part(ball(0.31), mask, { at: [0, -0.02, 0.13], stretch: [0.98, 1.05, 0.85] }),
    part(box(0.09, 0.05, 0.05), eyes, { at: [-0.12, 0.05, 0.39], glow: 2.5 }),
    part(box(0.09, 0.09, 0.05), eyes, { at: [0.12, 0.05, 0.39], glow: 2.5 }),
    part(arc(0.11, 0.022, Math.PI * 0.6, 5), '#2c1c34', { at: [0.06, -0.03, 0.41], turn: [0, 0, Math.PI * 1.45] }),
    part(box(0.13, 0.03, 0.03), '#2c1c34', { at: [-0.09, -0.15, 0.39] }),
    part(arc(0.33, 0.055, Math.PI * 2, 10), trim, { at: [0, 0.2, 0], turn: [Math.PI / 2 - 0.22, 0, 0], glow }),
    limb([-0.18, 0.22, 0], [-0.7, 0.52, -0.02], 0.2, 0.09, motley),
    limb([-0.7, 0.52, -0.02], [-0.92, 0.18, 0], 0.09, 0.03, motley),
    part(ball(0.11), bell, { at: [-0.93, 0.13, 0], glow: 1.8 }),
    limb([0.18, 0.22, 0], [0.68, 0.6, -0.02], 0.2, 0.09, patch),
    limb([0.68, 0.6, -0.02], [0.94, 0.32, 0], 0.09, 0.03, patch),
    part(ball(0.11), bell, { at: [0.95, 0.27, 0], glow: 1.8 }),
    limb([0, 0.28, -0.12], [0, 0.72, -0.5], 0.2, 0.09, motley),
    limb([0, 0.72, -0.5], [0, 0.48, -0.82], 0.09, 0.03, motley),
    part(ball(0.11), bell, { at: [0, 0.43, -0.83], glow: 1.8 }),
  ])

export const capeGeometry = ({ motley, patch, glow }: PimOutfit, rank: number) =>
  combine(
    [-0.36, -0.12, 0.12, 0.36].map((x, index) =>
      part(cone(0.16 + rank * 0.012, 0.75 + rank * 0.1 + (index % 2) * 0.15, 4), index % 2 ? patch : motley, { at: [x, -0.4 - rank * 0.05, -0.08], turn: [Math.PI, 0, x * 0.3], stretch: [1, 1, 0.35], glow }),
    ),
  )

export const legGeometry = ({ motley, patch, boots, bell }: PimOutfit, side: number) =>
  combine([
    part(tube(0.12, 0.09, 0.56, 5), side > 0 ? motley : patch, { at: [0, -0.28, 0] }),
    part(box(0.22, 0.14, 0.36), boots, { at: [0, -0.58, 0.07] }),
    part(cone(0.09, 0.28, 4), boots, { at: [0, -0.54, 0.34], turn: [1.0, 0, 0] }),
    part(ball(0.06), bell, { at: [0, -0.44, 0.43], glow: 1.6 }),
  ])
