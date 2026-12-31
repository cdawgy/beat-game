import type { Triple } from '../../scene/creatures/parts'

export const sides = [-1, 1] as const
export type Side = (typeof sides)[number]

export const neckBones = 5
export const tailBones = 9

export const neckLength = 0.86
export const tailLength = (index: number) => 1.12 - index * 0.055

export const neckRoot: Triple = [0, 0.5, 1.9]
export const tailRoot: Triple = [0, 0, -1.7]

export const wingRoot: Triple = [1.05, 1, 0.9]
export const wingRear: Triple = [0.75, 0.25, -2]
export const upperWing = 3
export const foreWing = 3.3
export const fingerLengths = [5.2, 5.1, 4.4]

export type LegKind = 'hind' | 'fore'
export type LegShape = { root: Triple; thigh: number; shin: number; foot: number; girth: number }

export const legShapes: Record<LegKind, LegShape> = {
  hind: { root: [0.95, -0.3, -1.35], thigh: 1.5, shin: 1.45, foot: 0.8, girth: 1 },
  fore: { root: [0.85, -0.5, 1.2], thigh: 1, shin: 1, foot: 0.45, girth: 0.72 },
}

export const boneNames = [
  'chest',
  'hips',
  ...Array.from({ length: neckBones }, (_, index) => `neck${index}`),
  'head',
  'jaw',
  ...Array.from({ length: tailBones }, (_, index) => `tail${index}`),
  ...sides.flatMap((side) => [
    `tailFin${side}`,
    `upperWing${side}`,
    `foreWing${side}`,
    ...fingerLengths.map((_, index) => `finger${index}${side}`),
    ...(['hind', 'fore'] as const).flatMap((kind) => ['Thigh', 'Shin', 'Foot', 'Toes'].map((joint) => `${kind}${joint}${side}`)),
  ]),
]
