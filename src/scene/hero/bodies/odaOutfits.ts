import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, boulder, box, cone, part, tube, type Triple } from '../../creatures/parts'
import { limb, mirror, sheet, spike } from '../../creatures/shapes'

export type OdaOutfit = { dress: string; wrap: string; trim: string; leaves: [string, string, string]; basket: string; band: string; skin: string; hair: string; seed: string; eyes: string; lamp: string; glow: number }

const keeper = { skin: '#a0684a', hair: '#e8e4dc', basket: '#c89858', band: '#7a5030', eyes: '#fff4c8' }

export const odaOutfits: OdaOutfit[] = [
  { ...keeper, dress: '#6c5478', wrap: '#e0a030', trim: '#f0dcb0', leaves: ['#c8843c', '#a86830', '#e0a850'], seed: '#ffd87a', lamp: '#ffe4b0', glow: 1 },
  { ...keeper, dress: '#705480', wrap: '#e8a834', trim: '#f4e0b4', leaves: ['#c8943c', '#8c8434', '#e4b050'], seed: '#f4e07a', lamp: '#f8e8b0', glow: 1.05 },
  { ...keeper, dress: '#765488', wrap: '#f0b038', trim: '#f8e6bc', leaves: ['#a89c3c', '#6c9438', '#d8b850'], seed: '#dcf080', lamp: '#eef0b4', glow: 1.1 },
  { ...keeper, dress: '#7a5490', wrap: '#f8b83c', trim: '#fcecc4', leaves: ['#78ac40', '#50a048', '#c0c050'], seed: '#c0fc90', lamp: '#e0fcc0', glow: 1.18 },
  { ...keeper, dress: '#805498', wrap: '#ffc040', trim: '#fff4d0', leaves: ['#58c450', '#34b068', '#a0dc58'], seed: '#a8ffb0', lamp: '#d4ffd0', glow: 1.25 },
]

const leaf = ([x, y, z]: Triple, width: number, length: number, flare: number, colour: string, glow: number) =>
  sheet([[x, y, z], [x - width, y - length * 0.4, z - flare * 0.5], [x, y - length, z - flare], [x + width, y - length * 0.4, z - flare * 0.5], [x, y, z]], colour, glow)

const mantle = (leaves: OdaOutfit['leaves'], glow: number): BufferGeometry[] =>
  bothSides((side) => [
    [0.3, 1.82, 0.14], [0.56, 1.8, 0.02], [0.72, 1.72, -0.2], [0.55, 1.78, -0.32],
  ].map(([x, y, z], index) =>
    sheet([mirror(side, [x - 0.2, y, z - 0.08]), mirror(side, [x + 0.06, y + 0.03, z + 0.18]), mirror(side, [x + 0.3, y - 0.38, z + 0.08]), mirror(side, [x - 0.06, y - 0.22, z - 0.04]), mirror(side, [x - 0.2, y, z - 0.08])], leaves[index % 3], glow * 1.4),
  ))

export const torsoGeometry = ({ dress, wrap, trim, skin, seed, leaves, glow }: OdaOutfit, rank: number): BufferGeometry[] => [
  ...mantle(leaves, glow),
  part(tube(0.42, 0.38, 0.72, 8), dress, { at: [0, 1.38, 0], stretch: [1, 1, 0.82] }),
  part(tube(0.4, 0.62, 0.62, 8), dress, { at: [0, 0.78, 0], stretch: [1, 1, 0.85] }),
  part(tube(0.63, 0.66, 0.09, 8), trim, { at: [0, 0.5, 0], stretch: [1, 1, 0.85], glow }),
  part(tube(0.43, 0.45, 0.17, 8), wrap, { at: [0, 1.04, 0], stretch: [1, 1, 0.85], glow }),
  part(box(0.24, 0.46, 0.05), wrap, { at: [0.12, 0.76, 0.48], turn: [-0.2, 0, 0.06], glow }),
  part(arc(0.26, 0.05, Math.PI, 8), trim, { at: [0, 1.7, 0.2], turn: [0.6, 0, Math.PI] }),
  part(ball(0.09), seed, { at: [0, 1.41, 0.38], glow: 1.8 * glow }),
  part(boulder(0.14), skin, { at: [-0.62, 0.92, 0.3] }),
  part(boulder(0.14), skin, { at: [0.62, 0.92, 0.3] }),
  ...bothSides((side) => [
    limb([side * 0.42, 1.62, 0], [side * 0.62, 1.28, 0.06], 0.17, 0.14, dress, 1, 6),
    limb([side * 0.62, 1.28, 0.06], [side * 0.62, 0.98, 0.27], 0.13, 0.11, skin, 1, 6),
    part(tube(0.14, 0.14, 0.09, 6), wrap, { at: [side * 0.62, 1.07, 0.21], turn: [-0.75, 0, 0], glow }),
    limb([side * 0.26, 1.72, 0.16], [side * 0.3, 1.24, 0.33], 0.045, 0.045, '#7a5030'),
  ]),
  ...(rank > 2 ? [-0.2, 0, 0.2].map((x) => part(ball(0.05), seed, { at: [x, 1.05, 0.39], glow: 2.2 })) : []),
]

