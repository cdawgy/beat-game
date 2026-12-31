import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, box, cone, part, tube, type Triple } from '../../creatures/parts'
import { band, limb, mirror, sheet, spike } from '../../creatures/shapes'

export type TansyOutfit = { dress: string; ribbons: string[]; trim: string; skin: string; fur: string; hair: string; shine: string; bell: string; eyes: string; lamp: string; glow: number }

const faun = { skin: '#f0c098', fur: '#a8683c', hair: '#e07828', shine: '#ffa850' }

export const tansyOutfits: TansyOutfit[] = [
  { ...faun, dress: '#3a8a78', ribbons: ['#5fe0b0', '#e8b0d8', '#ffd870'], trim: '#e8d8a0', bell: '#e8c060', eyes: '#c8ff9a', lamp: '#ffd0a0', glow: 1 },
  { ...faun, dress: '#34927e', ribbons: ['#64eab8', '#f0b4e0', '#ffda70'], trim: '#f0dc98', bell: '#f0c658', eyes: '#d0ffa0', lamp: '#ffd6a8', glow: 1.05 },
  { ...faun, dress: '#2c9c86', ribbons: ['#6cf4c0', '#ffb4e8', '#ffe070'], trim: '#ffdf80', bell: '#ffcc50', eyes: '#d8ffaa', lamp: '#ffdcb0', glow: 1.1 },
  { ...faun, dress: '#22a68c', ribbons: ['#7cffc8', '#ffbcf0', '#ffe878'], trim: '#ffe270', bell: '#ffd448', eyes: '#e4ffbc', lamp: '#ffe2bc', glow: 1.18 },
  { ...faun, dress: '#18b296', ribbons: ['#9affd4', '#ffc8f6', '#fff08a'], trim: '#ffe860', bell: '#ffe040', eyes: '#f4ffdc', lamp: '#ffeacc', glow: 1.25 },
]

export const tailRoot = { x: 0, y: 0.3, z: -0.24 }

const ribbon = (angle: number, radius: number, top: number, length: number, width: number, flare: number, colour: string, glow: number) => {
  const at = (turn: number, reach: number, height: number): Triple => [Math.sin(turn) * reach, height, Math.cos(turn) * reach * 0.85]
  return sheet([at(angle - width, radius, top), at(angle - width * 0.8, radius + flare * 0.7, top - length * 0.8), at(angle + width * 0.2, radius + flare, top - length), at(angle, radius + flare * 0.5, top - length * 0.7), at(angle + width, radius + flare * 0.6, top - length * 0.55), at(angle + width, radius, top)], colour, glow)
}

export const torsoGeometry = ({ dress, ribbons, trim, skin, eyes, glow }: TansyOutfit, rank: number): BufferGeometry[] => [
  part(tube(0.24, 0.17, 0.55, 6), dress, { at: [0, 1.36, 0], stretch: [1, 1, 0.78] }),
  part(tube(0.11, 0.22, 0.14, 6), skin, { at: [0, 1.7, 0] }),
  part(tube(0.19, 0.2, 0.09, 7), trim, { at: [0, 1.08, 0], stretch: [1, 1, 0.82], glow }),
  part(box(0.09, 0.09, 0.05), rank > 2 ? eyes : trim, { at: [0, 1.45, 0.2], turn: [0, 0, Math.PI / 4], glow: rank > 2 ? 2.4 : 1.4 }),
  ...Array.from({ length: 11 }, (_, index) => ribbon((index / 11) * Math.PI * 2 + 0.29, 0.19, 1.08, 0.42 + (index % 3) * 0.1 + rank * 0.02, 0.26, 0.3 + rank * 0.025, index % 2 ? dress : ribbons[index % ribbons.length], index % 2 ? 1 : glow)),
  ...bothSides((side) => [
    limb([side * 0.24, 1.58, 0], [side * 0.5, 1.35, 0.08], 0.075, 0.065, skin, 1, 6),
    limb([side * 0.5, 1.35, 0.08], [side * 0.68, 1.04, 0.26], 0.065, 0.05, skin, 1, 6),
    part(ball(0.08), skin, { at: [side * 0.7, 1.0, 0.28] }),
    part(arc(0.075, 0.025, Math.PI * 2, 7), trim, { at: [side * 0.65, 1.09, 0.23], turn: [1.0, 0, side * 0.5], glow: glow * 1.2 }),
    sheet([[side * 0.24, 1.66, 0], [side * (0.56 + rank * 0.03), 1.62, -0.14], [side * 0.42, 1.45, -0.08], [side * 0.3, 1.5, 0.02]], ribbons[1], glow),
  ]),
]

