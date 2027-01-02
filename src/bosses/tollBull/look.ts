import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { block, limb, mirror, orb, rock, spike } from '../../scene/creatures/shapes'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'

const iron = '#5c5878'
const ironDark = '#34304c'
const ironPale = '#9c98b8'
const coin = '#ffd060'
const orange = '#ff8f5a'
const blue = '#6fd8ff'
const bone = '#e8dcc4'

const tollBull = () => [
  ...bothSides((side) => [
    ...[1.2, -2.3].flatMap((z) => joint(sided(z > 0 ? 'legFront' : 'legBack', side), [
      limb(mirror(side, [1.35, 3.4, z]), mirror(side, [1.6, 1.7, z + 0.25]), 0.75, 0.48, iron),
      limb(mirror(side, [1.6, 1.7, z + 0.25]), mirror(side, [1.6, 0.35, z]), 0.45, 0.4, ironDark),
      part(tube(0.55, 0.7, 0.5, 6), coin, { at: mirror(side, [1.6, 0.25, z]) }),
      orb(0.32, ironPale, mirror(side, [1.62, 1.7, z + 0.3])),
    ])),
    rock(1.3, ironPale, mirror(side, [1.15, 5, 0.6]), [0.9, 1.05, 1.1]),
    block([0.5, 2.9, 0.55], ironDark, mirror(side, [1.45, 3.75, 2])),
    orb(0.3, coin, mirror(side, [1.45, 5.3, 2.05]), [1, 1, 1], 1.8),
    ...joint(sided('horn', side), [
      limb(mirror(side, [0.8, 8.5, 1.65]), mirror(side, [2.3, 8.9, 1.75]), 0.42, 0.28, bone),
      spike(mirror(side, [2.3, 8.9, 1.75]), mirror(side, [2.75, 10.3, 2.2]), 0.3, bone, 1.2),
    ]),
    ...joint('head', [
      block([0.7, 0.18, 0.4], ironDark, mirror(side, [1.15, 7.75, 1.85]), [0, side * 0.5, side * -0.4]),
      part(tube(0.45, 0.45, 0.18, 10), coin, { at: mirror(side, [0.55, 8.15, 2.7]), turn: [Math.PI / 2, 0, 0], glow: 2.6 }),
      part(tube(0.15, 0.15, 0.2, 6), ironDark, { at: mirror(side, [0.55, 8.15, 2.74]), turn: [Math.PI / 2, 0, 0] }),
      block([0.9, 0.2, 0.25], ironDark, mirror(side, [0.55, 8.65, 2.7]), [0, 0, side * 0.3]),
    ]),
  ]),
  part(tube(2.05, 1.6, 3.8, 8), iron, { at: [0, 4.1, -1], turn: [Math.PI / 2, 0, 0], stretch: [1, 1.05, 1] }),
  rock(1.6, iron, [0, 4.1, -2.6], [1.05, 1, 0.9]),
  ...[-0.1, -1.4, -2.6].map((z) => part(arc(1.95 - (z < -2 ? 0.2 : 0), 0.14, Math.PI * 2, 10), ironDark, { at: [0, 4.15, z] })),
  block([2.5, 0.35, 0.6], ironDark, [0, 5.3, 2]),
  block([2.5, 0.35, 0.6], ironDark, [0, 2.45, 2]),
  ...joint('gate', [
    block([2.3, 2.6, 0.2], orange, [0, 3.85, 1.45], [0, 0, 0], 1.1),
    ...[-0.9, -0.45, 0, 0.45, 0.9].flatMap((x) => [block([0.17, 2.7, 0.18], ironPale, [x, 3.85, 2.15]), spike([x, 5.4, 2.15], [x, 5.95, 2.2], 0.13, coin, 1.5)]),
    block([2.3, 0.18, 0.2], ironPale, [0, 4.5, 2.2]),
    block([2.3, 0.18, 0.2], ironPale, [0, 3.2, 2.2]),
    part(tube(0.34, 0.34, 0.16, 8), coin, { at: [0, 3.85, 2.3], turn: [Math.PI / 2, 0, 0], glow: 2 }),
  ]),
  ...joint('head', [
    limb([0, 5.2, 0.6], [0, 7.95, 1.6], 1.15, 0.8, iron, 1, 7),
    rock(1.15, iron, [0, 8.2, 1.9], [1.05, 0.95, 0.9]),
    block([1.3, 1, 1.1], ironPale, [0, 7.45, 2.7], [0.18, 0, 0]),
    ...bothSides((side) => [orb(0.15, orange, mirror(side, [0.32, 7.45, 3.3]), [1, 1, 0.6], 2.6)]),
    part(arc(0.42, 0.11, Math.PI * 2, 9), coin, { at: [0, 6.85, 3.25], glow: 1.8 }),
  ]),
  ...[0, 1, 2, 3, 4].map((index) => spike([0, 6 - index * 0.04, 0.5 - index * 0.75], [0, 7 - index * 0.12, 0.2 - index * 0.8], 0.28, coin, 1.3)),
  ...joint('tail', [
    limb([0, 4.8, -3.6], [0, 5.9, -4.5], 0.2, 0.14, ironDark),
    limb([0, 5.9, -4.5], [0.4, 4.2, -5], 0.14, 0.1, ironDark),
    rock(0.4, coin, [0.45, 3.9, -5], [1, 1.4, 1], 1.5),
  ]),
  ...joint('head', [orb(0.18, blue, [0, 9.15, 2.4], [1, 1, 1], 2.6)]),
]

export const look: Creature = { build: tollBull, gait: { style: 'stomp', height: 0.25 }, burst: { colour: coin, glow: 2 }, rig }
