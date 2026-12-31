import { arc, ball, bothSides, box, combine, cone, part, tube } from '../../creatures/parts'

export type Outfit = { cloak: string; trim: string; tunic: string; boots: string; eyes: string; lamp: string; glow: number }

export const outfits: Outfit[] = [
  { cloak: '#b8682f', trim: '#d9a86a', tunic: '#c7a57a', boots: '#7a4a2a', eyes: '#6fefff', lamp: '#ffe2b0', glow: 1 },
  { cloak: '#5f86c4', trim: '#d5deee', tunic: '#a9b4c8', boots: '#565d7a', eyes: '#8ff4ff', lamp: '#dfeaff', glow: 1 },
  { cloak: '#c98410', trim: '#ffd455', tunic: '#e0bc55', boots: '#96601c', eyes: '#aefcff', lamp: '#ffdd90', glow: 1 },
  { cloak: '#e5b84e', trim: '#ffe9a0', tunic: '#ead9ae', boots: '#c08a2a', eyes: '#dffcff', lamp: '#fff0c0', glow: 1 },
  { cloak: '#f2dc9c', trim: '#ffc93c', tunic: '#f6eedb', boots: '#e0a830', eyes: '#ffffff', lamp: '#fff0cc', glow: 1.05 },
]

export const torsoGeometry = ({ tunic, trim, boots, glow }: Outfit, rank: number) =>
  combine([
    part(tube(0.34, 0.48, 0.95, 7), tunic, { at: [0, 1.12, 0] }),
    part(tube(0.47, 0.47, 0.14, 7), boots, { at: [0, 0.92, 0] }),
    ...bothSides((side) => [
      part(ball(rank ? 0.25 : 0.2), rank ? trim : tunic, { at: [side * 0.46, 1.52, 0], glow }),
      part(box(0.17, 0.6, 0.19), tunic, { at: [side * 0.54, 1.15, 0.08], turn: [-0.25, 0, side * 0.15] }),
      part(ball(0.12), rank > 1 ? trim : boots, { at: [side * 0.6, 0.85, 0.18], glow }),
    ]),
    ...(rank > 1 ? [part(box(0.12, 0.8, 0.1), trim, { at: [0, 1.2, 0.41], turn: [-0.1, 0, 0], glow })] : []),
  ])

export const headGeometry = ({ cloak, trim, eyes, glow }: Outfit) =>
  combine([
    part(ball(0.34), '#ffd9b3', { at: [0, 0.02, 0.1] }),
    part(ball(0.46), cloak, { at: [0, 0.14, -0.1] }),
    part(cone(0.32, 0.65, 6), cloak, { at: [0, 0.38, -0.4], turn: [-1, 0, 0] }),
    part(arc(0.34, 0.08, Math.PI, 8), trim, { at: [0, 0.12, 0.3], turn: [-0.35, 0, 0], glow }),
    ...bothSides((side) => [part(box(0.09, 0.08, 0.05), eyes, { at: [side * 0.12, 0.02, 0.43], glow: 2.5 })]),
  ])

export const cloakGeometry = ({ cloak, trim, glow }: Outfit, rank: number) => {
  const length = 1.1 + rank * 0.08
  const width = 0.6 + rank * 0.07
  return combine([
    part(tube(0.4, width, length, 6), cloak, { at: [0, -length / 2, -0.05], stretch: [1, 1, 0.28] }),
    ...(rank ? [part(box(width * 1.9, 0.11, 0.4), trim, { at: [0, -length, -0.05], glow: glow * 1.1 })] : []),
  ])
}

export const legGeometry = ({ boots }: Outfit) => combine([part(box(0.24, 0.65, 0.3), boots, { at: [0, -0.32, 0.02] })])