export const headGeometry = ({ skin, hair, wrap, eyes, seed, glow }: OdaOutfit, rank: number): BufferGeometry[] => [
  part(ball(0.3), skin, { at: [0, 0.03, 0.02], stretch: [0.98, 0.98, 0.92] }),
  part(ball(0.31), hair, { at: [0, 0.12, -0.08], stretch: [1.08, 0.86, 1] }),
  part(tube(0.31, 0.34, 0.16, 8), wrap, { at: [0, 0.23, -0.02], turn: [-0.18, 0, 0], glow }),
  part(ball(0.21), wrap, { at: [0, 0.4, -0.1], stretch: [1.1, 0.8, 1], glow }),
  part(ball(0.16), hair, { at: [0, 0.1, -0.36] }),
  ...bothSides((side) => [
    part(box(0.085, 0.035, 0.04), eyes, { at: [side * 0.11, 0.06, 0.29], turn: [0, 0, -side * 0.18], glow: 2.6 }),
    part(arc(0.06, 0.018, Math.PI * 2, 7), wrap, { at: [side * 0.3, -0.06, 0.02], turn: [0, Math.PI / 2, 0], glow: 1.4 }),
  ]),
  part(cone(0.05, 0.1, 4), skin, { at: [0, -0.01, 0.31], turn: [Math.PI / 2, 0, 0] }),
  ...(rank > 1 ? [spike([0.2, 0.36, 0.02], [0.4 + rank * 0.02, 0.6 + rank * 0.03, 0], 0.06, seed, 1.6)] : []),
  ...(rank > 3 ? [spike([-0.2, 0.36, 0.02], [-0.46, 0.66, -0.04], 0.06, seed, 1.6)] : []),
]

export const cloakGeometry = ({ leaves, glow }: OdaOutfit, rank: number): BufferGeometry[] => [
  ...[
    { count: 4, top: 0.12, spread: 0.92, back: 0, flare: 0.08 },
    { count: 5, top: -0.2, spread: 1.12, back: -0.08, flare: 0.12 },
    { count: 6, top: -0.55, spread: 1.32, back: -0.16, flare: 0.16 },
    { count: 7, top: -0.88, spread: 1.46, back: -0.24, flare: 0.2 },
  ].flatMap(({ count, top, spread, back, flare }, row) =>
    Array.from({ length: count }, (_, index) => {
      const across = index / (count - 1) - 0.5
      return leaf([across * spread * 1.15, top + (index % 2) * 0.07, back + Math.abs(across) * 0.36], (spread / count) * 0.8, 0.5 + rank * 0.015 + ((index + row) % 2) * 0.09, flare, leaves[(index + row) % 3], glow)
    }),
  ),
  ...bothSides((side) => [leaf(mirror(side, [0.46, 0.2, 0.3]), 0.2, 0.42, 0.05, leaves[1], glow), leaf(mirror(side, [0.3, 0.24, 0.42]), 0.16, 0.36, -0.06, leaves[0], glow)]),
]

export const basketGeometry = ({ basket, band, seed, trim, leaves, glow }: OdaOutfit, rank: number): BufferGeometry[] => [
  part(tube(0.48, 0.3, 0.72, 9), basket, { at: [0, 0, 0] }),
  ...[-0.2, 0.08].map((y) => part(tube(0.42 + y * 0.2, 0.4 + y * 0.2, 0.08, 9), band, { at: [0, y, 0] })),
  part(arc(0.48, 0.07, Math.PI * 2, 11), trim, { at: [0, 0.36, 0], turn: [Math.PI / 2, 0, 0], glow }),
  part(tube(0.44, 0.44, 0.04, 9), band, { at: [0, 0.34, 0] }),
  ...[[0, 0.44, 0], [0.22, 0.4, 0.1], [-0.2, 0.42, 0.14], [0.05, 0.4, -0.24], [-0.18, 0.4, -0.14], [0.2, 0.41, -0.13]].map(([x, y, z], index) =>
    part(ball(0.12), index % 2 ? seed : basket, { at: [x, y, z], glow: index % 2 ? 1.7 * glow : 1.2 }),
  ),
  ...Array.from({ length: rank }, (_, index) => spike([(index - 1.5) * 0.16, 0.42, -0.05], [(index - 1.5) * 0.34, 0.86 + (index % 2) * 0.14, -0.14], 0.07, leaves[index % 3], glow * 1.2)),
]

export const legGeometry = ({ dress, band, skin }: OdaOutfit): BufferGeometry[] => [
  part(tube(0.15, 0.13, 0.34, 6), dress, { at: [0, -0.14, 0] }),
  part(tube(0.11, 0.1, 0.24, 6), skin, { at: [0, -0.4, 0] }),
  part(box(0.24, 0.16, 0.36), band, { at: [0, -0.58, 0.06] }),
]
