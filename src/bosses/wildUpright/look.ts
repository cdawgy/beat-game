import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'
import { rig } from './motion'

const walnut = '#8a5a34'
const dark = '#4a3224'
const brass = '#e8b048'
const ivory = '#e8e0cc'
const ebony = '#1a1420'
const orange = '#ff9a4a'

const leg = (side: number, z: number) => [
  limb(mirror(side, [2, 2, z]), mirror(side, [2.7, 1.2, z * 1.4]), 0.42, 0.34, walnut),
  limb(mirror(side, [2.7, 1.2, z * 1.4]), mirror(side, [2.45, 0.3, z * 1.6]), 0.26, 0.2, walnut),
  orb(0.34, brass, mirror(side, [2.7, 1.2, z * 1.4]), [1, 1, 1], 1.3),
  rock(0.34, brass, mirror(side, [2.45, 0.3, z * 1.6]), [1.1, 0.8, 1.3], 1.2),
]

const keys = (y: number, z: number, tilt: number) => Array.from({ length: 12 }, (_, index) => {
  const x = (index - 5.5) * 0.37
  return block([0.31, 0.16, 0.85], ivory, [x, y, z], [tilt, 0, 0], 1.15)
})

const wildUpright = () => [
  ...bothSides((side) => [
    ...joint(sided('legFront', side), leg(side, 0.65)),
    ...joint(sided('legBack', side), leg(side, -0.65)),
    block([0.42, 4.6, 1.7], dark, mirror(side, [2.45, 4.1, -0.15])),
    orb(0.3, brass, mirror(side, [2.45, 6.55, 0.55]), [1, 1, 1], 1.5),
    ...joint(sided('candle', side), [
      limb(mirror(side, [2.6, 4.3, 0.7]), mirror(side, [3.5, 4.7, 1.1]), 0.09, 0.09, brass),
      limb(mirror(side, [3.5, 4.7, 1.1]), mirror(side, [3.55, 5.5, 1.1]), 0.09, 0.09, brass),
      orb(0.22, '#ffe0a0', mirror(side, [3.55, 5.85, 1.1]), [0.8, 1.5, 0.8], 3),
    ]),
    block([0.95, 0.34, 0.2], dark, mirror(side, [0.85, 5.85, 0.85]), [0, 0, side * 0.32]),
    block([0.62, 0.3, 0.18], '#fff0c0', mirror(side, [0.8, 5.45, 0.86]), [0, 0, side * 0.32], 3.4),
    block([0.2, 0.22, 0.2], ebony, mirror(side, [0.72, 5.43, 0.95])),
  ]),
  block([4.6, 4.3, 1.4], walnut, [0, 4.15, -0.2]),
  ...joint('lid', [
    block([5.4, 0.36, 2], dark, [0, 6.5, -0.15]),
    block([5.2, 0.2, 1.7], walnut, [0, 7, -0.55], [-0.45, 0, 0]),
  ]),
  block([3.4, 1.2, 0.1], brass, [0, 4.7, 0.55], [0, 0, 0], 1.1),
  ...[-1.2, -0.6, 0, 0.6, 1.2].map((x) => block([0.16, 0.95, 0.06], dark, [x, 4.7, 0.62])),
  ...joint('keysUpper', [
    block([4.5, 0.4, 0.95], dark, [0, 3.55, 0.85]),
    ...keys(3.82, 1.05, 0),
    ...[-1.85, -1.48, -0.74, -0.37, 0, 0.74, 1.11, 1.85].map((x) => block([0.19, 0.16, 0.5], ebony, [x, 3.93, 0.82])),
    ...[-1.85, -1.3, -0.75, -0.2, 0.35, 0.9, 1.45, 2].map((x, index) => spike([x - 0.07, 3.75, 1.42], [x - 0.07, index % 2 ? 3.15 : 2.95, 1.5], 0.17, ivory, 1.3)),
  ]),
  block([4.3, 1.1, 0.5], '#1e1424', [0, 2.75, 0.45]),
  ...joint('keysLower', [
    ...[-1.6, -0.95, -0.3, 0.35, 1, 1.65].map((x, index) => spike([x, 2.1, 1.35], [x, index % 2 ? 2.7 : 2.9, 1.4], 0.17, ivory, 1.3)),
    block([4.4, 0.35, 1.3], walnut, [0, 2.05, 0.8]),
    ...keys(2.24, 1.15, 0.05),
  ]),
  sheet([[-0.4, 2.3, 1], [0.4, 2.3, 1], [0.6, 1.5, 2.1], [0, 0.9, 2.3], [-0.6, 1.5, 2.1]], orange, 1.3),
  ...[-0.5, 0, 0.5].map((x) => part(tube(0.1, 0.1, 0.3, 6), brass, { at: [x, 1.85, 0.7], glow: 1.4 })),
  part(arc(0.6, 0.12, Math.PI * 2, 10), brass, { at: [0, 6.05, 0.58], glow: 1.3 }),
  orb(0.3, orange, [0, 6.05, 0.6], [1, 1, 0.5], 2.6),
  ...ringOf(6, (angle, index) => orb(0.16, index % 2 ? orange : '#8fd0ff', [Math.sin(angle) * 1.5, 7.6 + Math.cos(angle) * 0.5, -0.9], [1, 1.3, 1], 2.2)),
]

export const look: Creature = { build: wildUpright, gait: { style: 'gallop', height: 0.35 }, scale: 1.05, burst: { colour: ivory, glow: 1.5 }, rig }
