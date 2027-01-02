import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { block, mirror, orb, ringOf } from '../../scene/creatures/shapes'
import { joint } from '../../scene/creatures/rig/rig'

export const stone = '#8c849e'
export const stoneShade = '#686078'
export const stonePale = '#a8a0b6'
export const throneDark = '#2c2438'
export const gold = '#e0b02c'
export const goldDeep = '#94681c'
export const sky = '#58e0ff'
export const cloth = '#4c3e5c'
export const size = 0.98

const calendar = () => [
  ...joint('calendar', [
    part(tube(3.3, 3.3, 0.7, 16), goldDeep, { at: [0, 7, -2.1], turn: [Math.PI / 2, 0, 0] }),
    part(tube(2.5, 2.5, 0.15, 16), cloth, { at: [0, 7, -1.7], turn: [Math.PI / 2, 0, 0] }),
    part(arc(2.85, 0.2, Math.PI * 2, 16), gold, { at: [0, 7, -1.65], glow: 1.2 }),
    part(arc(1.9, 0.13, Math.PI * 2, 14), sky, { at: [0, 7, -1.55], glow: 1.8 }),
    ...ringOf(8, (angle) => block([0.34, 0.34, 0.12], sky, [Math.sin(angle) * 2.35, 7 + Math.cos(angle) * 2.35, -1.58], [0, 0, -angle + Math.PI / 4], 2)),
  ]),
  ...joint('days', ringOf(12, (angle, index) => block([0.6, 1, 0.5], index % 2 ? goldDeep : gold, [Math.sin(angle) * 3.7, 7 + Math.cos(angle) * 3.7, -2.1], [0, 0, -angle], index % 2 ? 1 : 1.1))),
]

export const throne = () => [
  block([6.6, 0.7, 5.2], throneDark, [0, 0.35, -0.3]),
  block([4.6, 2, 3.2], cloth, [0, 1.6, -1]),
  block([4.8, 0.25, 3.4], goldDeep, [0, 2.65, -1]),
  block([4, 4.2, 0.9], throneDark, [0, 4.5, -2.6]),
  ...calendar(),
  ...bothSides((side) => [
    block([0.9, 2.6, 3.2], cloth, mirror(side, [2.85, 1.9, -0.9])),
    block([1.05, 0.3, 3.4], goldDeep, mirror(side, [2.85, 3.3, -0.9])),
    block([0.7, 0.8, 0.7], stoneShade, mirror(side, [2.85, 3.75, 0.55])),
    orb(0.3, gold, mirror(side, [2.85, 4.4, 0.55]), [1, 1.3, 1], 1.5),
  ]),
]

const pushedBack = 2.6

export const emptyThrone: Creature = { build: () => throne().map((each) => each.translate(0, 0, -pushedBack)), gait: { style: 'hover', height: 0 }, scale: size }