export const headGeometry = ({ skin, hair, shine, trim, eyes, ribbons, glow }: TansyOutfit, rank: number): BufferGeometry[] => [
  part(ball(0.3), skin, { at: [0, 0.04, 0.02], stretch: [0.95, 1, 0.95] }),
  part(ball(0.34), hair, { at: [0, 0.15, -0.08], stretch: [1, 0.88, 1] }),
  spike([-0.08, 0.36, 0.14], [0.22, 0.12, 0.36], 0.11, hair),
  spike([0.08, 0.36, 0.1], [-0.24, 0.2, 0.3], 0.09, shine),
  spike([0, 0, 0.27], [0, -0.04, 0.37], 0.045, skin),
  ...bothSides((side) => [
    part(box(0.085, 0.055, 0.04), eyes, { at: [side * 0.11, 0.07, 0.29], turn: [0, 0, side * 0.3], glow: 2.6 }),
    spike(mirror(side, [0.26, 0.05, 0]), mirror(side, [0.62, 0.17, -0.1]), 0.09, skin),
    limb(mirror(side, [0.15, 0.36, 0.02]), mirror(side, [0.3, 0.62, -0.1]), 0.075, 0.055, trim, glow),
    spike(mirror(side, [0.3, 0.62, -0.1]), mirror(side, [0.28 + rank * 0.02, 0.76 + rank * 0.035, -0.36]), 0.06, trim, glow),
  ]),
  band(0.13, 0.055, ribbons[1], [0, 0.34, -0.28], glow),
]

export const tailGeometry = ({ hair, shine, ribbons, glow }: TansyOutfit, rank: number): BufferGeometry[] => [
  limb([0, 0, 0], [0, 0.18, -0.36], 0.13, 0.2, hair, 1, 6),
  limb([0, 0.18, -0.36], [0, -0.08, -0.72], 0.2, 0.18, shine, 1, 6),
  limb([0, -0.08, -0.72], [0, -0.5 - rank * 0.03, -0.88], 0.18, 0.11, hair, 1, 6),
  spike([0, -0.48 - rank * 0.03, -0.87], [0, -0.92 - rank * 0.05, -0.82], 0.12, shine),
  spike([0.04, 0.12, -0.4], [0.3, -0.15, -0.75], 0.09, hair),
  spike([-0.04, 0.12, -0.4], [-0.26, -0.25, -0.68], 0.08, shine),
  sheet([[0.08, 0.02, -0.02], [0.44, 0.02, -0.34], [0.4, -0.2, -0.62], [0.2, -0.04, -0.3]], ribbons[1], glow),
  sheet([[-0.08, 0.02, -0.02], [-0.5, 0.14, -0.28], [-0.56, -0.04, -0.55], [-0.22, 0.02, -0.28]], ribbons[0], glow),
]

export const cloakGeometry = ({ ribbons, glow }: TansyOutfit, rank: number): BufferGeometry[] =>
  [-0.34, -0.12, 0.13, 0.33].map((x, index) => {
    const length = 0.75 + (index % 2) * 0.22 + rank * 0.07
    const lean = x * 0.7
    return sheet([[x - 0.07, 0, 0], [x + lean - 0.1, -length * 0.6, -0.16], [x + lean * 1.6, -length, -0.2], [x + lean + 0.03, -length * 0.8, -0.18], [x + lean + 0.12, -length * 0.92, -0.2], [x + 0.07, 0, 0]], ribbons[(index + 1) % ribbons.length], glow)
  })

export const legGeometry = ({ skin, fur, bell, trim, glow }: TansyOutfit, rank: number, side: number): BufferGeometry[] => [
  limb([0, 0.08, 0], mirror(side, [0.02, -0.24, 0.14]), 0.12, 0.08, fur, 1, 6),
  limb(mirror(side, [0.02, -0.24, 0.14]), mirror(side, [0.03, -0.44, -0.07]), 0.08, 0.05, fur, 1, 6),
  limb(mirror(side, [0.03, -0.44, -0.07]), mirror(side, [0.03, -0.58, 0.02]), 0.045, 0.045, skin, 1, 6),
  part(cone(0.11, 0.14, 6), '#3a2418', { at: mirror(side, [0.03, -0.59, 0.05]) }),
  part(arc(0.075, 0.022, Math.PI * 2, 7), trim, { at: mirror(side, [0.03, -0.47, -0.05]), turn: [Math.PI / 2, 0, 0], glow }),
  ...Array.from({ length: 3 + Math.min(rank, 2) }, (_, index) => {
    const angle = (index / (3 + Math.min(rank, 2))) * Math.PI * 2
    return part(ball(0.045), bell, { at: mirror(side, [0.03 + Math.sin(angle) * 0.1, -0.49, -0.05 + Math.cos(angle) * 0.1]), glow: 1.9 })
  }),
]
