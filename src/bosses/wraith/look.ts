import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const ghost = '#b9d8f5'
const ghostShade = '#7f9fd0'
const hollow = '#141a33'
const moonGlow = '#7dfcff'
const violet = '#c05af0'

const scythe = (side: number) => [
  limb(mirror(side, [2.2, 0.8, 0.6]), mirror(side, [2.45, 5.1, 0.6]), 0.11, 0.11, '#5a4a80'),
  sheet([mirror(side, [2.45, 5.1, 0.6]), mirror(side, [2.6, 5.5, 0.6]), mirror(side, [1.3, 5.6, 1.5]), mirror(side, [0.5, 4.6, 2.3]), mirror(side, [1.4, 4.9, 1.5])], moonGlow, 1.8),
  orb(0.22, violet, mirror(side, [2.45, 5.15, 0.6]), [1, 1, 1], 3),
]

const wraith = () => [
  part(cone(1.4, 3.2, 8), ghost, { at: [0, 2.4, 0] }),
  ...joint('head', [orb(1.05, ghost, [0, 3.9, 0], [1, 1, 1.05]), part(cone(0.75, 1.8, 5), violet, { at: [0, 4.65, -0.85], turn: [-0.95, 0, 0] }), orb(0.72, hollow, [0, 3.85, 0.62])]),
  orb(0.34, violet, [0, 2.7, 1], [1, 1.3, 0.6], 2.8),
  ...joint('head', ringOf(5, (angle) => spike([Math.sin(angle) * 0.6, 4.7, Math.cos(angle) * 0.5], [Math.sin(angle) * 1.4, 6, Math.cos(angle) * 1.1], 0.16, moonGlow, 2))),
  ...bothSides((side) => [
    ...joint('head', [block([0.3, 0.2, 0.12], moonGlow, mirror(side, [0.27, 4, 1.32]), [0, 0, side * 0.4], 3.8)]),
    spike(mirror(side, [0.7, 4.2, -0.2]), mirror(side, [2.3, 5.1, -1]), 0.45, ghostShade),
    ...joint(sided('arm', side), [limb(mirror(side, [0.9, 3.4, 0.2]), mirror(side, [2.2, 2.9, 0.65]), 0.36, 0.16, ghostShade), ...[-0.2, 0.15].map((spread) => spike(mirror(side, [2.2, 2.9, 0.65]), mirror(side, [2.3 + spread, 2.3, 1.45]), 0.1, ghost, 1.3))]),
    ...joint(sided('scythe', side), scythe(side)),
  ]),
  ...joint('hem', ringOf(7, (angle) => spike([Math.sin(angle) * 0.85, 1.3, Math.cos(angle) * 0.85], [Math.sin(angle) * 1.5, -0.2, Math.cos(angle) * 1.5 - 0.5], 0.36, ghostShade))),
  ...joint('lights', ringOf(6, (angle) => orb(0.14, moonGlow, [Math.sin(angle) * 2, 0.9, Math.cos(angle) * 2], [1, 1, 1], 2.8))),
]

export const look: Creature = { build: wraith, gait: { style: 'hover', height: 0.5, elevation: 0.4 }, isGhostly: true, scale: 1.2, burst: { colour: '#a98bff', glow: 1.8 }, rig }
