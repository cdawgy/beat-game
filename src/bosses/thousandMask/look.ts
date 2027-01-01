import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const porcelain = '#f2eefa'
const gold = '#ffd070'
const violet = '#c79bff'
const mint = '#9affc8'
const rose = '#e8a8d8'
const dark = '#20182c'
const plum = '#6a3a98'

type Mood = 'laughing' | 'weeping' | 'blank'

const moods: Mood[] = ['laughing', 'weeping', 'blank']
const faces = [porcelain, gold, violet, rose, mint]

const maskOn = (angle: number, radius: number, height: number, size: number, mood: Mood, colour: string) => {
  const parts = [
    orb(size, colour, [0, 0, 0], [0.9, 1.15, 0.4], 1.05),
    ...bothSides((side) => [block([size * 0.42, size * 0.18, size * 0.12], dark, mirror(side, [size * 0.34, size * 0.22, size * 0.38]), [0, 0, side * (mood === 'weeping' ? -0.4 : 0.4)])]),
    block([size * (mood === 'blank' ? 0.2 : 0.6), size * 0.14, size * 0.12], dark, [0, -size * 0.45, size * 0.36]),
    ...(mood === 'weeping' ? bothSides((side) => [block([size * 0.1, size * 0.5, size * 0.08], '#6ad8ff', mirror(side, [size * 0.36, -size * 0.12, size * 0.4]), [0, 0, 0], 2.4)]) : []),
    ...(mood === 'laughing' ? [block([size * 0.5, size * 0.08, size * 0.1], gold, [0, -size * 0.6, size * 0.34], [0, 0, 0], 2)] : []),
  ]
  return parts.map((each) => each.translate(0, height, radius).rotateY(angle))
}

const tier = (count: number, radius: number, height: number, size: number, shift: number) =>
  ringOf(count, (angle, index) => maskOn(angle, radius, height + (index % 2) * 0.22, size, index ? moods[(index + shift) % 3] : 'blank', faces[(index * 2 + shift) % faces.length])).flat()

const thousandMask = () => [
  part(cone(1.7, 2.4, 8), plum, { at: [0, 1.8, 0], turn: [Math.PI, 0, 0] }),
  part(tube(1.1, 1.7, 5.4, 8), plum, { at: [0, 5.6, 0] }),
  ...[3.2, 5.6, 7.7].map((y, index) => part(tube(2.15 - index * 0.35, 2.15 - index * 0.35, 0.22, 10), gold, { at: [0, y, 0], glow: 1.4 })),
  ...joint('tierLow', tier(7, 2.0, 4.3, 0.95, 0)),
  ...joint('tierMid', tier(6, 1.65, 6.55, 0.82, 1)),
  ...joint('tierHigh', tier(5, 1.3, 8.6, 0.7, 2)),
  ...joint('laughingFace', maskOn(0, 1.1, 10.5, 1.45, 'laughing', porcelain)),
  ...joint('head', maskOn(Math.PI, 0.8, 10.5, 1.2, 'weeping', violet)),
  ...joint('head', ringOf(7, (angle) => spike([Math.sin(angle) * 0.9, 11.4, Math.cos(angle) * 0.9], [Math.sin(angle) * 2.3, 13.2, Math.cos(angle) * 2.3], 0.28, faces[Math.round(angle * 7 / (Math.PI * 2)) % 5], 1.5))),
  ...joint('skirt', ringOf(8, (angle, index) => sheet([[Math.sin(angle) * 1.3, 3, Math.cos(angle) * 1.3], [Math.sin(angle - 0.25) * 3, 1.4, Math.cos(angle - 0.25) * 3], [Math.sin(angle) * 3.4, 0.5, Math.cos(angle) * 3.4], [Math.sin(angle + 0.25) * 2.4, 1.5, Math.cos(angle + 0.25) * 2.4]], index % 2 ? violet : mint, 1.1))),
  ...bothSides((side) => [
    ...joint(sided('hand', side), [orb(0.45, porcelain, mirror(side, [3.7, 6.2, 0.8]), [1, 1.3, 0.6])]),
    ...joint(sided('hand', side), [-0.35, 0, 0.35].map((spread) => spike(mirror(side, [3.7 + spread, 6.6, 0.8]), mirror(side, [3.7 + spread * 2, 7.6, 1]), 0.14, porcelain))),
    ...joint(sided('hand', side), [rock(0.3, gold, mirror(side, [3.2, 5.2, 0.4]), [1, 1, 1], 1.8)]),
  ]),
  orb(0.6, mint, [0, 0.55, 0], [1, 1.3, 1], 2.2),
]

export const look: Creature = { build: thousandMask, gait: { style: 'hover', height: 0.35, elevation: 0.5 }, burst: { colour: '#c79bff', glow: 1.8 }, rig }
