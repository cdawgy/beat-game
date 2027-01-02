import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const lime = '#b4f02c'
const leaf = '#5c9c1c'
const magenta = '#f02cac'
const pink = '#ff80d0'
const violet = '#7a30b0'

const scythe = (side: number) => [
  limb(mirror(side, [0.45, 3.5, 0.45]), mirror(side, [1.9, 3, 0.9]), 0.26, 0.22, leaf),
  limb(mirror(side, [1.9, 3, 0.9]), mirror(side, [2.3, 4.7, 1.5]), 0.22, 0.2, leaf),
  spike(mirror(side, [2.3, 4.75, 1.5]), mirror(side, [1.7, 1.5, 3.4]), 0.32, lime, 1.7),
  ...[0.3, 0.55, 0.8].map((share) => spike(mirror(side, [2.3 - share * 0.6, 4.75 - share * 3.25, 1.5 + share * 1.9]), mirror(side, [2 - share * 0.6, 4.6 - share * 3.25, 1.9 + share * 1.9]), 0.1, magenta, 1.4)),
]

const petals = (side: number) => [
  sheet([mirror(side, [0.3, 3.2, -0.3]), mirror(side, [2.2, 5.9, -1]), mirror(side, [3.9, 5, -1.3]), mirror(side, [3.3, 3.6, -1.2])], magenta, 1.15),
  sheet([mirror(side, [0.3, 3, -0.45]), mirror(side, [3.6, 3.4, -1.6]), mirror(side, [3.8, 1.9, -1.9]), mirror(side, [2.1, 1.5, -1.6])], pink),
  sheet([mirror(side, [0.3, 2.8, -0.6]), mirror(side, [2, 1.9, -2.4]), mirror(side, [1.4, 0.8, -2.8]), mirror(side, [0.5, 1.2, -2])], '#c01c88'),
]

const mantis = () => [
  ...joint('abdomen', [
    orb(1, violet, [0, 2.1, -1.5], [0.9, 0.85, 1.7]),
    ...[-2.4, -1.8, -1.1].map((z) => band(0.8, 0.1, magenta, [0, 2.1, z], 1.2)),
  ]),
  limb([0, 2.3, -0.4], [0, 3.9, 0.5], 0.5, 0.38, leaf),
  ...joint('head', [
    part(cone(0.85, 1.1, 3), lime, { at: [0, 4.55, 0.8], turn: [Math.PI, 0, 0], stretch: [1.2, 1, 0.8] }),
    ...bothSides((side) => [
      orb(0.34, pink, mirror(side, [0.72, 5, 0.95]), [1, 1.2, 1], 2.2),
      limb(mirror(side, [0.3, 5, 0.9]), mirror(side, [1.3, 6.6, 0.6]), 0.07, 0.03, lime, 1.4),
    ]),
    ...ringOf(6, (angle) => spike([Math.sin(angle) * 0.35, 5.05, 0.7 + Math.cos(angle) * 0.35], [Math.sin(angle) * 1, 5.9, 0.7 + Math.cos(angle) * 1], 0.24, pink, 1.2)),
    block([0.3, 0.2, 0.3], '#20102a', [0, 4.1, 1.15]),
  ]),
  ...bothSides((side) => [
    ...joint(sided('scythe', side), scythe(side)),
    ...joint(sided('petals', side), petals(side)),
    ...joint('legs', [-0.2, -1.7].flatMap((z) => [
      limb(mirror(side, [0.55, 1.9, z]), mirror(side, [1.8, 2.3, z - 0.1]), 0.16, 0.13, leaf),
      limb(mirror(side, [1.8, 2.3, z - 0.1]), mirror(side, [2.3, 0.05, z + 0.2]), 0.13, 0.07, violet),
    ])),
  ]),
  orb(0.35, magenta, [0, 3.2, 0.62], [1, 1.2, 0.8], 2),
]

export const look: Creature = { build: mantis, gait: { style: 'hop', height: 0.5 }, scale: 1.05, burst: { colour: '#ff80d0', glow: 1.7 }, rig }
