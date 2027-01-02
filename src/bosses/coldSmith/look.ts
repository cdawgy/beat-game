import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const iron = '#7490b4'
const blue = '#4a6aa4'
const dark = '#24304c'
const rime = '#b4c6d6'
const brass = '#b88448'
const amber = '#ffb45a'
const teal = '#6affea'

const hammerArm = () => [
  ...joint('hammerArm', [
    rock(1.25, iron, [2.45, 6.1, 0]),
    limb([2.6, 5.9, 0], [3.5, 4.7, 0.4], 0.75, 0.6, blue, 1, 7),
    limb([3.5, 4.7, 0.4], [3.8, 4.5, 1.6], 0.6, 0.5, dark, 1, 7),
    limb([3.8, 5.3, 1.55], [3.8, 1.6, 2.5], 0.22, 0.22, brass, 1, 6),
  ]),
  ...joint('hammerHead', [
    block([3.4, 1.5, 1.6], iron, [3.8, 1.3, 2.55]),
    ...[-1, 1].flatMap((side) => [block([0.32, 1.72, 1.82], brass, [3.8 + side * 1.2, 1.3, 2.55]), block([0.26, 1.2, 1.3], rime, [3.8 + side * 1.82, 1.3, 2.55])]),
    block([0.9, 0.3, 1.66], teal, [3.8, 1.3, 2.55], [0, 0, 0], 1.6),
  ]),
]

const clawArm = () => [
  rock(0.95, iron, [-2.3, 6, 0]),
  limb([-2.4, 5.8, 0], [-3.2, 3.9, 0.3], 0.5, 0.4, blue, 1, 7),
  limb([-3.2, 3.9, 0.3], [-3.2, 2.4, 1.1], 0.42, 0.55, dark, 1, 7),
  ...[-0.4, 0, 0.4].map((x) => spike([-3.2 + x, 2.5, 1.2], [-3.2 + x * 1.5, 1.4, 1.75], 0.22, rime)),
]

const bellows = () => [
  ...joint('bellows', [0, 1, 2, 3, 4].map((index) => block([2.7 - (index % 2) * 0.55, 0.45, 2.5 - (index % 2) * 0.6], index % 2 ? dark : brass, [0, 4.1 + index * 0.45, 0.2]))),
  block([3, 0.45, 2.6], blue, [0, 6.4, 0.1]),
  block([1.25, 1.2, 0.16], dark, [0, 5, 1.52]),
  block([0.95, 0.9, 0.12], amber, [0, 5, 1.6], [0, 0, 0], 1.7),
  ...[-0.28, 0, 0.28].map((x) => block([0.11, 1.1, 0.12], dark, [x, 5, 1.66])),
  part(tube(0.25, 0.55, 1.1, 7), brass, { at: [0, 4.35, 1.85], turn: [Math.PI / 2, 0, 0] }),
]

const coldSmith = () => [
  ...bothSides((side) => [
    block([1.35, 0.6, 2], dark, mirror(side, [1.2, 0.3, 0.2])),
    limb(mirror(side, [1.15, 1.8, 0]), mirror(side, [1.2, 0.5, 0]), 0.65, 0.55, blue, 1, 7),
    rock(0.62, iron, mirror(side, [1.15, 1.9, 0.1])),
    limb(mirror(side, [0.85, 3.5, 0]), mirror(side, [1.15, 1.9, 0.1]), 0.65, 0.55, dark, 1, 7),
    ...joint('head', [
      block([0.44, 0.24, 0.14], '#d8fff8', mirror(side, [0.38, 7.65, 1]), [0, 0, side * 0.3], 2.8),
      spike(mirror(side, [0.6, 8.25, 0]), mirror(side, [1.6, 9.2, -0.2]), 0.3, brass),
    ]),
  ]),
  part(tube(1.5, 1.2, 0.9, 8), blue, { at: [0, 3.55, 0] }),
  part(tube(1.55, 1.55, 0.3, 8), brass, { at: [0, 3.35, 0] }),
  ...bellows(),
  rock(1.6, iron, [0, 6.4, -0.6], [1.35, 0.8, 0.85]),
  ...joint('head', [
    block([1.7, 1.5, 1.6], iron, [0, 7.55, 0.15]),
    block([1.9, 0.35, 1.8], blue, [0, 8.25, 0.15]),
    block([1.2, 0.22, 0.2], dark, [0, 7.95, 1]),
    spike([0, 7.2, 0.95], [0, 5.6, 1.9], 0.75, rime),
    ...[-0.5, 0.5].map((x) => spike([x, 7, 0.9], [x * 1.5, 5.9, 1.45], 0.3, rime)),
  ]),
  ...joint('chimneys', [-0.85, 0.85].flatMap((x) => [
    part(tube(0.32, 0.42, 2.2, 7), dark, { at: [x, 7.3, -1.7] }),
    part(arc(0.38, 0.1, Math.PI * 2, 9), brass, { at: [x, 8.35, -1.7], turn: [Math.PI / 2, 0, 0] }),
    orb(0.22, amber, [x, 8.45, -1.7], [1, 0.8, 1], 2),
  ])),
  ...ringOf(6, (angle) => block([0.28, 0.28, 0.2], brass, [Math.sin(angle) * 0.75, 4.95 + Math.cos(angle) * 0.75, 1.5])),
  ...hammerArm(),
  ...joint('clawArm', clawArm()),
]

export const look: Creature = { build: coldSmith, gait: { style: 'stomp', height: 0.4 }, burst: { colour: teal, glow: 1.8 }, rig }
