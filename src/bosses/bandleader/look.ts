import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { block, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'
import { rig } from './motion'

const black = '#5c4a8c'
const satin = '#9280c4'
const white = '#e8e4f0'
const face = '#c8c0d8'
const gold = '#ffd880'
const shadow = '#1a2450'

const arm = (side: number, shoulder: Triple, elbow: Triple, hand: Triple, tip: Triple) => [
  limb(mirror(side, shoulder), mirror(side, elbow), 0.4, 0.3, black),
  limb(mirror(side, elbow), mirror(side, hand), 0.3, 0.24, satin),
  orb(0.34, white, mirror(side, hand), [1, 1, 1], 1.3),
  limb(mirror(side, hand), mirror(side, tip), 0.11, 0.06, gold, 2.4),
  orb(0.2, '#fff6d0', mirror(side, tip), [1, 1, 1], 3.2),
]

const player = (side: number, x: number, y: number, z: number) => [
  part(cone(0.8, y, 6), shadow, { at: mirror(side, [x, y / 2, z]) }),
  orb(0.46, shadow, mirror(side, [x, y + 0.15, z])),
  part(arc(0.5, 0.06, Math.PI * 2, 10), '#6a84d0', { at: mirror(side, [x, y - 0.28, z]), turn: [Math.PI / 2, 0, 0], glow: 1.5 }),
  part(arc(0.78, 0.05, Math.PI * 2, 10), '#6a84d0', { at: mirror(side, [x, 0.1, z]), turn: [Math.PI / 2, 0, 0], glow: 1.3 }),
  ...[-0.17, 0.17].map((offset) => block([0.16, 0.1, 0.06], '#7ab0ff', mirror(side, [x + offset, y + 0.2, z + 0.45]), [0, 0, 0], 3)),
  limb(mirror(side, [x, y - 0.5, z + 0.35]), mirror(side, [x + 0.7, y - 0.15, z + 0.8]), 0.08, 0.08, '#5a80d0', 1.6),
  part(cone(0.3, 0.45, 7), '#5a80d0', { at: mirror(side, [x + 0.82, y - 0.08, z + 0.88]), turn: [-1.2, side * 0.7, 0], glow: 1.6 }),
]

const bandleader = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.45, 2.6, 0]), mirror(side, [0.65, 0.35, 0.1]), 0.38, 0.28, black),
    block([0.6, 0.35, 1.1], satin, mirror(side, [0.68, 0.18, 0.35])),
    block([0.45, 0.14, 0.5], white, mirror(side, [0.68, 0.38, 0.6]), [0, 0, 0], 1.2),
    sheet([mirror(side, [0.15, 3, -0.45]), mirror(side, [1, 2.9, -0.4]), mirror(side, [1.4, 0.6, -0.8]), mirror(side, [0.8, 1, -0.9]), mirror(side, [0.25, 0.4, -0.85])], satin),
    sheet([mirror(side, [0.35, 5, 0.7]), mirror(side, [1.05, 4.9, 0.55]), mirror(side, [0.3, 3.2, 0.82])], satin, 1.2),
    rock(0.55, black, mirror(side, [1.25, 4.9, 0]), [1.2, 0.75, 1]),
    ...joint(sided('armUpper', side), arm(side, [1.35, 4.95, 0.1], [2.6, 5.4, 0.5], [3.1, 6.6, 1], [3.7, 8.2, 1.3])),
    ...joint(sided('armLower', side), arm(side, [1.15, 4.2, 0.2], [2.5, 3.2, 0.6], [3.35, 3.5, 1.4], [4.9, 3.9, 2.1])),
    ...joint(sided('band', side), [...player(side, 2.5, 2.9, -2.1), ...player(side, 4, 1.9, -1.4)]),
  ]),
  part(tube(1.35, 0.85, 2.4, 8), black, { at: [0, 4, 0], stretch: [1, 1, 0.68] }),
  part(tube(0.85, 0.95, 0.5, 8), satin, { at: [0, 2.7, 0], stretch: [1, 1, 0.75] }),
  block([0.75, 1.9, 0.14], white, [0, 4, 0.88], [-0.1, 0, 0], 1.3),
  ...[3.5, 3.9, 4.3].map((y) => orb(0.09, gold, [0, y, 1.02], [1, 1, 1], 2)),
  ...bothSides((side) => [spike([0, 5.1, 0.98], mirror(side, [0.55, 5.28, 0.95]), 0.24, white, 1.5)]),
  orb(0.16, gold, [0, 5.1, 1.08], [1, 1, 1], 2.4),
  part(tube(0.36, 0.42, 0.45, 8), face, { at: [0, 5.45, 0.05] }),
  ...joint('head', [
    orb(0.95, face, [0, 6.35, 0.1], [0.88, 1.1, 0.9], 1.15),
    orb(0.98, '#3a3060', [0, 6.75, -0.2], [0.95, 0.8, 0.95]),
    spike([0, 7.1, 0.5], [0.9, 7.45, 0.65], 0.34, '#3a3060'),
    part(arc(1.5, 0.09, Math.PI * 2, 14), gold, { at: [0, 6.5, -0.7], glow: 2 }),
    ...[-2, -1, 0, 1, 2].map((step) => spike([step * 0.6, 6.9, -0.75], [step * 1.15, 8.6 - Math.abs(step) * 0.4, -0.9], 0.16, gold, 1.8)),
  ]),
]

export const look: Creature = { build: bandleader, gait: { style: 'hover', height: 0.35, elevation: 0.4 }, scale: 1.05, burst: { colour: gold, glow: 2 }, rig }
