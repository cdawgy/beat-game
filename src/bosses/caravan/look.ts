import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, sheet, spike } from '../../scene/creatures/shapes'

const hide = '#8a4e1e'
const dark = '#4a2810'
const turquoise = '#16c0b4'
const saffron = '#ffb21e'
const cream = '#fff2d0'

const legs = (side: number, z: number) => [
  limb(mirror(side, [1.3, 2.5, z]), mirror(side, [2.3, 1.5, z * 1.25]), 0.3, 0.2, hide),
  limb(mirror(side, [2.3, 1.5, z * 1.25]), mirror(side, [2.45, 0.15, z * 1.35]), 0.19, 0.26, dark),
]

const caravanBeast = () => [
  block([3, 0.45, 3.6], dark, [0, 2.6, 0]),
  ...joint('tower', [
    block([2.6, 1.5, 3], turquoise, [0, 3.55, 0]),
    block([2.9, 0.25, 3.3], saffron, [0, 4.4, 0], [0, 0, 0], 1.2),
  ]),
  ...joint('towerTop', [
    block([1.8, 1.2, 2], cream, [0, 5.1, -0.2]),
    part(cone(1.75, 1.5, 6), saffron, { at: [0, 6.45, -0.2] }),
    limb([0, 7, -0.2], [0, 8.4, -0.2], 0.08, 0.08, dark),
    sheet([[0, 8.4, -0.2], [0, 7.7, -0.2], [-1.6, 7.9, -1]], turquoise, 1.4),
    band(1.15, 0.14, turquoise, [0, 5.75, -0.2], 1.3),
  ]),
  ...joint('neck', [limb([0, 2.7, 1.7], [0, 3.7, 2.7], 0.45, 0.32, hide)]),
  ...joint('head', [
    orb(0.55, hide, [0, 3.95, 3], [0.9, 0.85, 1.35]),
    block([0.6, 0.3, 0.5], cream, [0, 3.75, 3.65]),
    ...bothSides((side) => [
      block([0.2, 0.16, 0.1], '#7ffff0', mirror(side, [0.3, 4.15, 3.6]), [0, 0, 0], 3.2),
      spike(mirror(side, [0.3, 4.3, 2.8]), mirror(side, [0.75, 5, 2.5]), 0.16, dark),
    ]),
  ]),
  ...bothSides((side) => [
    ...joint(sided('legs', side), [1.4, 0, -1.4].flatMap((z) => legs(side, z))),
    ...joint('tower', [
      block([0.2, 0.7, 0.55], dark, mirror(side, [1.34, 3.6, 0.6])),
      block([0.2, 0.7, 0.55], dark, mirror(side, [1.34, 3.6, -0.6])),
      orb(0.28, '#ffd860', mirror(side, [1.75, 4.1, 1.7]), [1, 1.3, 1], 2.8),
    ]),
    ...joint('bales', [part(tube(0.45, 0.35, 1.1, 7), saffron, { at: mirror(side, [1.7, 3.1, -1.4]) })]),
  ]),
]

export const look: Creature = { build: caravanBeast, gait: { style: 'lumber', height: 0.3 }, scale: 1.05, burst: { colour: '#ffd870', glow: 1.7 }, rig }
