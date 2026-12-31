import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, boulder, box, cone, part, tube } from '../../creatures/parts'
import { limb, mirror, sheet, spike } from '../../creatures/shapes'
import { plate, type Outline } from '../../items/shapes'

export type OrinOutfit = { plate: string; shade: string; trim: string; cloth: string; mask: string; eyes: string; feather: string; quill: string; lamp: string; glow: number }

export const orinOutfits: OrinOutfit[] = [
  { plate: '#a8713c', shade: '#6e4a30', trim: '#c89a58', cloth: '#3c4470', mask: '#e4d6bc', eyes: '#ffd87a', feather: '#e4dcc8', quill: '#b4946a', lamp: '#ffd9a0', glow: 1 },
  { plate: '#bc7e3e', shade: '#765034', trim: '#e0b060', cloth: '#34498c', mask: '#ebdfc6', eyes: '#ffe08a', feather: '#ebe4d2', quill: '#c8a064', lamp: '#ffdfaa', glow: 1 },
  { plate: '#cc8a3a', shade: '#825830', trim: '#ffc84a', cloth: '#2c4aa4', mask: '#f0e4cc', eyes: '#ffea9a', feather: '#f2ebda', quill: '#d09c3c', lamp: '#ffe4b0', glow: 1.05 },
  { plate: '#dc9c38', shade: '#90662c', trim: '#ffd860', cloth: '#2a4cbc', mask: '#f5ead4', eyes: '#fff2b4', feather: '#f9f4e6', quill: '#f0b838', lamp: '#ffeabc', glow: 1.1 },
  { plate: '#eeb23c', shade: '#a47830', trim: '#ffe680', cloth: '#2650d0', mask: '#fcf4e2', eyes: '#ffffff', feather: '#ffffff', quill: '#ffd048', lamp: '#fff0c8', glow: 1.15 },
]

export const wingRoot = { x: 0.26, y: 1.62, z: -0.42 }

const maskOutline: Outline = [[0, -0.34], [0.2, -0.22], [0.27, 0.06], [0.25, 0.22], [0.08, 0.2], [0, 0.27], [-0.14, 0.22], [-0.27, 0.2], [-0.26, -0.02], [-0.19, -0.23]]
const crack: Outline = [[0.1, 0.22], [0.02, 0.11], [0.07, 0.05], [-0.01, -0.06], [0.05, -0.15], [0.01, -0.3], [0.05, -0.3], [0.1, -0.15], [0.04, -0.06], [0.13, 0.05], [0.08, 0.11], [0.16, 0.21]]
const crackBranch: Outline = [[-0.02, -0.05], [-0.14, -0.1], [-0.22, -0.08], [-0.14, -0.14], [0.01, -0.09]]
const maskFront = 0.36

const onMask = (outline: Outline, colour: string, lift: number, glow = 1) => part(plate(outline, 0.035), colour, { at: [0, 0, maskFront + lift], glow })

export const headGeometry = ({ plate: armour, shade, trim, mask, eyes, glow }: OrinOutfit, rank: number): BufferGeometry[] => [
  part(boulder(0.39), armour, { at: [0, 0.08, -0.02], stretch: [1, 1.08, 1] }),
  part(plate(maskOutline, 0.14, 0.04), mask, { at: [0, 0, maskFront - 0.06] }),
  onMask(crack, '#241408', 0.02),
  onMask(crackBranch, '#241408', 0.02),
  part(box(0.16, 0.065, 0.04), '#1c1008', { at: [-0.12, 0.05, maskFront + 0.02], turn: [0, 0, -0.14] }),
  part(box(0.16, 0.065, 0.04), '#1c1008', { at: [0.13, 0.05, maskFront + 0.02], turn: [0, 0, 0.14] }),
  part(box(0.13, 0.065, 0.04), eyes, { at: [-0.12, 0.05, maskFront + 0.045], turn: [0, 0, -0.14], glow: 2.8 }),
  part(box(0.09, 0.045, 0.04), eyes, { at: [0.13, 0.048, maskFront + 0.045], turn: [0, 0, 0.14], glow: 1.5 }),
  part(box(0.56, 0.09, 0.14), trim, { at: [0, 0.27, 0.3], turn: [-0.25, 0, 0], glow }),
  sheet([[0, 0.3, 0.1], [0, 0.66 + rank * 0.03, 0.05], [0, 0.56 + rank * 0.03, -0.4], [0, 0.1, -0.58], [0, 0.3, -0.25]], trim, glow),
  ...bothSides((side) => [part(box(0.1, 0.36, 0.3), shade, { at: [side * 0.33, -0.08, 0.1], turn: [0, side * 0.3, side * 0.12] })]),
]

const pauldron = (side: number, { plate: armour, shade, trim, glow }: OrinOutfit, rank: number) => [
  part(boulder(0.34), armour, { at: [side * 0.64, 1.62, -0.02], stretch: [1.08, 0.85, 1.08] }),
  part(tube(0.31, 0.37, 0.12, 6), trim, { at: [side * 0.66, 1.45, -0.02], turn: [0, 0, side * 0.3], glow }),
  ...(rank ? [spike([side * 0.72, 1.82, -0.04], [side * (0.98 + rank * 0.03), 2.06 + rank * 0.04, -0.1], 0.11, trim, glow * 1.1)] : []),
  limb([side * 0.64, 1.45, 0], [side * 0.72, 1.18, 0.1], 0.15, 0.14, shade, 1, 6),
  limb([side * 0.72, 1.18, 0.1], [side * 0.7, 0.92, 0.27], 0.17, 0.21, armour, 1, 6),
  part(boulder(0.17), shade, { at: [side * 0.71, 0.85, 0.32] }),
  part(arc(0.19, 0.045, Math.PI * 2, 6), trim, { at: [side * 0.71, 0.98, 0.24], turn: [1.05, 0, 0], glow }),
]

