import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, boulder, box, cone, part, tube, type Triple } from '../../creatures/parts'
import { limb, mirror, spike } from '../../creatures/shapes'

export type BrunnaOutfit = { leather: string; apron: string; mail: string; trim: string; skin: string; copper: string; anvil: string; rune: string; lamp: string; glow: number }

export const brunnaOutfits: BrunnaOutfit[] = [
  { leather: '#4a5a6e', apron: '#8a5e3c', mail: '#8a909e', trim: '#a8905c', skin: '#e0a67c', copper: '#d0702e', anvil: '#565c6c', rune: '#ffb050', lamp: '#ffd8a8', glow: 1 },
  { leather: '#46607c', apron: '#96663e', mail: '#9aa0b0', trim: '#c4a45c', skin: '#e2a87e', copper: '#dc7a30', anvil: '#606878', rune: '#ffc060', lamp: '#ffdeb0', glow: 1 },
  { leather: '#3e648c', apron: '#a46e40', mail: '#aab2c4', trim: '#e4bc58', skin: '#e4aa80', copper: '#e88434', anvil: '#687288', rune: '#ffd070', lamp: '#ffe4b8', glow: 1.05 },
  { leather: '#34689c', apron: '#b07842', mail: '#bcc6da', trim: '#ffd25c', skin: '#e8ae84', copper: '#f49038', anvil: '#727e98', rune: '#ffe090', lamp: '#ffeac4', glow: 1.1 },
  { leather: '#2a6cae', apron: '#bc8246', mail: '#d0dcf0', trim: '#ffe27a', skin: '#ecb288', copper: '#ffa040', anvil: '#7e8cac', rune: '#fff2c0', lamp: '#fff2d4', glow: 1.15 },
]

const braid = (from: Triple, to: Triple, colour: string, trim: string, links: number) => [
  ...Array.from({ length: links }, (_, index) => {
    const share = (index + 0.5) / links
    const at = from.map((start, axis) => start + (to[axis] - start) * share) as Triple
    return part(ball(0.15 - share * 0.055), colour, { at: [at[0] + (index % 2 ? 0.035 : -0.035), at[1], at[2]], stretch: [1, 1.25, 1], glow: 1.1 })
  }),
  part(tube(0.085, 0.085, 0.09, 6), trim, { at: to }),
  spike([to[0], to[1] - 0.04, to[2]], [to[0], to[1] - 0.25, to[2] + 0.02], 0.08, colour, 1.1, 5),
]

export const headGeometry = ({ skin, copper, mail, trim, rune, glow }: BrunnaOutfit, rank: number): BufferGeometry[] => [
  part(ball(0.4), skin, { at: [0, 0.02, 0.06], stretch: [1.1, 0.95, 0.95] }),
  part(tube(0.24, 0.41, 0.3, 8), mail, { at: [0, 0.36, -0.08] }),
  part(tube(0.43, 0.43, 0.09, 8), trim, { at: [0, 0.23, -0.08], glow }),
  part(box(0.13, 0.26, 0.1), mail, { at: [0, 0.1, 0.46] }),
  part(ball(0.13), skin, { at: [0, -0.06, 0.48], stretch: [1.1, 1, 1] }),
  part(boulder(0.24), copper, { at: [0, -0.28, 0.34], stretch: [1.35, 0.75, 0.75], glow: 1.05 }),
  ...bothSides((side) => [
    part(box(0.1, 0.06, 0.05), '#2a140a', { at: [side * 0.16, 0.06, 0.44] }),
    part(box(0.17, 0.06, 0.1), copper, { at: [side * 0.17, 0.15, 0.42], turn: [0, 0, side * 0.2] }),
    spike([side * 0.38, 0.32, 0], [side * (0.72 + rank * 0.04), 0.66 + rank * 0.05, -0.05], 0.14, trim, glow, 5),
  ]),
  ...(rank > 2 ? [part(ball(0.09), rune, { at: [0, 0.56, 0.12], glow: 2.6 })] : [part(ball(0.08), trim, { at: [0, 0.52, 0] })]),
]

const anvil = ({ anvil: steel, trim, rune, glow }: BrunnaOutfit, rank: number) => [
  part(box(0.95, 0.3, 0.46), steel, { at: [0, 1.95, -0.82] }),
  part(cone(0.19, 0.55, 5), steel, { at: [0.74, 1.95, -0.82], turn: [0, 0, -Math.PI / 2] }),
  part(box(0.42, 0.34, 0.34), steel, { at: [0, 1.64, -0.82] }),
  part(box(0.7, 0.18, 0.5), steel, { at: [0, 1.39, -0.82] }),
  part(box(0.97, 0.07, 0.48), trim, { at: [0, 2.12, -0.82], glow }),
  part(box(0.07, 0.22, 0.03), rune, { at: [0, 1.95, -1.07], glow: 2.2 }),
  ...(rank ? bothSides((side) => [part(box(0.06, 0.2, 0.03), rune, { at: [side * 0.24, 1.95, -1.07], turn: [0, 0, side * 0.6], glow: 1.6 + rank * 0.2 })]) : []),
]

