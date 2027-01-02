import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, rock, spike } from '../../scene/creatures/shapes'

const rust = '#c8641f'
const rustDark = '#7a3a18'
const iron = '#4a4858'
const steel = '#b8bccc'
const skin = '#d8a070'
const beard = '#e8e2d4'
const fire = '#ffb030'
const steam = '#f4f0ea'

const locomotive = () => [
  block([2.8, 0.55, 5.6], iron, [0, 1.25, -0.4]),
  part(tube(1.35, 1.35, 3.4, 10), rust, { at: [0, 2.7, 0.2], turn: [Math.PI / 2, 0, 0] }),
  ...[-1, 0.3, 1.6].map((z) => part(arc(1.38, 0.13, Math.PI * 2, 10), steel, { at: [0, 2.7, z] })),
  ...joint('cab', [
    block([3, 2.3, 1.9], rustDark, [0, 2.7, -2.3]),
    block([3.4, 0.35, 2.3], iron, [0, 4.05, -2.3]),
    ...bothSides((side) => [block([0.14, 0.8, 0.9], fire, mirror(side, [1.54, 2.9, -2.3]), [0, 0, 0], 2.4)]),
  ]),
  ...joint('face', [orb(1.15, skin, [0, 2.75, 2.05], [1, 1, 0.6], 1.1), orb(0.3, skin, [0, 2.6, 2.85], [1, 1.2, 1], 1.2)]),
  ...joint('beard', [part(cone(1.05, 2.1, 7), beard, { at: [0, 1.5, 2.65], turn: [Math.PI - 0.3, 0, 0] })]),
  part(tube(1.2, 1.3, 0.5, 9), steel, { at: [0, 3.8, 1.95] }),
  orb(0.3, fire, [0, 4.2, 2.3], [1, 1, 0.8], 3.2),
  ...bothSides((side) => [
    ...joint('face', [
      block([0.42, 0.24, 0.16], fire, mirror(side, [0.45, 3.05, 2.78]), [0, 0, side * 0.3], 3.4),
      spike(mirror(side, [0.2, 2.35, 2.75]), mirror(side, [1.55, 1.9, 2.6]), 0.3, beard),
    ]),
    spike(mirror(side, [0.9, 3.7, 1.9]), mirror(side, [2.3, 5, 1.5]), 0.36, '#ece0c0'),
    ...joint(sided('wheels', side), [
      ...[1.2, -0.6, -2.4].map((z) => part(tube(0.85, 0.85, 0.35, 10), iron, { at: mirror(side, [1.6, 0.85, z]), turn: [0, 0, Math.PI / 2] })),
      part(arc(0.55, 0.13, Math.PI * 2, 8), fire, { at: mirror(side, [1.82, 0.85, -0.6]), turn: [0, Math.PI / 2, 0], glow: 1.5 }),
    ]),
    ...joint('rods', [limb(mirror(side, [1.95, 0.85, 1.2]), mirror(side, [1.95, 1.2, -2.4]), 0.12, 0.12, steel)]),
    limb(mirror(side, [1.3, 1.5, 2.2]), mirror(side, [1.5, 1.3, 3.2]), 0.3, 0.3, steel),
    orb(0.42, steel, mirror(side, [1.5, 1.3, 3.35]), [1, 1, 0.5]),
  ]),
  ...joint('chimney', [part(tube(0.7, 0.4, 1.7, 8), iron, { at: [0, 4.7, 0.9] }), part(tube(0.85, 0.85, 0.25, 8), rust, { at: [0, 5.6, 0.9] })]),
  ...joint('smoke', [
    rock(0.75, steam, [0.2, 6.4, 0.4], [1, 0.9, 1], 1.15),
    rock(0.95, steam, [-0.3, 7.2, -0.5], [1, 0.85, 1], 1.15),
    rock(0.6, steam, [0.45, 7.7, -1.5], [1, 0.9, 1], 1.15),
  ]),
  orb(0.7, iron, [0, 4.05, -0.5], [1, 0.8, 1]),
  ...joint('catcher', [spike([0, 0.9, 2.3], [0, 0.25, 3.7], 1.1, steel)]),
]

export const look: Creature = { build: locomotive, gait: { style: 'lumber', height: 0.14 }, scale: 1.05, burst: { colour: '#ffb030', glow: 1.7 }, rig }
