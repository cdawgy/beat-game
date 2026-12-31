import { arc, ball, bothSides, box, combine, cone, part, tube } from '../../creatures/parts'
import { limb } from '../../creatures/shapes'

export type DiverOutfit = { suit: string; patch: string; brass: string; trim: string; boots: string; glass: string; lamp: string; glow: number }

export const diverOutfits: DiverOutfit[] = [
  { suit: '#5f8f86', patch: '#86b4a4', brass: '#d9a23c', trim: '#f0c870', boots: '#5a5260', glass: '#ffe890', lamp: '#ffe8b0', glow: 1 },
  { suit: '#4a90a0', patch: '#74b8c4', brass: '#e0ac42', trim: '#f4d480', boots: '#585874', glass: '#fff0a0', lamp: '#ffedc0', glow: 1 },
  { suit: '#3c8cb4', patch: '#68b4d4', brass: '#ecbc48', trim: '#ffe28c', boots: '#8a6a34', glass: '#fff4b8', lamp: '#fff0c8', glow: 1 },
  { suit: '#48a8b0', patch: '#90d8d0', brass: '#ffcc50', trim: '#ffeca0', boots: '#b88a30', glass: '#fff8d0', lamp: '#fff4d4', glow: 1.05 },
  { suit: '#d8f0e8', patch: '#80e0d8', brass: '#ffd450', trim: '#fff4c0', boots: '#e0a830', glass: '#ffffff', lamp: '#fff8e0', glow: 1.1 },
]

export const torsoGeometry = ({ suit, patch, brass, trim, glow }: DiverOutfit, rank: number) =>
  combine([
    part(ball(0.62), suit, { at: [0, 1.2, 0], stretch: [1.05, 1, 0.9] }),
    part(tube(0.42, 0.56, 0.4, 8), suit, { at: [0, 1.55, 0] }),
    part(tube(0.6, 0.6, 0.15, 8), brass, { at: [0, 0.88, 0], stretch: [1, 1, 0.9], glow }),
    part(box(0.24, 0.2, 0.08), trim, { at: [0, 0.88, 0.56], glow }),
    part(tube(0.4, 0.54, 0.22, 8), brass, { at: [0, 1.68, 0], glow }),
    part(box(0.34, 0.28, 0.08), patch, { at: [0.14, 1.25, 0.56], turn: [0, 0.15, 0.15] }),
    ...bothSides((side) => [
      part(ball(rank ? 0.27 : 0.22), rank ? brass : suit, { at: [side * 0.55, 1.52, 0], glow }),
      limb([side * 0.55, 1.48, 0], [side * 0.7, 1.12, 0.14], 0.17, 0.15, suit, 1, 6),
      limb([side * 0.7, 1.12, 0.14], [side * 0.72, 0.96, 0.26], 0.19, 0.19, rank > 1 ? trim : brass, glow, 6),
      part(ball(0.17), patch, { at: [side * 0.72, 0.9, 0.32] }),
    ]),
    ...(rank > 2 ? [part(arc(0.13, 0.05, Math.PI * 2, 8), trim, { at: [0, 1.4, 0.57], glow: 1.6 })] : []),
  ])

export const helmetGeometry = ({ brass, trim, glass, glow }: DiverOutfit, rank: number) =>
  combine([
    part(ball(0.56), brass, { at: [0, 0.14, 0], glow }),
    part(tube(0.34, 0.36, 0.2, 8), trim, { at: [0, 0.08, 0.48], turn: [Math.PI / 2, 0, 0], glow }),
    part(tube(0.26, 0.26, 0.06, 8), glass, { at: [0, 0.08, 0.6], turn: [Math.PI / 2, 0, 0], glow: 2.4 }),
    part(box(0.05, 0.52, 0.04), brass, { at: [0, 0.08, 0.64] }),
    part(box(0.52, 0.05, 0.04), brass, { at: [0, 0.08, 0.64] }),
    ...bothSides((side) => [
      part(tube(0.17, 0.17, 0.14, 7), trim, { at: [side * 0.52, 0.12, 0], turn: [0, 0, Math.PI / 2], glow }),
      part(ball(0.06), trim, { at: [side * 0.3, -0.18, 0.44], glow }),
      part(ball(0.06), trim, { at: [side * 0.3, 0.36, 0.44], glow }),
    ]),
    part(tube(0.14, 0.18, 0.16, 7), trim, { at: [0, 0.7, 0], glow }),
    ...(rank > 1 ? [part(cone(0.1, 0.34, 4), trim, { at: [0, 0.93, 0], glow: 1.4 })] : []),
    ...(rank > 3 ? bothSides((side) => [part(cone(0.09, 0.45, 4), trim, { at: [side * 0.36, 0.68, -0.05], turn: [0, 0, -side * 0.5], glow: 1.4 })]) : []),
  ])

export const tankGeometry = ({ brass, trim, boots, glow }: DiverOutfit, rank: number) =>
  combine([
    ...bothSides((side) => [
      part(tube(0.17, 0.17, 0.72 + rank * 0.04, 8), rank > 1 ? brass : boots, { at: [side * 0.2, -0.28, -0.3], glow }),
      part(ball(0.17), trim, { at: [side * 0.2, 0.1 + rank * 0.02, -0.3], glow }),
      limb([side * 0.2, 0.2, -0.3], [side * 0.3, 0.45, 0.05], 0.055, 0.055, boots),
    ]),
    part(box(0.66, 0.1, 0.34), brass, { at: [0, -0.22, -0.28], glow }),
  ])

export const bootGeometry = ({ suit, boots, brass, glow }: DiverOutfit) =>
  combine([
    part(tube(0.18, 0.2, 0.42, 7), suit, { at: [0, -0.2, 0] }),
    part(box(0.36, 0.26, 0.5), boots, { at: [0, -0.52, 0.08] }),
    part(box(0.4, 0.09, 0.56), brass, { at: [0, -0.615, 0.08], glow }),
  ])
