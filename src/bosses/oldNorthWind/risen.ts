import type { Creature } from '../../scene/creatures/creature'
import { bothSides } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { risenRig } from './motion'
import { block, limb, mirror, orb, rock, spike } from '../../scene/creatures/shapes'
import { beard, blue, cloud, cloudDark, cloudDeep, cloudLit, headParts, icicle, icicleLit, pale, size, skin, storm } from './shared'

const risenWind = () => [
  ...joint('storm', storm()),
  rock(1.4, cloudDark, [0, 4.2, -0.2], [1.1, 1, 0.95]),
  rock(1.9, cloud, [0, 5.9, -0.25], [1.15, 1.05, 0.9]),
  rock(0.9, cloudLit, [0, 6, 1.1], [1.3, 1, 0.55]),
  ...joint('head', headParts(8.75, 0.25, 4)),
  ...joint('beard', beard(8, 1.25, 2.6)),
  ...bothSides((side) => [
    rock(1.15, cloud, mirror(side, [2.15, 6.8, -0.3])),
    ...joint(sided('arm', side), [
      limb(mirror(side, [2.3, 6.7, -0.3]), mirror(side, [3.8, 7.1, 0.2]), 0.75, 0.55, cloudDark, 1, 6),
      limb(mirror(side, [3.8, 7.1, 0.2]), mirror(side, [4.5, 9, 1]), 0.55, 0.4, cloud, 1, 6),
      ...[0, 1, 2].map((index) => spike(mirror(side, [2.2 + index * 0.7, 7.5 + index * 0.1, -0.5]), mirror(side, [2.6 + index * 0.85, 9 - index * 0.2, -1]), 0.3, index % 2 ? icicleLit : icicle)),
      ...[0, 1].map((index) => spike(mirror(side, [2.6 + index * 0.9, 6.5 + index * 0.4, 0]), mirror(side, [2.8 + index * 1, 4.9 + index * 0.6, 0.1]), 0.24, icicleLit)),
    ]),
    ...joint(sided('hand', side), [
      rock(0.6, skin, mirror(side, [4.55, 9.2, 1.05])),
      ...[-0.6, 0, 0.6].map((spread) => spike(mirror(side, [4.55, 9.3, 1.1]), mirror(side, [4.55 + spread, 10.7 - Math.abs(spread) * 0.5, 1.6]), 0.17, icicle, 1.4)),
      orb(0.45, blue, mirror(side, [4.5, 10, 2]), [1, 1, 1], 2.4),
    ]),
    spike(mirror(side, [1.2, 6.2, -1.1]), mirror(side, [3.6, 4.8, -3.3]), 0.85, cloudDeep),
  ]),
  spike([0, 6.6, -1.3], [0, 6, -4.4], 1.15, cloudDark),
  block([0.5, 0.5, 0.2], pale, [0, 5.3, 1.75], [0, 0, Math.PI / 4], 2),
]

export const risen: Creature = { build: risenWind, gait: { style: 'hover', height: 0.4 }, scale: size, burst: { colour: pale, glow: 2 }, rig: risenRig }
