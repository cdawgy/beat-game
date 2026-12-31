import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, box, cone, part, tube, type Triple } from '../../creatures/parts'
import { limb, mirror, sheet, spike } from '../../creatures/shapes'

export type IxaOutfit = { tunic: string; sash: string; trim: string; feathers: [string, string, string]; tip: string; mask: string; beak: string; skin: string; hair: string; eyes: string; lamp: string; glow: number }

const hunter = { skin: '#a86c4c', hair: '#201828', eyes: '#d8fff8', beak: '#ffd060' }

export const ixaOutfits: IxaOutfit[] = [
  { ...hunter, tunic: '#2c6470', sash: '#e8d8b0', trim: '#c88848', feathers: ['#c06c38', '#9c5030', '#d88848'], tip: '#e8a860', mask: '#e0d0b0', lamp: '#ffd0a0', glow: 1 },
  { ...hunter, tunic: '#2c6c7a', sash: '#f0e0b4', trim: '#d89850', feathers: ['#cc743a', '#a85430', '#e4944c'], tip: '#ffc070', mask: '#e8d8b4', lamp: '#ffd4a0', glow: 1.08 },
  { ...hunter, tunic: '#2c7484', sash: '#f4e6bc', trim: '#e8a858', feathers: ['#d87c3c', '#b45830', '#f0a050'], tip: '#70e8d8', mask: '#f0e0bc', lamp: '#f4dcb0', glow: 1.15 },
  { ...hunter, tunic: '#2c7c8e', sash: '#f8ecc4', trim: '#f8bc60', feathers: ['#e48840', '#c06034', '#fcb058'], tip: '#68fce8', mask: '#f8e8c4', lamp: '#e8f0cc', glow: 1.22 },
  { ...hunter, tunic: '#2c8498', sash: '#fff4d0', trim: '#ffd070', feathers: ['#f09444', '#cc6838', '#ffc060'], tip: '#90fff0', mask: '#fff4d8', lamp: '#d8fff0', glow: 1.3 },
]

const feather = ([x, y, z]: Triple, width: number, length: number, spread: number, flare: number, colour: string, glow: number) =>
  sheet([[x, y, z], [x - width + spread * 0.5, y - length * 0.55, z - flare * 0.55], [x + spread, y - length, z - flare], [x + width + spread * 0.5, y - length * 0.55, z - flare * 0.55], [x, y, z]], colour, glow)

export const torsoGeometry = ({ tunic, sash, trim, skin, feathers, tip, glow }: IxaOutfit, rank: number): BufferGeometry[] => [
  part(tube(0.34, 0.24, 0.7, 7), tunic, { at: [0, 1.38, 0], stretch: [1, 1, 0.78] }),
  part(tube(0.26, 0.34, 0.26, 7), tunic, { at: [0, 0.9, 0], stretch: [1, 1, 0.8] }),
  part(tube(0.29, 0.3, 0.13, 7), sash, { at: [0, 1.06, 0], stretch: [1, 1, 0.82], glow }),
  limb([0.22, 1.05, 0.2], [0.5, 0.55, 0.1], 0.07, 0.03, sash, glow),
  limb([-0.28, 1.7, 0.18], [0.24, 1.1, 0.26], 0.05, 0.05, trim, glow),
  part(arc(0.24, 0.05, Math.PI, 8), trim, { at: [0, 1.7, 0.16], turn: [0.6, 0, Math.PI], glow }),
  part(box(0.14, 0.14, 0.06), tip, { at: [0, 1.45, 0.3], turn: [0, 0, Math.PI / 4], glow: 1.8 * glow }),
  ...bothSides((side) => [
    limb([side * 0.33, 1.62, 0], [side * 0.6, 1.32, 0.04], 0.12, 0.09, skin, 1, 6),
    limb([side * 0.6, 1.32, 0.04], [side * 0.64, 0.99, 0.27], 0.09, 0.08, skin, 1, 6),
    part(tube(0.11, 0.1, 0.18, 6), trim, { at: [side * 0.625, 1.11, 0.19], turn: [0.68, 0, 0], glow }),
    part(ball(0.11), skin, { at: [side * 0.64, 0.93, 0.3] }),
    ...[0, 1, 2].map((index) => spike(mirror(side, [0.3, 1.7, -0.02 - index * 0.12]), mirror(side, [0.68 + rank * 0.035, 1.82 - index * 0.14, -0.14 - index * 0.2]), 0.09, feathers[index], glow * 1.2)),
  ]),
]

