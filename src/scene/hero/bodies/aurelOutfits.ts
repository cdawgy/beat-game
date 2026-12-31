import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, boulder, cone, part, tube } from '../../creatures/parts'
import { limb, mirror, sheet, spike } from '../../creatures/shapes'

export type AurelOutfit = { gold: string; shade: string; ember: string; tip: string; feather: string; quill: string; eyes: string; lamp: string; glow: number }

export const aurelOutfits: AurelOutfit[] = [
  { gold: '#e0a838', shade: '#a87428', ember: '#ff7a18', tip: '#ffb838', feather: '#f0dcb0', quill: '#e09048', eyes: '#fff4c0', lamp: '#ffe4a8', glow: 1 },
  { gold: '#e8b040', shade: '#b07c2c', ember: '#ff8420', tip: '#ffc040', feather: '#f4e2b8', quill: '#ec9c48', eyes: '#fff6cc', lamp: '#ffe8b0', glow: 1.05 },
  { gold: '#f0bc48', shade: '#b88830', ember: '#ff9028', tip: '#ffcc50', feather: '#f8e8c4', quill: '#f4a840', eyes: '#fff8d8', lamp: '#ffecb8', glow: 1.1 },
  { gold: '#f8c850', shade: '#c09438', ember: '#ff9c30', tip: '#ffd860', feather: '#fcf0d4', quill: '#fcb840', eyes: '#fffae4', lamp: '#fff0c4', glow: 1.15 },
  { gold: '#ffd860', shade: '#cca440', ember: '#ffac38', tip: '#ffe878', feather: '#ffffff', quill: '#ffcc48', eyes: '#ffffff', lamp: '#fff6d8', glow: 1.2 },
]

export const headGeometry = ({ gold, shade, ember, tip, eyes, glow }: AurelOutfit, rank: number): BufferGeometry[] => [
  part(boulder(0.4), gold, { at: [0, -0.06, 0.02] }),
  ...bothSides((side) => [
    part(ball(0.075), '#3a1c08', { at: [side * 0.14, -0.05, 0.38], stretch: [1, 1.3, 0.6] }),
    part(ball(0.035), eyes, { at: [side * 0.125, -0.02, 0.43], glow: 2.4 }),
    part(boulder(0.09), shade, { at: [side * 0.37, -0.09, 0] }),
    spike([side * 0.24, 0.14, -0.04], [side * 0.58, 0.34 + rank * 0.02, -0.22], 0.15, ember, 1.2),
  ]),
  ...[[-0.2, 0.55, 0.1], [0.04, 0.74, -0.02], [0.24, 0.52, 0.06]].map(([x, y, z], index) => spike([x * 0.7, 0.2, z * 0.5], [x, y + rank * 0.04, z], 0.15, index === 1 ? tip : ember, 1.35 * glow)),
  spike([0, 0.22, -0.2], [0, 0.5 + rank * 0.03, -0.6], 0.2, ember, 1.2),
  spike([0, 0.02, -0.28], [0, -0.02, -0.74], 0.17, tip, 1.2),
  ...(rank > 2 ? [part(arc(0.46, 0.025, Math.PI * 2, 12), tip, { at: [0, 0.3, -0.08], turn: [Math.PI / 2, 0, 0], glow: 1.8 })] : []),
]

export const torsoGeometry = ({ gold, shade, tip, feather, quill, glow }: AurelOutfit, rank: number): BufferGeometry[] => [
  part(tube(0.2, 0.36, 0.56, 7), gold, { at: [0, 1.28, 0] }),
  part(tube(0.37, 0.42, 0.14, 7), shade, { at: [0, 0.98, 0] }),
  part(boulder(0.1), tip, { at: [0, 1.36, 0.27], glow: 1.5 * glow }),
  ...[-0.24, 0, 0.24].map((x, index) => spike([x, 1.6, 0.14], [x * 1.3, 1.36, 0.32], 0.1, index === 1 ? quill : feather)),
  ...bothSides((side) => [
    limb([side * 0.24, 1.46, 0], [side * 0.5, 1.12, 0.1], 0.1, 0.085, gold, 1, 6),
    limb([side * 0.5, 1.12, 0.1], [side * 0.56, 0.95, 0.28], 0.085, 0.075, shade, 1, 6),
    part(boulder(0.11), gold, { at: [side * 0.57, 0.91, 0.31] }),
    part(boulder(0.13 + rank * 0.008), feather, { at: [side * 0.3, 1.52, -0.02] }),
  ]),
]

export const cloakGeometry = ({ feather, quill, ember, glow }: AurelOutfit, rank: number): BufferGeometry[] =>
  [0, 1, 2].flatMap((row) =>
    Array.from({ length: 4 + row }, (_, index) => {
      const x = (index - (3 + row) / 2) * 0.22
      const top = 0.02 - row * 0.3
      const length = 0.42 + rank * 0.025 + (row === 2 ? 0.1 : 0)
      const z = -0.05 - row * 0.06
      return sheet([[x, top, z], [x - 0.14, top - length * 0.5, z - 0.04], [x * 1.12, top - length, z - 0.08], [x + 0.14, top - length * 0.5, z - 0.04]], row === 2 ? (index % 2 ? ember : quill) : (index + row) % 2 ? quill : feather, row === 0 ? glow : 1)
    }),
  )

export const legGeometry = ({ gold, shade }: AurelOutfit, side: number): BufferGeometry[] => [
  limb(mirror(side, [-0.04, 0.02, 0]), mirror(side, [-0.01, -0.46, 0.03]), 0.11, 0.09, shade, 1, 6),
  part(boulder(0.14), gold, { at: mirror(side, [0, -0.55, 0.1]), stretch: [1, 0.65, 1.5] }),
  part(cone(0.07, 0.18, 4), shade, { at: mirror(side, [0, -0.45, -0.07]), turn: [-1.6, 0, 0] }),
]
