import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, boulder, box, cone, part, tube } from '../../creatures/parts'
import { limb, sheet, spike } from '../../creatures/shapes'

export type OsricOutfit = { wool: string; shade: string; parchment: string; trim: string; ink: string; eyes: string; seal: string; lamp: string; glow: number }

export const osricOutfits: OsricOutfit[] = [
  { wool: '#a87444', shade: '#744c30', parchment: '#e6d4a4', trim: '#c09a5c', ink: '#1e1a2a', eyes: '#8ff4ff', seal: '#3aa89a', lamp: '#e8f4c8', glow: 1 },
  { wool: '#b27a46', shade: '#7c5030', parchment: '#ecdcae', trim: '#d4aa5c', ink: '#1c1830', eyes: '#9ff8ff', seal: '#38bca8', lamp: '#ecf8cc', glow: 1 },
  { wool: '#bc7e42', shade: '#845430', parchment: '#f2e4b8', trim: '#eabc50', ink: '#1a1638', eyes: '#b4faff', seal: '#38d0b8', lamp: '#f0fcd0', glow: 1.05 },
  { wool: '#c6843e', shade: '#8c582e', parchment: '#f8ecc4', trim: '#ffcc48', ink: '#181444', eyes: '#ccfcff', seal: '#40e8c8', lamp: '#f4ffd4', glow: 1.15 },
  { wool: '#d08a38', shade: '#945c2a', parchment: '#fff4d0', trim: '#ffe068', ink: '#161050', eyes: '#ffffff', seal: '#58ffd8', lamp: '#f8ffe0', glow: 1.25 },
]

const scroll = (x: number, y: number, z: number, length: number, lean: number, { parchment, trim, seal, glow }: OsricOutfit) => [
  part(tube(0.13, 0.13, length, 7), parchment, { at: [x, y, z], turn: [0, 0, Math.PI / 2 + lean] }),
  ...bothSides((side) => [part(tube(0.08, 0.08, 0.12, 6), trim, { at: [x + side * Math.cos(lean) * (length / 2 + 0.05), y + side * Math.sin(lean) * (length / 2 + 0.05), z], turn: [0, 0, Math.PI / 2 + lean], glow })]),
  part(tube(0.145, 0.145, 0.09, 7), seal, { at: [x, y, z], turn: [0, 0, Math.PI / 2 + lean], glow: 1.2 }),
]

export const headGeometry = (outfit: OsricOutfit, rank: number): BufferGeometry[] => {
  const { wool, shade, parchment, trim, ink, eyes, glow } = outfit
  return [
    part(boulder(0.3), '#d8b488', { at: [0, -0.04, 0.14], stretch: [1, 1.05, 1] }),
    part(cone(0.07, 0.24, 4), '#c89c70', { at: [0, -0.08, 0.45], turn: [Math.PI / 2 + 0.3, 0, 0] }),
    ...bothSides((side) => [
      part(arc(0.11, 0.028, Math.PI * 2, 8), trim, { at: [side * 0.14, 0.02, 0.43], glow }),
      part(box(0.14, 0.13, 0.03), eyes, { at: [side * 0.14, 0.02, 0.42], glow: 2.6 }),
      part(box(0.18, 0.06, 0.08), parchment, { at: [side * 0.15, 0.17, 0.4], turn: [0, 0, side * 0.3] }),
      spike([side * 0.12, -0.16, 0.38], [side * 0.34, -0.3, 0.34], 0.07, ink),
      spike([side * 0.26, 0, 0], [side * 0.46, -0.18, -0.08], 0.1, parchment),
    ]),
    spike([0, -0.14, 0.34], [0, -0.82 - rank * 0.04, 0.5], 0.22, ink, 1, 5),
    spike([-0.12, -0.18, 0.34], [-0.2, -0.62, 0.48], 0.11, ink),
    spike([0.1, -0.18, 0.36], [0.16, -0.68, 0.5], 0.11, ink),
    part(box(0.05, 0.36, 0.04), parchment, { at: [0.02, -0.42, 0.56], turn: [-0.2, 0, 0.05] }),
    part(tube(0.34, 0.37, 0.14, 8), shade, { at: [0, 0.26, 0.02] }),
    part(cone(0.33, 0.42, 6), wool, { at: [0, 0.49, -0.05], turn: [-0.45, 0, 0] }),
    spike([0, 0.55, -0.08], [0.05, 0.42, -0.55], 0.13, wool),
    part(ball(0.08), trim, { at: [0.06, 0.4, -0.58], glow: glow * 1.3 }),
    limb([0.28, 0.14, 0.22], [0.52, 0.62, -0.12], 0.025, 0.02, parchment, 1, 3),
    sheet([[0.34, 0.28, 0.14], [0.66, 0.55, -0.02], [0.72, 0.85, -0.3], [0.44, 0.62, -0.18]], rank > 2 ? outfit.seal : '#e8f0f8', rank > 2 ? 1.4 : 1),
  ]
}

