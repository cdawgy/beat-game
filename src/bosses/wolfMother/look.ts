import type { Creature } from '../../scene/creatures/creature'
import { bothSides } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, rock, spike } from '../../scene/creatures/shapes'

const white = '#9ca4bc'
const shade = '#6c7496'
const pale = '#acb4c8'
const scar = '#8a5c70'
const dark = '#262a44'
const frost = '#a8c8ff'
const amber = '#ffcf80'

const head = () => [
  ...joint('neck', [limb([0, 5.1, 1.5], [0, 7.2, 2.3], 1.15, 0.75, white, 1, 7)]),
  ...joint('head', [
    rock(1.05, white, [0, 7.6, 2.45], [1, 0.95, 1.05]),
    block([0.85, 0.55, 1.6], pale, [0, 7.55, 3.75], [0.05, 0, 0]),
  ]),
  ...joint('jaw', [block([0.7, 0.28, 1.35], shade, [0, 6.85, 3.55], [0.3, 0, 0])]),
  ...joint('head', [block([0.42, 0.32, 0.28], dark, [0, 7.76, 4.52])]),
  ...[-0.28, 0.28].flatMap((x) => [...joint('head', [spike([x, 7.3, 4.3], [x, 6.85, 4.35], 0.12, pale, 1.4)]), ...joint('jaw', [spike([x, 7.05, 4], [x, 7.4, 4.05], 0.1, pale, 1.4)])]),
  ...joint('head', [
    ...bothSides((side) => [
      block([0.34, 0.2, 0.14], amber, mirror(side, [0.45, 7.95, 3.25]), [0, side * 0.35, side * 0.4], 3),
      spike(mirror(side, [0.55, 8.2, 2.2]), mirror(side, [1.05, 9.55, 1.9]), 0.42, white),
      spike(mirror(side, [0.6, 8.35, 2.35]), mirror(side, [0.95, 9.15, 2.15]), 0.22, dark),
      spike(mirror(side, [0.75, 7.6, 2.4]), mirror(side, [1.75, 6.9, 1.8]), 0.45, pale),
      spike(mirror(side, [0.7, 7, 2.2]), mirror(side, [1.55, 6.1, 1.7]), 0.4, shade),
    ]),
    ...[[0, 7, 4.9, 0.2], [0.35, 6.6, 5.2, 0.15], [-0.3, 6.35, 5, 0.12]].map(([x, y, z, size]) => orb(size, frost, [x, y, z], [1, 1, 1.4], 1.8)),
    block([0.13, 1.1, 0.14], scar, [0.3, 8, 3.2], [0.8, 0, 0.3]),
  ]),
]

const wolfMother = () => [
  rock(1.85, white, [0, 4.55, 0.75], [1, 1.1, 1.05]),
  rock(1.35, shade, [0, 4.3, -1.15], [0.95, 0.95, 1.35]),
  rock(1.5, white, [0, 4.3, -2.7], [1.05, 1, 1]),
  ...joint('hackles', [0, 1, 2, 3].map((index) => spike([0, 6.2 - index * 0.3, 1.2 - index * 0.85], [0, 7.5 - index * 0.55, 0.3 - index * 0.95], 0.55, index % 2 ? shade : pale))),
  spike([0, 4.2, 2.3], [0, 2.6, 2.6], 0.95, pale),
  ...bothSides((side) => [
    ...[-0.55, 0.45].map((z) => spike(mirror(side, [1.45, 5, 0.9 + z]), mirror(side, [2.45, 3.9, 0.5 + z]), 0.55, pale)),
    ...joint(sided('legFront', side), [
      limb(mirror(side, [1.15, 4.1, 1.35]), mirror(side, [1.45, 2.1, 1.7]), 0.65, 0.42, white, 1, 7),
      limb(mirror(side, [1.45, 2.1, 1.7]), mirror(side, [1.45, 0.45, 2.15]), 0.42, 0.34, shade, 1, 7),
      block([0.85, 0.5, 1.25], white, mirror(side, [1.45, 0.26, 2.35])),
      ...[-0.25, 0.05, 0.35].map((x) => spike(mirror(side, [1.45 + x, 0.25, 2.9]), mirror(side, [1.45 + x, 0.04, 3.35]), 0.11, dark)),
    ]),
    ...joint(sided('legBack', side), [
      rock(0.95, shade, mirror(side, [1.15, 3.85, -2.75]), [0.75, 1.15, 1]),
      limb(mirror(side, [1.3, 3.4, -2.7]), mirror(side, [1.55, 1.6, -3.6]), 0.55, 0.32, shade, 1, 7),
      limb(mirror(side, [1.55, 1.6, -3.6]), mirror(side, [1.45, 0.4, -3.1]), 0.32, 0.28, white, 1, 7),
      block([0.75, 0.45, 1.1], white, mirror(side, [1.45, 0.23, -2.85])),
    ]),
    ...[0, 1].map((index) => block([0.12, 1.25, 0.16], scar, mirror(side, [1.86 - index * 0.04, 4.6, 0.55 - index * 0.55]), [0.55, 0, side * 0.1])),
  ]),
  ...head(),
  ...joint('tail', [
    limb([0, 4.7, -3.8], [0, 6.1, -4.9], 0.6, 0.85, white, 1, 7),
    limb([0, 6.1, -4.9], [0, 8, -4.7], 0.85, 0.45, shade, 1, 7),
    spike([0, 7.9, -4.72], [0, 9, -4.1], 0.48, pale),
  ]),
]

export const look: Creature = { build: wolfMother, gait: { style: 'gallop', height: 0.45 }, burst: { colour: frost, glow: 1.8 }, rig }
