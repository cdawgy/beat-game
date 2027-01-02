import type { Creature } from '../../scene/creatures/creature'
import { bothSides } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { bentRig } from './motion'
import { limb, mirror, rock, spike } from '../../scene/creatures/shapes'
import { risen } from './risen'
import { beard, cloud, cloudDark, cloudDeep, cloudLit, headParts, icicle, icicleLit, size, skin, storm } from './shared'
import { shed } from './shed'

const bentWind = () => [
  ...joint('storm', storm()),
  rock(1.4, cloudDark, [0, 4.1, -0.5], [1.1, 0.95, 1]),
  rock(1.9, cloud, [0, 5.6, -0.9], [1.15, 1, 1.1]),
  ...joint('back', [rock(1.6, cloudDark, [0, 6.9, -1.35], [1.2, 0.9, 1])]),
  limb([0, 6.6, -0.1], [0, 6.35, 1.6], 0.75, 0.55, cloudDeep, 1, 7),
  ...joint('head', headParts(6.05, 2.25, 1.8)),
  ...joint('beard', beard(5.3, 3.05, 3.9)),
  ...bothSides((side) => [
    rock(1.05, cloud, mirror(side, [2.05, 5.9, -0.7])),
    ...joint(sided('arm', side), [
      limb(mirror(side, [2.2, 5.7, -0.6]), mirror(side, [3, 3.9, 0.3]), 0.7, 0.5, cloudDark, 1, 6),
      limb(mirror(side, [3, 3.9, 0.3]), mirror(side, [2.45, 2.9, 2]), 0.5, 0.32, cloud, 1, 6),
      ...[0, 1].map((index) => spike(mirror(side, [2.5 + index * 0.4, 4.9 - index * 0.7, -0.2 + index * 0.3]), mirror(side, [2.7 + index * 0.5, 3.6 - index * 0.8, -0.3 + index * 0.3]), 0.22, icicleLit)),
    ]),
    ...joint(sided('hand', side), [
      rock(0.5, skin, mirror(side, [2.4, 2.8, 2.2])),
      ...[-0.35, 0, 0.35].map((x) => spike(mirror(side, [2.4 + x * 0.6, 2.7, 2.35]), mirror(side, [2.3 + x, 1.5, 2.9]), 0.15, icicle)),
    ]),
    ...joint('back', [
      ...[0, 1, 2].map((index) => spike(mirror(side, [0.9 + index * 0.55, 7.7 - index * 0.35, -1.5]), mirror(side, [1.3 + index * 0.75, 9 - index * 0.55, -2.3]), 0.36, index % 2 ? icicle : icicleLit)),
      spike(mirror(side, [1.2, 5, -1.5]), mirror(side, [2.3, 3.6, -3.5]), 0.8, cloudDeep),
    ]),
  ]),
  ...joint('back', [
    spike([0, 6.2, -2], [0, 4.6, -4.2], 1, cloudDark),
    spike([0, 7.5, -1.4], [0, 9.2, -2.2], 0.55, cloudLit),
  ]),
]

export const look: Creature = { build: bentWind, gait: { style: 'hover', height: 0.25 }, scale: size, burst: { colour: '#e8f4ff', glow: 2 }, risen: { look: risen, leftBehind: shed }, rig: bentRig }
