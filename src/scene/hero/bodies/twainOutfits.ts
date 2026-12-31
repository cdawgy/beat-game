import type { BufferGeometry } from 'three'
import { ball, boulder, box, cone, part, tube, type Triple } from '../../creatures/parts'
import { limb, sheet, spike } from '../../creatures/shapes'

export type TwainOutfit = { silver: string; shade: string; trim: string; light: string; eyes: string; lamp: string; glow: number }

export const twainOutfits: TwainOutfit[] = [
  { silver: '#aeb8cc', shade: '#6c7490', trim: '#d0d8ea', light: '#8fb0ff', eyes: '#c8dcff', lamp: '#dce8ff', glow: 1.7 },
  { silver: '#bac4d8', shade: '#747c9c', trim: '#dce4f4', light: '#9ab8ff', eyes: '#d4e4ff', lamp: '#e2ecff', glow: 1.9 },
  { silver: '#c6d0e2', shade: '#7c84a8', trim: '#c8b8ff', light: '#aac0ff', eyes: '#e0ecff', lamp: '#e8f0ff', glow: 2.1 },
  { silver: '#d4ddee', shade: '#8a90b4', trim: '#d8c4ff', light: '#c0d4ff', eyes: '#ecf4ff', lamp: '#eef4ff', glow: 2.3 },
  { silver: '#e6eefa', shade: '#9aa0c4', trim: '#ecdcff', light: '#dce8ff', eyes: '#ffffff', lamp: '#f8fbff', glow: 2.6 },
]

const stroke = 0.022

const outline = (points: Triple[], { light, glow }: TwainOutfit) =>
  points.slice(1).map((point, index) => limb(points[index], point, stroke, stroke, light, glow, 4))

export const headSolid = ({ silver, shade, trim, eyes }: TwainOutfit, rank: number): BufferGeometry[] => [
  part(boulder(0.36), silver, { at: [0.13, 0.08, -0.02], stretch: [0.72, 1.1, 1] }),
  part(box(0.06, 0.66, 0.5), shade, { at: [0.015, 0.08, 0] }),
  part(box(0.27, 0.5, 0.1), trim, { at: [0.16, 0.02, 0.32], turn: [0, 0.3, 0] }),
  part(box(0.14, 0.06, 0.05), '#1a1c30', { at: [0.15, 0.08, 0.4], turn: [0, 0.3, 0.14] }),
  part(box(0.09, 0.045, 0.05), eyes, { at: [0.15, 0.08, 0.42], turn: [0, 0.3, 0.14], glow: 2.6 }),
  spike([0.18, 0.4, -0.05], [0.38, 0.72 + rank * 0.07, -0.25], 0.09, trim, 1.2),
]

export const headLight = (outfit: TwainOutfit, rank: number): BufferGeometry[] => [
  ...outline([[0, 0.48, 0], [-0.24, 0.4, 0], [-0.37, 0.12, 0], [-0.32, -0.2, 0.04], [-0.14, -0.34, 0.1], [0, -0.36, 0.14]], outfit),
  ...outline([[0, 0.42, 0.22], [-0.2, 0.26, 0.32], [-0.27, -0.02, 0.32], [-0.14, -0.24, 0.34], [0, -0.28, 0.36]], outfit),
  ...outline([[-0.21, 0.1, 0.38], [-0.08, 0.07, 0.4]], { ...outfit, light: outfit.eyes, glow: 2.8 }),
  ...outline([[-0.18, 0.4, -0.05], [-0.38, 0.72 + rank * 0.07, -0.25], [-0.26, 0.34, -0.14]], outfit),
]

