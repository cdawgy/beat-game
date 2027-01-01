import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'

const fur = '#f59a38'
const cream = '#fff0d0'
const coat = '#7a52b8'
const lining = '#5fe0b0'
const wood = '#e0b878'
const dark = '#2a2038'
const gold = '#ffd060'

const stiltFox = () => [
  ...bothSides((side) => [
    ...joint(sided('stilt', side), [limb(mirror(side, [1.65, 0, side * 0.7]), mirror(side, [0.65, 7.2, 0]), 0.22, 0.27, wood, 1.1, 6)]),
    ...joint(sided('stilt', side), [block([0.65, 0.3, 0.9], dark, mirror(side, [1.65, 0.15, side * 0.7 + 0.05]))]),
    ...joint(sided('stilt', side), [block([0.75, 0.18, 0.6], wood, mirror(side, [0.68, 7.25, 0.05]), [0, 0, 0], 1.1)]),
    limb(mirror(side, [0.6, 7.4, 0.05]), mirror(side, [0.45, 8.15, 0]), 0.28, 0.36, dark),
    sheet([mirror(side, [0.25, 8.2, -0.45]), mirror(side, [0.85, 8.1, -0.4]), mirror(side, [1.3, 6.6, -0.9]), mirror(side, [0.65, 7.0, -0.85]), mirror(side, [0.1, 6.5, -1.0]), mirror(side, [0.05, 8.0, -0.6])], coat, 1.15),
    rock(0.42, coat, mirror(side, [0.88, 9.05, 0]), [1.1, 0.9, 1]),
    ...joint('head', [spike(mirror(side, [0.45, 10.3, 0.3]), mirror(side, [1.2, 11.35, 0.1]), 0.36, fur)]),
    ...joint('head', [spike(mirror(side, [0.52, 10.4, 0.42]), mirror(side, [1.05, 11.05, 0.28]), 0.19, dark)]),
    ...joint('head', [spike(mirror(side, [0.45, 9.85, 0.65]), mirror(side, [1.35, 9.6, 0.4]), 0.24, cream)]),
    orb(0.13, gold, mirror(side, [0.26, 8.55, 0.65]), [1, 1, 1], 2),
  ]),
  part(tube(0.78, 0.55, 1.2, 8), coat, { at: [0, 8.65, 0], stretch: [1, 1, 0.75] }),
  block([0.5, 1.05, 0.12], cream, [0, 8.7, 0.55], [0.05, 0, 0]),
  part(cone(0.25, 0.45, 4), gold, { at: [0, 9.1, 0.66], turn: [Math.PI, 0, 0], glow: 1.5 }),
  part(tube(0.6, 0.6, 0.22, 8), gold, { at: [0, 8.05, 0], stretch: [1, 1, 0.78] }),
  ...joint('head', [rock(0.72, fur, [0, 9.95, 0.25], [1.05, 0.9, 0.95])]),
  ...joint('head', [rock(0.4, cream, [0, 9.65, 0.75], [1.2, 0.8, 1])]),
  ...joint('head', [spike([0, 9.85, 0.7], [0, 9.65, 1.85], 0.35, fur)]),
  ...joint('head', [orb(0.16, dark, [0, 9.68, 1.8])]),
  ...joint('head', eyes(gold, 0.31, 10.1, 0.92, 0.22, 3)),
  ...joint('hat', [part(tube(0.5, 0.5, 0.08, 10), dark, { at: [0.3, 10.6, -0.3], turn: [-0.35, 0, -0.3] })]),
  ...joint('hat', [part(tube(0.3, 0.28, 0.65, 10), dark, { at: [0.4, 10.92, -0.42], turn: [-0.35, 0, -0.3] })]),
  ...joint('hat', [part(tube(0.33, 0.33, 0.18, 10), lining, { at: [0.33, 10.71, -0.34], turn: [-0.35, 0, -0.3], glow: 2 })]),
  ...joint('tail', [limb([0.2, 8.1, -0.5], [1.2, 7.9, -0.9], 0.22, 0.45, fur, 1, 7)]),
  ...joint('tail', [limb([1.2, 7.9, -0.9], [2.0, 8.5, -0.8], 0.45, 0.45, fur, 1.1, 7)]),
  ...joint('tail', [spike([2.0, 8.5, -0.8], [2.5, 9.5, -0.8], 0.45, cream, 1.2, 6)]),
  ...joint('armRight', [limb([0.95, 9.05, 0], [2.1, 8.45, 0.5], 0.24, 0.18, coat)]),
  ...joint('armLeft', [limb([-0.95, 9.05, 0], [-2.1, 9.5, 0.6], 0.24, 0.18, coat)]),
  ...joint('armRight', [orb(0.27, cream, [2.15, 8.45, 0.55])]),
  ...joint('armLeft', [orb(0.27, cream, [-2.15, 9.55, 0.62])]),
  ...joint('cane', [limb([1.7, 9.35, 0.3], [3.2, 6.6, 1.2], 0.1, 0.09, gold, 1.3)]),
  ...joint('cane', [orb(0.36, lining, [1.65, 9.45, 0.28], [1, 1, 1], 2.4)]),
  ...joint('armLeft', [spike([-2.15, 9.6, 0.65], [-2.8, 11.0, 0.9], 0.09, wood)]),
  ...joint('armLeft', [orb(0.3, gold, [-2.85, 11.15, 0.9], [1, 1.2, 1], 2.4)]),
]

export const look: Creature = { build: stiltFox, gait: { style: 'stomp', height: 0.45 }, scale: 1.15, burst: { colour: '#ffb347', glow: 1.8 }, rig }