export const headGeometry = ({ skin, hair, mask, beak, trim, eyes, tip, feathers, glow }: IxaOutfit, rank: number): BufferGeometry[] => [
  part(ball(0.27), skin, { at: [0, 0.02, 0.02], stretch: [0.95, 1, 0.92] }),
  part(ball(0.29), hair, { at: [0, 0.08, -0.1], stretch: [1.05, 0.95, 0.95] }),
  limb([0, 0.12, -0.32], [0, -0.3, -0.56], 0.13, 0.04, hair),
  part(tube(0.29, 0.3, 0.08, 8), trim, { at: [0, 0.18, -0.01], turn: [-0.22, 0, 0], glow }),
  part(ball(0.26), mask, { at: [0, 0.37, 0.07], turn: [-0.35, 0, 0], stretch: [1.15, 0.75, 1], glow }),
  spike([0, 0.42, 0.22], [0, 0.36, 0.82], 0.14, beak, 1.4 * glow),
  spike([0, 0.36, 0.78], [0, 0.2, 0.86], 0.06, beak, 1.4 * glow),
  ...bothSides((side) => [
    part(box(0.085, 0.085, 0.05), tip, { at: [side * 0.15, 0.47, 0.26], turn: [-0.4, 0, Math.PI / 4], glow: 2.4 }),
    part(box(0.085, 0.035, 0.04), eyes, { at: [side * 0.1, 0.04, 0.26], turn: [0, 0, side * 0.2], glow: 2.6 }),
    spike(mirror(side, [0.24, 0.36, -0.06]), mirror(side, [0.4 + rank * 0.02, 0.46 + rank * 0.035, -0.45]), 0.07, feathers[0], glow * 1.3),
  ]),
  part(cone(0.04, 0.09, 4), skin, { at: [0, -0.04, 0.28], turn: [Math.PI / 2, 0, 0] }),
  spike([0, 0.4, -0.06], [0, 0.78 + rank * 0.05, -0.38], 0.08, rank > 1 ? tip : feathers[2], glow * 1.4),
]

export const cloakGeometry = ({ feathers, tip, glow }: IxaOutfit, rank: number): BufferGeometry[] => [
  ...[
    { count: 3, top: 0.14, spread: 0.82, back: 0, length: 0.55 },
    { count: 4, top: -0.14, spread: 1.12, back: -0.1, length: 0.66 },
    { count: 5, top: -0.44, spread: 1.42, back: -0.2, length: 0.78 },
  ].flatMap(({ count, top, spread, back, length }, row) =>
    Array.from({ length: count }, (_, index) => {
      const across = index / (count - 1) - 0.5
      const long = length + rank * 0.035 + Math.abs(across) * 0.3
      return feather([across * spread, top, back + Math.abs(across) * 0.3], 0.13, long, across * 0.55, 0.18 + row * 0.05, feathers[(index + row) % 3], glow * 1.15)
    }),
  ),
  ...[-0.52, -0.2, 0.2, 0.52].map((x) => spike([x * 1.15, -1.02 - rank * 0.035, -0.55], [x * 1.45, -1.3 - rank * 0.045, -0.66], 0.05, tip, 1.5 * glow)),
]

export const legGeometry = ({ tunic, trim, skin }: IxaOutfit): BufferGeometry[] => [
  part(tube(0.12, 0.09, 0.34, 6), tunic, { at: [0, -0.13, 0] }),
  part(tube(0.085, 0.07, 0.3, 6), skin, { at: [0, -0.42, 0] }),
  part(tube(0.1, 0.09, 0.1, 6), trim, { at: [0, -0.48, 0] }),
  part(box(0.17, 0.13, 0.36), trim, { at: [0, -0.59, 0.08] }),
]