export const torsoSolid = ({ silver, shade, trim }: TwainOutfit, rank: number): BufferGeometry[] => [
  part(tube(0.34, 0.24, 0.6, 5), silver, { at: [0.16, 1.38, 0], stretch: [0.85, 1, 0.9] }),
  part(box(0.06, 0.7, 0.46), shade, { at: [0.012, 1.36, 0] }),
  part(box(0.32, 0.12, 0.46), trim, { at: [0.17, 1.06, 0] }),
  part(cone(0.24, 0.42, 4), silver, { at: [0.18, 0.84, 0.02], turn: [Math.PI, 0, 0], stretch: [1, 1, 0.7] }),
  part(boulder(0.27), silver, { at: [0.52, 1.66, 0], stretch: [1.1, 0.85, 1] }),
  limb([0.54, 1.56, 0], [0.7, 1.18, 0.14], 0.12, 0.1, shade),
  limb([0.7, 1.18, 0.14], [0.76, 0.98, 0.32], 0.11, 0.13, silver),
  part(ball(0.12), trim, { at: [0.78, 0.92, 0.36] }),
  ...(rank > 1 ? [spike([0.6, 1.8, -0.05], [0.92, 2.12 + rank * 0.05, -0.12], 0.1, trim, 1.3)] : []),
]

export const torsoLight = (outfit: TwainOutfit, rank: number): BufferGeometry[] => [
  ...outline([[0, 1.72, 0.18], [-0.34, 1.68, 0.16], [-0.26, 1.08, 0.2], [0, 1.06, 0.22]], outfit),
  ...outline([[-0.34, 1.68, -0.18], [-0.26, 1.08, -0.2], [0, 1.06, -0.22]], outfit),
  ...outline([[-0.34, 1.68, 0.16], [-0.34, 1.68, -0.18], [0, 1.72, -0.18]], outfit),
  ...outline([[-0.26, 1.08, 0.2], [-0.18, 0.66, 0.04], [-0.02, 1.02, 0.18]], outfit),
  ...outline([[-0.34, 1.72, 0], [-0.54, 1.9, 0], [-0.76, 1.66, 0], [-0.54, 1.5, 0], [-0.34, 1.6, 0]], outfit),
  ...outline([[-0.56, 1.54, 0], [-0.7, 1.18, 0.14], [-0.76, 0.98, 0.32], [-0.86, 0.9, 0.38], [-0.7, 0.88, 0.4], [-0.76, 0.98, 0.32]], outfit),
  part(ball(0.11), outfit.eyes, { at: [0, 1.46, 0.3], glow: 2.4 }),
  ...(rank > 1 ? outline([[-0.6, 1.82, -0.05], [-0.92, 2.12 + rank * 0.05, -0.12], [-0.72, 1.74, -0.08]], outfit) : []),
]

export const cloakSolid = ({ shade, trim }: TwainOutfit, rank: number): BufferGeometry[] => [
  sheet([[0, 0.06, 0], [0.42, 0.02, 0], [0.62 + rank * 0.04, -0.95 - rank * 0.06, -0.2], [0.34, -0.78, -0.18], [0, -1.05 - rank * 0.06, -0.22], [0, 0.06, 0]], shade),
  limb([0, 0.06, 0.02], [0.45, 0.03, 0.02], 0.05, 0.05, trim),
]

export const cloakLight = (outfit: TwainOutfit, rank: number): BufferGeometry[] =>
  outline([[0, 0.06, 0], [-0.42, 0.02, 0], [-0.62 - rank * 0.04, -0.95 - rank * 0.06, -0.2], [-0.34, -0.78, -0.18], [0, -1.05 - rank * 0.06, -0.22]], outfit)

export const legSolid = ({ silver, shade, trim }: TwainOutfit): BufferGeometry[] => [
  limb([0, 0, 0], [0.02, -0.32, 0.03], 0.13, 0.11, shade),
  limb([0.02, -0.32, 0.03], [0.02, -0.58, 0], 0.12, 0.13, silver),
  part(box(0.24, 0.13, 0.38), trim, { at: [0.02, -0.59, 0.07] }),
]

export const legLight = (outfit: TwainOutfit): BufferGeometry[] => [
  ...outline([[0.09, 0, 0], [0.08, -0.32, 0.03], [0.1, -0.64, -0.1], [-0.12, -0.64, -0.1], [-0.11, -0.32, 0.03], [-0.11, 0, 0]], outfit),
  ...outline([[0.1, -0.64, 0.24], [-0.12, -0.64, 0.24], [-0.12, -0.53, 0.2], [0.1, -0.53, 0.2], [0.1, -0.64, 0.24], [0.1, -0.64, -0.1]], outfit),
]