export const torsoGeometry = (outfit: OrinOutfit, rank: number): BufferGeometry[] => {
  const { plate: armour, shade, trim, cloth, glow } = outfit
  return [
    part(tube(0.56, 0.38, 0.74, 7), armour, { at: [0, 1.36, 0], stretch: [1, 1, 0.76] }),
    part(tube(0.3, 0.42, 0.14, 7), shade, { at: [0, 1.77, -0.02], stretch: [1, 1, 0.82] }),
    part(tube(0.37, 0.37, 0.18, 7), shade, { at: [0, 0.95, 0], stretch: [1, 1, 0.84] }),
    part(tube(0.4, 0.55, 0.32, 7), armour, { at: [0, 0.76, 0], stretch: [1, 1, 0.8] }),
    part(box(0.3, 0.55, 0.06), cloth, { at: [0, 0.68, 0.43], turn: [-0.12, 0, 0] }),
    part(box(0.82, 0.09, 0.08), trim, { at: [0, 1.53, 0.4], turn: [-0.2, 0, 0], glow }),
    part(box(0.2, 0.2, 0.09), rank > 1 ? trim : shade, { at: [0, 1.31, 0.38], turn: [0, 0, Math.PI / 4], glow: rank > 1 ? glow * 1.2 : 1 }),
    ...(rank > 2 ? [part(ball(0.07), outfit.eyes, { at: [0, 1.31, 0.44], glow: 2.4 })] : []),
    ...bothSides((side) => pauldron(side, outfit, rank)),
  ]
}

export const cloakGeometry = ({ cloth, trim, glow }: OrinOutfit, rank: number) => [
  sheet([[0, -0.3, -0.06], [-0.4, 0, -0.02], [-0.52, -0.95, -0.12], [-0.34, -0.8, -0.1], [-0.2, -1.2 - rank * 0.04, -0.14], [0, -0.92, -0.1], [0.18, -1.08, -0.13], [0.34, -0.72, -0.1], [0.5, -0.9, -0.12], [0.4, 0, -0.02], [-0.4, 0, -0.02]], cloth),
  ...(rank ? [part(box(0.84, 0.1, 0.09), trim, { at: [0, -0.02, -0.04], glow })] : []),
]

export const wingGeometry = ({ feather, quill, glow }: OrinOutfit, rank: number): BufferGeometry[] => {
  const count = 5 + Math.min(rank, 3)
  return [
    limb([0, 0, 0], [0.55, 0.72, -0.18], 0.14, 0.11, quill, glow),
    limb([0.55, 0.72, -0.18], [1.4, 0.55, -0.34], 0.11, 0.05, quill, glow),
    ...Array.from({ length: count }, (_, index) => {
      const share = index / (count - 1)
      const x = 0.2 + share * 1.18
      const y = share < 0.45 ? 0.27 + share * 1.0 : 0.72 - (share - 0.45) * 0.3
      const z = -0.07 - share * 0.27 - (index % 2) * 0.03
      const length = 0.95 + share * 0.55 + rank * 0.05
      const lean = 0.08 + share * 0.55
      const tip: [number, number, number] = [x + lean * length, y - length * (1 - lean * 0.4), z - 0.08]
      return sheet([[x, y, z], [x - 0.16, y - 0.22, z], [tip[0] - 0.17, tip[1] + 0.2, tip[2]], tip, [tip[0] + 0.08, tip[1] + 0.3, tip[2]], [x + 0.17, y - 0.05, z]], index % 2 ? quill : feather, index % 2 ? 1 : glow)
    }),
  ]
}

export const stumpGeometry = ({ quill, feather, shade }: OrinOutfit): BufferGeometry[] => [
  limb([0, 0, 0], [-0.34, 0.36, -0.14], 0.14, 0.11, quill),
  part(boulder(0.14), shade, { at: [-0.37, 0.39, -0.15] }),
  spike([-0.34, 0.4, -0.15], [-0.52, 0.56, -0.2], 0.07, feather),
  spike([-0.3, 0.3, -0.12], [-0.46, -0.04, -0.2], 0.09, feather),
  spike([-0.18, 0.2, -0.1], [-0.24, -0.14, -0.18], 0.08, quill),
]

export const legGeometry = ({ plate: armour, shade, trim, glow }: OrinOutfit, side: number): BufferGeometry[] => [
  limb(mirror(side, [0, 0.04, 0]), mirror(side, [0.05, -0.32, 0.02]), 0.19, 0.16, shade, 1, 6),
  part(cone(0.13, 0.2, 5), trim, { at: mirror(side, [0.05, -0.27, 0.19]), turn: [Math.PI / 2, 0, 0], glow }),
  part(tube(0.17, 0.23, 0.34, 6), armour, { at: mirror(side, [0.07, -0.45, 0.02]) }),
  part(box(0.36, 0.14, 0.48), shade, { at: mirror(side, [0.08, -0.59, 0.09]) }),
]
