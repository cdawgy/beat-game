import type { Creature } from '../../scene/creatures/creature'
import { arc, cone, part, tube } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, eyes, limb, mirror, orb, sheet, spike } from '../../scene/creatures/shapes'

const coat = '#2f9a80'
const coatDeep = '#1c6458'
const skin = '#b8ffd8'
const wood = '#e09850'
const woodDeep = '#96582c'
const gold = '#ffcc48'
const sail = '#f4e8c8'
const hat = '#2a2a48'

const armed = (side: number) => (side < 0 ? 'pistolArm' : 'swordArm')

const deadCaptain = () => [
  ...joint('leg', [limb([0.55, 2.2, 0], [0.75, 0.2, 0.15], 0.4, 0.3, coatDeep), block([0.75, 0.4, 1.05], '#2a2028', [0.75, 0.2, 0.3])]),
  ...joint('pegLeg', [limb([-0.55, 2.2, 0], [-0.7, 0, 0], 0.34, 0.14, woodDeep), band(0.26, 0.07, gold, [-0.68, 0.35, 0], 1.2)]),
  part(tube(0.85, 1.5, 2, 7), coat, { at: [0, 2.6, 0] }),
  part(tube(1.15, 0.85, 1.3, 7), coat, { at: [0, 4, 0] }),
  block([1.05, 2.9, 0.4], wood, [0.55, 3.2, 0.85], [-0.1, 0, -0.06]),
  ...[2.2, 2.8, 3.4, 4].map((y) => block([0.95, 0.12, 0.14], woodDeep, [0.55, y, 1.1], [0, 0, 0.12])),
  ...[2.1, 2.75, 3.4].map((y) => orb(0.14, gold, [-0.3, y, 1.15], [1, 1, 0.6], 1.6)),
  band(1.05, 0.16, gold, [0, 3.1, 0], 1.1),
  ...joint('head', [
    orb(0.72, skin, [-0.12, 5.3, 0.2]),
    block([0.7, 1.45, 0.55], wood, [0.42, 5.3, 0.45], [0, 0.25, 0]),
    ...eyes('#ffff90', 0.3, 5.42, 0.9, 0.22, 3.6),
    orb(0.6, sail, [-0.1, 4.75, 0.6], [1.1, 0.95, 0.6]),
    ...[-0.5, -0.1, 0.3].map((x) => spike([x, 4.55, 0.85], [x - 0.05, 3.85, 1.15], 0.16, sail)),
    part(tube(1.55, 1.55, 0.18, 3), hat, { at: [0, 5.95, 0.15] }),
    part(cone(0.8, 1, 6), hat, { at: [0, 6.5, 0.1] }),
    orb(0.2, gold, [0, 6.25, 0.95], [1, 1, 0.6], 2),
    spike([0.5, 6.4, -0.1], [1.7, 7.4, -0.8], 0.28, '#60ffd0', 1.6),
  ]),
  ...[-1, 1].flatMap((side) => [
    orb(0.55, gold, mirror(side, [1.3, 4.5, 0]), [1.15, 0.6, 1]),
    ...[-0.25, 0, 0.25].map((z) => limb(mirror(side, [1.75, 4.5, z]), mirror(side, [1.85, 3.95, z]), 0.06, 0.04, gold, 1.4)),
    ...joint(armed(side), [
      limb(mirror(side, [1.3, 4.35, 0]), mirror(side, [2.2, 3.3, 0.3]), 0.34, 0.28, coat),
      limb(mirror(side, [2.2, 3.3, 0.3]), mirror(side, [2.35, 3.35, 1.4]), 0.28, 0.24, coat),
      orb(0.3, skin, mirror(side, [2.35, 3.35, 1.55])),
    ]),
  ]),
  ...joint('swordArm', [
    limb([2.35, 3.2, 1.5], [3.3, 6.2, 1.8], 0.12, 0.05, '#e8f4ff', 1.3),
    part(arc(0.4, 0.08, Math.PI, 8), gold, { at: [2.4, 3.4, 1.55], turn: [0, 0, -0.4] }),
  ]),
  ...joint('pistolArm', [
    limb([-2.35, 3.35, 1.55], [-2.35, 3.45, 2.7], 0.28, 0.38, '#5a6478', 1, 8),
    orb(0.22, '#fff0a0', [-2.35, 3.46, 2.75], [1, 1, 0.6], 2.6),
  ]),
  ...joint('mast', [
    limb([0, 2.5, -1], [0, 7.8, -1.1], 0.16, 0.12, woodDeep),
    limb([-1.7, 7, -1.1], [1.7, 7, -1.1], 0.1, 0.1, woodDeep),
    sheet([[0, 6.95, -1.15], [-1.65, 6.95, -1.15], [-1.5, 5.3, -1.6], [-0.7, 5.8, -1.5], [-0.35, 4.3, -1.8], [0.4, 5.5, -1.6], [1.2, 4.6, -1.6], [1.65, 6.95, -1.15]], sail, 0.95),
  ]),
]

export const look: Creature = { build: deadCaptain, gait: { style: 'stomp', height: 0.3 }, scale: 0.95, burst: { colour: '#90ffd0', glow: 1.7 }, rig }