const sleeve = (side: number, { wool, shade, trim, glow }: OsricOutfit) => [
  limb([side * 0.42, 1.55, 0.02], [side * 0.68, 1.22, 0.1], 0.16, 0.14, wool),
  limb([side * 0.68, 1.22, 0.1], [side * 0.7, 0.98, 0.28], 0.14, 0.22, shade),
  part(arc(0.2, 0.04, Math.PI * 2, 6), trim, { at: [side * 0.7, 1, 0.27], turn: [1.05, 0, 0], glow }),
  part(boulder(0.12), '#d8b488', { at: [side * 0.71, 0.94, 0.32] }),
]

export const torsoGeometry = (outfit: OsricOutfit, rank: number): BufferGeometry[] => {
  const { wool, shade, parchment, trim, ink, seal, glow } = outfit
  return [
    part(tube(0.38, 0.55, 1.05, 7), wool, { at: [0, 1.14, -0.02], stretch: [1, 1, 0.85] }),
    part(boulder(0.46), shade, { at: [0, 1.6, -0.2], stretch: [1.15, 0.8, 1] }),
    part(tube(0.56, 0.62, 0.14, 7), shade, { at: [0, 0.66, -0.02], stretch: [1, 1, 0.85] }),
    part(box(0.34, 0.95, 0.07), parchment, { at: [0, 1.02, 0.46], turn: [-0.12, 0, 0] }),
    ...[0.72, 0.9, 1.08].map((y, index) => part(box(0.22 - index * 0.03, 0.035, 0.03), ink, { at: [0, y, 0.52 - (y - 0.72) * 0.12], turn: [-0.12, 0, 0] })),
    part(arc(0.44, 0.06, Math.PI * 2, 10), trim, { at: [0, 0.98, 0], turn: [Math.PI / 2, 0, 0], glow }),
    part(tube(0.13, 0.13, 0.26, 7), ink, { at: [-0.46, 0.9, 0.18] }),
    part(tube(0.07, 0.07, 0.08, 6), seal, { at: [-0.46, 1.06, 0.18], glow: 1.8 }),
    ...bothSides((side) => [limb([side * 0.4, 0.95, -0.45], [side * 0.34, 2.35, -0.62], 0.045, 0.045, '#6a4a2a')]),
    ...scroll(0, 1.45, -0.62, 1.35, 0.06, outfit),
    ...scroll(0.02, 1.76, -0.66, 1.55, -0.08, outfit),
    ...scroll(-0.03, 2.06, -0.68, 1.15, 0.1, outfit),
    ...(rank ? scroll(0.04, 1.16, -0.58, 1.05, -0.12, outfit) : []),
    ...(rank > 1 ? scroll(0, 2.34, -0.68, 0.85, -0.14, outfit) : []),
    ...(rank > 2 ? bothSides((side) => [part(boulder(0.12), seal, { at: [side * 0.52, 1.68, -0.02], glow: 1.8 })]) : []),
    ...(rank > 3 ? [part(arc(0.4, 0.04, Math.PI * 2, 12), outfit.eyes, { at: [0, 2.62, -0.66], glow: 2.6 })] : []),
    ...bothSides((side) => sleeve(side, outfit)),
  ]
}

export const cloakGeometry = ({ wool, shade, parchment, trim, glow }: OsricOutfit, rank: number) => [
  sheet([[0, -0.2, -0.04], [-0.42, 0, 0], [-0.56, -1.05 - rank * 0.03, -0.12], [-0.2, -0.95, -0.1], [0, -1.15 - rank * 0.04, -0.14], [0.22, -0.92, -0.1], [0.54, -1.08 - rank * 0.03, -0.12], [0.42, 0, 0], [-0.42, 0, 0]], wool),
  part(box(0.3, 0.34, 0.03), parchment, { at: [-0.22, -0.62, -0.15], turn: [0.1, 0, 0.2] }),
  part(box(0.24, 0.26, 0.03), shade, { at: [0.26, -0.78, -0.15], turn: [0.1, 0, -0.15] }),
  ...(rank ? [part(box(0.86, 0.08, 0.08), trim, { at: [0, -0.02, -0.04], glow })] : []),
]

export const legGeometry = ({ shade, ink, trim, glow }: OsricOutfit, side: number) => [
  limb([0, 0, 0], [side * 0.03, -0.5, 0.02], 0.13, 0.1, shade),
  part(box(0.24, 0.16, 0.42), ink, { at: [side * 0.04, -0.57, 0.1] }),
  part(box(0.2, 0.05, 0.08), trim, { at: [side * 0.04, -0.48, 0.24], glow }),
]
