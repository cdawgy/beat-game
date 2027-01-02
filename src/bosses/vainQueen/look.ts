import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { mirrorTurns, rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const chrome = '#d8e2f4'
const chromeDark = '#8a96b4'
const glass = '#b0f6ff'
const pink = '#ff3fb0'
const wine = '#7a1848'
const porcelain = '#ffeae2'
const black = '#241a34'

const vainQueen = () => [
  ...joint('skirt', [
    part(cone(1.9, 3.6, 8), black, { at: [0, 1.8, 0] }),
    ...ringOf(8, (angle) => block([0.55, 1.9, 0.08], glass, [Math.sin(angle) * 1.33, 1.3, Math.cos(angle) * 1.33], [-0.42, angle, 0], 1.3)),
    band(1.82, 0.12, pink, [0, 0.25, 0], 1.7),
  ]),
  part(tube(0.34, 0.7, 1.0, 8), wine, { at: [0, 3.9, 0], glow: 1.2 }),
  band(0.66, 0.1, chrome, [0, 3.45, 0], 1.4),
  part(tube(0.62, 0.36, 0.7, 8), chrome, { at: [0, 4.65, 0] }),
  ...joint('head', [
    orb(0.52, porcelain, [0, 5.55, 0.05], [0.95, 1.15, 0.95], 1.1),
    orb(0.6, black, [0, 5.75, -0.2], [1.1, 1.05, 1]),
    block([0.28, 0.1, 0.08], pink, [0, 5.3, 0.53], [0, 0, 0], 3.2),
    ...bothSides((side) => [block([0.2, 0.09, 0.08], '#7affff', mirror(side, [0.19, 5.66, 0.52]), [0, 0, side * 0.35], 3.4)]),
    band(0.45, 0.09, chrome, [0, 6.25, -0.1], 1.5),
    ...ringOf(5, (angle, index) => spike([Math.sin(angle) * 0.45, 6.25, Math.cos(angle) * 0.45 - 0.1], [Math.sin(angle) * 0.75, 7.0 + (index === 0 ? 0.5 : 0), Math.cos(angle) * 0.75 - 0.1], 0.13, chrome, 1.6)),
    orb(0.15, pink, [0, 6.55, 0.4], [1, 1, 1], 3),
  ]),
  ...bothSides((side) => joint(side > 0 ? 'mirrorArm' : 'freeArm', [
    limb(mirror(side, [0.6, 4.85, 0]), mirror(side, [1.55, 4.2, 0.35]), 0.16, 0.12, porcelain),
    limb(mirror(side, [1.55, 4.2, 0.35]), mirror(side, [1.9, 4.9, 1.0]), 0.12, 0.09, porcelain),
    orb(0.3, chrome, mirror(side, [0.68, 4.95, 0]), [1.2, 0.9, 1], 1.2),
  ])),
  ...joint('handMirror', [
    part(tube(0.55, 0.55, 0.1, 10), glass, { at: [1.95, 5.35, 1.05], turn: [Math.PI / 2, 0, 0], glow: 1.6 }),
    part(arc(0.6, 0.1, Math.PI * 2, 10), pink, { at: [1.95, 5.35, 1.08], glow: 1.6 }),
  ]),
  ...mirrorTurns.flatMap((turn, index) => {
    const x = Math.sin(turn) * 2.9
    const y = 4.6 + Math.cos(turn) * 1.9
    return joint(`mirror${index}`, [
      block([0.55, 1.5, 0.08], glass, [x, y, -1.1], [0, 0, -turn * 0.8], 1.25),
      spike([x * 1.12, y + Math.cos(turn) * 0.6, -1.1], [x * 1.4, y + Math.cos(turn) * 1.45, -1.1], 0.2, chromeDark, 1.3),
    ])
  }),
  ...joint('train', [sheet([[0, 4.9, -0.6], [-1.9, 4.6, -0.9], [-2.4, 0.3, -1.7], [0, 0.6, -2.0], [2.4, 0.3, -1.7], [1.9, 4.6, -0.9]], wine, 1.15)]),
]

export const look: Creature = { build: vainQueen, gait: { style: 'hover', height: 0.2, elevation: 0.15 }, burst: { colour: '#ff8ad0', glow: 2 }, rig }
