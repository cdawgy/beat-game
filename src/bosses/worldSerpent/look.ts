import type { Creature } from '../../scene/creatures/creature'
import { bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const jade = '#3cdc9c'
const jadeDark = '#10664c'
const gold = '#ffc830'
const paleGold = '#fff0a0'
const cream = '#e8fff4'
const night = '#101c30'

const serpent = () => [
  part(tube(2.6, 3, 0.9, 9), jadeDark, { at: [0, 0.45, 0] }),
  band(2.55, 0.22, gold, [0, 1, 0], 1.2),
  ...joint('collar', ringOf(6, (angle) => rock(0.7, jade, [Math.sin(angle) * 2.8, 0.45, Math.cos(angle) * 2.8], [1, 0.8, 1]))),
  ...joint('neck', [
    limb([0, 0.6, -0.9], [0, 2.8, -1.9], 1.35, 1.1, jade, 1, 7),
    limb([0, 2.8, -1.9], [0, 4.9, -0.9], 1.1, 0.95, jade, 1, 7),
    limb([0, 4.9, -0.9], [0, 6, 0.4], 0.95, 0.85, jade, 1, 7),
    ...[[1.5, -0.35], [3.1, -0.75], [4.6, 0.05]].map(([y, z]) => block([1.5, 0.5, 0.35], paleGold, [0, y, z], [-0.25, 0, 0])),
  ]),
  ...joint('hood', [
    sheet([[0, 5.3, -1], [-1.2, 2.9, -1.5], [-3.5, 5, -1.7], [-2.7, 7, -1.4], [0, 6.7, -1.2], [2.7, 7, -1.4], [3.5, 5, -1.7], [1.2, 2.9, -1.5]], jadeDark),
    ...bothSides((side) => [orb(0.35, gold, mirror(side, [2.5, 5.4, -1.45]), [1, 1.3, 0.4], 1.7)]),
  ]),
  ...joint('head', [
    block([2.4, 1.1, 2.3], jade, [0, 6.35, 0.9]),
    block([1.9, 0.6, 1.8], jade, [0, 6.3, 2.6], [0.1, 0, 0]),
    block([1.3, 0.2, 1.8], night, [0, 5.45, 1.7], [0.14, 0, 0]),
    orb(0.5, '#80ffd0', [0, 5.55, 1.3], [1.2, 0.6, 1], 2.6),
    orb(0.32, '#ffffff', [0, 7.15, 1.2], [1, 1.3, 1], 2.4),
    ...bothSides((side) => [
      spike(mirror(side, [0.65, 6.05, 3.2]), mirror(side, [0.6, 4.95, 3.35]), 0.17, cream, 1.3),
      block([0.55, 0.3, 0.2], paleGold, mirror(side, [0.85, 6.55, 2.1]), [0, side * 0.5, side * 0.3], 3.6),
      block([0.9, 0.28, 1], jadeDark, mirror(side, [0.85, 6.95, 1.6]), [0, 0, side * 0.3]),
      spike(mirror(side, [1.2, 5.9, 1]), mirror(side, [2.5, 5.5, 0.3]), 0.3, gold),
    ]),
  ]),
  ...joint('jaw', [
    block([1.7, 0.4, 2.5], jadeDark, [0, 4.95, 1.9], [0.28, 0, 0]),
    ...bothSides((side) => [spike(mirror(side, [0.55, 5.1, 2.9]), mirror(side, [0.5, 5.75, 3.05]), 0.11, cream, 1.2)]),
  ]),
  ...bothSides((side) => joint(sided('horn', side), [
    limb(mirror(side, [0.9, 7, 0.4]), mirror(side, [2.1, 8.4, -0.4]), 0.42, 0.26, gold, 1.15),
    spike(mirror(side, [2.1, 8.4, -0.4]), mirror(side, [1.8, 9.9, -0.1]), 0.27, gold, 1.3),
    spike(mirror(side, [1.6, 7.8, -0.1]), mirror(side, [2.9, 8.3, 0.1]), 0.19, gold, 1.3),
  ])),
  ...joint('crest', ringOf(5, (_, index) => spike([(index - 2) * 0.4, 6.9, 0.3], [(index - 2) * 0.75, 8.5 - Math.abs(index - 2) * 0.35, -0.2], 0.18, paleGold, 1.5))),
]

export const look: Creature = { build: serpent, gait: { style: 'hover', height: 0.3 }, scale: 1.05, burst: { colour: '#80ffd0', glow: 1.8 }, rig }
