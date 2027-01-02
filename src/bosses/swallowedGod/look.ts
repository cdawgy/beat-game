import type { Creature } from '../../scene/creatures/creature'
import { bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const stone = '#b4aa84'
const stoneDark = '#7c7458'
const sulphur = '#f0dc20'
const flesh = '#a83c50'
const bone = '#f4e8c4'
const gold = '#e8b430'

const idol = () => [
  ...joint('gullet', [
    part(tube(2, 2.5, 1.1, 8), flesh, { at: [0, 0.55, 0] }),
    ...ringOf(8, (angle) => spike([Math.sin(angle) * 2.1, 0.7, Math.cos(angle) * 2.1], [Math.sin(angle) * 2.9, 2.4, Math.cos(angle) * 2.9], 0.34, flesh)),
  ]),
  ...joint('chest', [
    block([2.6, 2.6, 1.8], stone, [0, 2.5, 0]),
    block([3.3, 0.7, 2.1], stoneDark, [0, 3.95, 0]),
    orb(0.6, sulphur, [0, 3, 0.95], [1, 1.2, 0.45], 2.4),
    block([0.1, 1.6, 0.08], sulphur, [-0.6, 2.3, 0.94], [0, 0, 0.35], 2),
  ]),
  ...joint('head', [
    block([1.9, 1.9, 1.7], stone, [0, 5.25, 0.1]),
    block([2.2, 0.45, 1.9], stoneDark, [0, 6.35, 0.1]),
    block([0.45, 0.9, 0.45], stoneDark, [0, 5, 1.05]),
    block([1, 0.2, 0.2], '#241418', [0, 4.45, 0.98]),
    block([0.55, 0.24, 0.12], sulphur, [-0.48, 5.55, 0.98], [0, 0, 0], 3.4),
    block([0.3, 0.12, 0.12], stoneDark, [0.48, 5.5, 0.98]),
    band(0.75, 0.14, gold, [0, 6.75, 0.1], 1.3),
    ...ringOf(7, (angle, index) => spike([Math.sin(angle) * 0.75, 6.75, Math.cos(angle) * 0.75 + 0.1], [Math.sin(angle) * 1.25, index % 3 ? 7.9 : 7.2, Math.cos(angle) * 1.25 + 0.1], 0.2, gold, 1.4)),
    ...bothSides((side) => [block([0.3, 1.2, 0.5], gold, mirror(side, [1.1, 5.1, 0.1]))]),
  ]),
  ...bothSides((side) => [
    ...joint(sided('arm', side), [
      limb(mirror(side, [1.6, 3.9, 0]), mirror(side, [2.8, 2.9, 0.7]), 0.48, 0.4, stone),
      band(0.5, 0.1, gold, mirror(side, [2.8, 2.95, 0.75]), 1.2),
    ]),
    ...joint(sided('fist', side), [block([0.9, 0.9, 1.3], stoneDark, mirror(side, [2.9, 2.6, 1.2]))]),
    limb(mirror(side, [1.3, 1.1, 0.8]), mirror(side, [1.7, 3, 1.15]), 0.24, 0.1, flesh),
    spike(mirror(side, [1.5, 4.2, -0.6]), mirror(side, [2.5, 6, -1.2]), 0.3, bone),
  ]),
  rock(1.2, flesh, [1.1, 1.9, -0.9], [1, 1.5, 1]),
  limb([1.3, 2.4, -0.6], [0.8, 4.6, 0.5], 0.3, 0.14, flesh),
]

export const look: Creature = { build: idol, gait: { style: 'stomp', height: 0.45 }, scale: 1.05, burst: { colour: '#f0dc20', glow: 1.7 }, rig }
