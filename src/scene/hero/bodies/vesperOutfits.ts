import type { BufferGeometry } from 'three'
import { arc, ball, bothSides, box, cone, part, tube } from '../../creatures/parts'
import { limb } from '../../creatures/shapes'
import { plate, type Outline } from '../../items/shapes'

export type SpectralOutfit = { robe: string; hood: string; trim: string; mist: string; mask: string; iron: string; eyes: string; lamp: string }

export const spectralOutfits: SpectralOutfit[] = [
  { robe: '#9cc6d6', hood: '#7fb0c6', trim: '#c4e4ec', mist: '#2fb3ac', mask: '#e6eeee', iron: '#4a5a70', eyes: '#2dffe6', lamp: '#c4f0ff' },
  { robe: '#a0cedd', hood: '#80b8ce', trim: '#c9e8f2', mist: '#23b3ae', mask: '#dfeaec', iron: '#66788f', eyes: '#48ffea', lamp: '#caf4ff' },
  { robe: '#a8d8e4', hood: '#88c4d6', trim: '#e6d48e', mist: '#25beb6', mask: '#e4eeee', iron: '#7d8da2', eyes: '#6afff0', lamp: '#d4f8ff' },
  { robe: '#b4e0e8', hood: '#94cedc', trim: '#f0cf6a', mist: '#30ccc0', mask: '#eaf1ef', iron: '#a08a4e', eyes: '#9cfff4', lamp: '#e2faff' },
  { robe: '#c2e8ec', hood: '#a4dae4', trim: '#ffcf52', mist: '#48dccc', mask: '#f2f5ee', iron: '#c09a3e', eyes: '#d6fffa', lamp: '#effcff' },
]

export const wrist = { x: 0.64, y: 1.02, z: 0.34 }

const maskOutline: Outline = [[0, -0.36], [0.13, -0.24], [0.23, 0], [0.24, 0.18], [0.13, 0.2], [0.15, 0.3], [0, 0.35], [-0.17, 0.31], [-0.25, 0.14], [-0.22, -0.04], [-0.13, -0.24]]
const maskCracks: Outline[] = [
  [[0.12, 0.2], [0.06, 0.12], [0.09, 0.05], [0.02, -0.05], [0.035, -0.05], [0.115, 0.05], [0.085, 0.115], [0.15, 0.19]],
  [[0.05, -0.02], [0.1, -0.1], [0.08, -0.2], [0.1, -0.2], [0.125, -0.1], [0.07, -0.01]],
  [[-0.2, -0.06], [-0.13, -0.12], [-0.12, -0.2], [-0.1, -0.2], [-0.105, -0.11], [-0.19, -0.03]],
]
const eyeOutline = (side: number): Outline => [[side * 0.045, 0.03], [side * 0.18, 0.09], [side * 0.17, 0], [side * 0.09, -0.03]]
const maskTilt = -0.34
const maskDepth = 0.27

const onMask = (outline: Outline, colour: string, lift: number, thickness: number, glow = 1, grow = 1) =>
  part(plate(outline.map(([x, y]) => [x * grow, y * grow]), thickness), colour, { at: [0, 0, lift], glow }).rotateX(maskTilt).translate(0, 0.02, maskDepth)

export const maskGeometry = ({ mask, eyes }: SpectralOutfit) => [
  part(plate(maskOutline, 0.14, 0.045), mask).rotateX(maskTilt).translate(0, 0.02, maskDepth),
  ...maskCracks.map((crack) => onMask(crack, '#16303c', 0.075, 0.03)),
  ...[-1, 1].flatMap((side) => [onMask(eyeOutline(side), '#0a1a22', 0.075, 0.03, 1, 1.25), onMask(eyeOutline(side), eyes, 0.095, 0.03, 2.4)]),
]

export const hoodGeometry = ({ hood, trim }: SpectralOutfit) => [
  part(ball(0.43), hood, { at: [0, 0.1, -0.14], stretch: [0.95, 1.12, 1] }),
  part(cone(0.33, 0.66, 6), hood, { at: [0, 0.28, -0.46], turn: [-1.25, 0, 0] }),
  part(cone(0.13, 0.46, 5), hood, { at: [0, 0.2, -0.86], turn: [-2.2, 0, 0] }),
  part(arc(0.335, 0.12, Math.PI * 1.36, 9), hood, { turn: [0, 0, -Math.PI * 0.18], stretch: [0.86, 1.12, 1.25] }).rotateX(maskTilt).translate(0, 0.05, 0.17),
  part(arc(0.35, 0.034, Math.PI * 1.3, 9), trim, { turn: [0, 0, -Math.PI * 0.15], stretch: [0.86, 1.12, 1] }).rotateX(maskTilt).translate(0, 0.05, 0.315),
]

export const torsoGeometry = ({ robe, hood, trim, mask, iron }: SpectralOutfit, rank: number): BufferGeometry[] => [
  part(tube(0.19, 0.29, 0.62, 7), robe, { at: [0, 1.4, 0], stretch: [1, 1, 0.82] }),
  part(tube(0.13, 0.46, 0.34, 7), hood, { at: [0, 1.62, -0.02], stretch: [1, 1, 0.78] }),
  part(tube(0.3, 0.32, 0.09, 7), trim, { at: [0, 1.17, 0], stretch: [1, 1, 0.84] }),
  part(box(0.13, 0.17, 0.05), rank > 1 ? trim : iron, { at: [0, 1.44, 0.29], turn: [-0.2, 0, Math.PI / 4] }),
  ...bothSides((side) => [
    limb([side * 0.34, 1.56, 0], [side * 0.5, 1.26, 0.12], 0.12, 0.11, robe, 1, 6),
    limb([side * 0.48, 1.3, 0.1], [side * wrist.x, wrist.y + 0.02, wrist.z - 0.02], 0.1, 0.2, robe, 1, 6),
    limb([side * 0.6, 1.08, 0.28], [side * (wrist.x + 0.02), wrist.y - 0.08, wrist.z + 0.08], 0.06, 0.045, mask, 1, 5),
    ...[-0.05, 0.01, 0.07].map((spread, finger) => limb([side * (wrist.x + spread * 0.7), wrist.y - 0.07, wrist.z + 0.07], [side * (wrist.x + spread * 1.6), wrist.y - 0.25 - (finger % 2) * 0.04, wrist.z + 0.16], 0.026, 0.008, mask, 1, 4)),
    part(arc(0.115, 0.042, Math.PI * 2, 7), iron, { at: [side * (wrist.x + 0.01), wrist.y - 0.03, wrist.z + 0.03], turn: [1.05, 0, side * 0.3] }),
  ]),
]
