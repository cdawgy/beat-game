import type { BufferGeometry } from 'three'
import { arc, part, type Triple } from '../../creatures/parts'

const linkRadius = 0.085
const linkThickness = 0.026
export const linkSpacing = 0.135

export const chainLink = ([x, y, z]: Triple, order: number, iron: string, sweep = Math.PI * 2) =>
  part(arc(linkRadius, linkThickness, sweep, 6), iron, { at: [x, y, z], turn: [0, order % 2 ? Math.PI / 2 : 0, 0], stretch: [0.75, 1.15, 1] })

export const hangingChain = (links: number, iron: string, glowingEnd: string): BufferGeometry[] => [
  ...Array.from({ length: links }, (_, order) => chainLink([0, -linkSpacing * (order + 0.6), 0], order, iron)),
  part(arc(linkRadius, linkThickness, Math.PI, 4), glowingEnd, { at: [0, -linkSpacing * (links + 0.4), 0], turn: [0, 0.4, 0], glow: 1.3 }),
]
