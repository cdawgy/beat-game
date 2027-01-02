import type { Creature } from '../../scene/creatures/creature'
import { bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const hide = '#6a5c84'
const hideDark = '#463c5e'
const tooth = '#ece4d0'
const belly = '#ffcc48'

const lampEater = () => [
  ...joint('jawUpper', [orb(1.6, hide, [0, 3.9, -0.2], [1.35, 0.8, 1])]),
  ...joint('jawLower', [orb(1.5, hideDark, [0, 2.6, -0.2], [1.3, 0.75, 1])]),
  ...joint('belly', [orb(1.05, belly, [0, 2.45, 0.75], [1.1, 0.95, 0.75], 2)]),
  block([3.2, 0.5, 0.4], '#1c1226', [0, 3.4, 1.15]),
  ...joint('jawUpper', ringOf(8, (_, index) => spike([-1.45 + index * 0.41, 3.72, 1.32], [-1.45 + index * 0.41, 3.2 - (index % 2) * 0.12, 1.45], 0.14, tooth))),
  ...joint('jawLower', ringOf(7, (_, index) => spike([-1.25 + index * 0.41, 3.05, 1.3], [-1.25 + index * 0.41, 3.45, 1.45], 0.13, tooth))),
  ...bothSides((side) => [
    ...joint('jawUpper', [orb(0.3, hideDark, mirror(side, [0.85, 4.75, 0.75])), block([0.26, 0.18, 0.12], '#ffe880', mirror(side, [0.85, 4.8, 1.05]), [0, 0, side * 0.3], 3.2)]),
    ...joint(sided('legFront', side), [limb(mirror(side, [1.2, 2.3, 0.3]), mirror(side, [2.6, 2.9, 0.8]), 0.26, 0.18, hideDark), limb(mirror(side, [2.6, 2.9, 0.8]), mirror(side, [2.5, 0.05, 1.3]), 0.18, 0.1, hide)]),
    ...joint('legs', [limb(mirror(side, [1.1, 2.2, -0.9]), mirror(side, [2.4, 2.6, -1.5]), 0.26, 0.18, hideDark), limb(mirror(side, [2.4, 2.6, -1.5]), mirror(side, [2.2, 0.05, -1.9]), 0.18, 0.1, hide)]),
    ...joint('jawUpper', [spike(mirror(side, [0.9, 4.8, -0.5]), mirror(side, [1.8, 5.9, -1]), 0.28, hideDark)]),
  ]),
  ...joint('stalk', [limb([0, 4.9, -0.3], [0, 6.1, 0.3], 0.14, 0.09, hideDark), limb([0, 6.1, 0.3], [0, 6, 1.4], 0.09, 0.06, hideDark)]),
  ...joint('lamp', [part(tube(0.34, 0.42, 0.55, 6), '#8a7458', { at: [0, 5.55, 1.45] }), orb(0.24, belly, [0, 5.55, 1.45], [1.6, 1, 1.6], 2.2)]),
  ...joint('jawUpper', ringOf(3, (_, index) => rock(0.3, hideDark, [(index - 1) * 0.8, 4.9, -1]))),
]

export const look: Creature = { build: lampEater, gait: { style: 'hop', height: 0.5 }, scale: 1.05, burst: { colour: '#ffd060', glow: 1.7 }, rig }