const arm = (side: number, { leather, mail, trim, skin, rune, glow }: BrunnaOutfit, rank: number) => [
  part(boulder(0.36), mail, { at: [side * 0.82, 1.6, 0], stretch: [1.1, 0.85, 1.05] }),
  part(tube(0.34, 0.4, 0.1, 6), trim, { at: [side * 0.86, 1.43, 0], turn: [0, 0, side * 0.35], glow }),
  ...(rank > 1 ? [spike([side * 0.95, 1.8, 0], [side * (1.18 + rank * 0.03), 2.02 + rank * 0.03, -0.05], 0.1, trim, glow)] : []),
  limb([side * 0.86, 1.45, 0], [side * 0.93, 1.16, 0.1], 0.21, 0.2, skin, 1, 6),
  limb([side * 0.93, 1.16, 0.1], [side * 0.82, 0.96, 0.3], 0.22, 0.25, leather, 1, 6),
  part(boulder(0.2), skin, { at: [side * 0.8, 0.9, 0.36] }),
  part(arc(0.22, 0.05, Math.PI * 2, 6), rank > 3 ? rune : trim, { at: [side * 0.85, 1.04, 0.23], turn: [1, 0, 0], glow: rank > 3 ? 2 : glow }),
]

export const torsoGeometry = (outfit: BrunnaOutfit, rank: number): BufferGeometry[] => {
  const { leather, apron, mail, trim, copper, rune, glow } = outfit
  return [
    part(tube(0.78, 0.66, 0.8, 8), leather, { at: [0, 1.28, 0], stretch: [1, 1, 0.78] }),
    part(tube(0.44, 0.7, 0.18, 8), mail, { at: [0, 1.76, -0.02], stretch: [1, 1, 0.8] }),
    part(tube(0.69, 0.69, 0.17, 8), '#4a2c18', { at: [0, 0.9, 0], stretch: [1, 1, 0.8] }),
    part(tube(0.68, 0.82, 0.26, 8), mail, { at: [0, 0.71, 0], stretch: [1, 1, 0.78] }),
    part(box(0.72, 0.85, 0.07), apron, { at: [0, 0.83, 0.62], turn: [-0.06, 0, 0] }),
    part(box(0.26, 0.2, 0.1), trim, { at: [0, 0.91, 0.67], glow }),
    part(box(0.1, 0.1, 0.11), rune, { at: [0, 0.91, 0.68], turn: [0, 0, Math.PI / 4], glow: 1.8 + rank * 0.2 }),
    ...braid([-0.24, 1.72, 0.52], [-0.46, 0.92 - rank * 0.03, 0.74], copper, trim, 5),
    ...braid([0, 1.68, 0.56], [0, 0.74 - rank * 0.03, 0.78], copper, trim, 6),
    ...braid([0.24, 1.72, 0.52], [0.46, 0.92 - rank * 0.03, 0.74], copper, trim, 5),
    ...bothSides((side) => [
      ...arm(side, outfit, rank),
      part(box(0.13, 0.9, 0.09), '#4a2c18', { at: [side * 0.4, 1.56, 0.44], turn: [-0.3, 0, side * -0.12] }),
    ]),
    ...anvil(outfit, rank),
  ]
}

export const clothGeometry = ({ leather, trim, glow }: BrunnaOutfit, rank: number) => [
  part(box(1.05, 0.95 + rank * 0.03, 0.08), leather, { at: [0, -0.62, -0.18] }),
  part(box(1.09, 0.09, 0.1), trim, { at: [0, -1.08 - rank * 0.015, -0.18], glow }),
]

export const legGeometry = ({ leather, mail, trim, anvil: steel, glow }: BrunnaOutfit, side: number): BufferGeometry[] => [
  limb(mirror(side, [0.08, 0.06, 0]), mirror(side, [0.14, -0.34, 0.02]), 0.27, 0.24, leather, 1, 6),
  part(tube(0.24, 0.3, 0.2, 7), mail, { at: mirror(side, [0.15, -0.4, 0.02]) }),
  part(box(0.48, 0.24, 0.62), steel, { at: mirror(side, [0.16, -0.54, 0.1]) }),
  part(box(0.5, 0.08, 0.14), trim, { at: mirror(side, [0.16, -0.46, 0.38]), glow }),
]
