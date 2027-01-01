import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const hide = '#b8c878'
const apron = '#f4ecf4'
const shirt = '#8a78d0'
const trousers = '#5a4a80'
const iron = '#5c5a7c'
const rim = '#a8a4c8'
const soup = '#9affb0'
const broth = '#3fa868'
const wood = '#b07a48'
const gold = '#ffd76a'
const peach = '#ff9f6b'
const dark = '#2a1a2c'
const tusk = '#fff0c8'

const headCook = () => [
  ...bothSides((side) => [
    ...joint(sided('leg', side), [part(tube(0.85, 1.0, 1.8, 8), trousers, { at: mirror(side, [1.55, 0.9, -0.2]) })]),
    ...joint(sided('leg', side), [rock(0.85, dark, mirror(side, [1.65, 0.35, 0.45]), [1, 0.55, 1.4])]),
    rock(1.15, shirt, mirror(side, [3.05, 5.0, -0.2])),
    ...joint(sided('arm', side), [limb(mirror(side, [3.0, 4.9, 0]), mirror(side, [4.4, 3.4, 0.8]), 0.8, 0.6, shirt, 1, 7)]),
    ...joint(sided('arm', side), [limb(mirror(side, [4.4, 3.4, 0.8]), mirror(side, [3.8, 3.3, 2.4]), 0.6, 0.55, hide, 1, 7)]),
    ...joint(sided('arm', side), [rock(0.75, hide, mirror(side, [3.75, 3.3, 2.6]))]),
    ...joint('head', [spike(mirror(side, [0.6, 5.55, 3.15]), mirror(side, [0.85, 6.5, 3.45]), 0.24, tusk, 1.2)]),
    ...joint('head', [spike(mirror(side, [1.2, 6.3, 2.1]), mirror(side, [2.3, 6.9, 1.7]), 0.4, hide)]),
    block([0.4, 2.8, 0.25], apron, mirror(side, [1.25, 4.9, 1.95]), [-0.35, 0, side * -0.15]),
  ]),
  rock(3.0, shirt, [0, 3.5, -0.3], [1.15, 0.95, 0.95]),
  rock(2.6, apron, [0, 3.05, 0.6], [1.0, 0.95, 0.95]),
  band(3.0, 0.22, wood, [0, 2.6, -0.1]),
  block([1.4, 0.9, 0.2], peach, [0, 2.7, 3.02]),
  ...[[-0.8, 3.9, 2.85], [0.6, 3.6, 3.0], [-0.2, 2.0, 2.95]].map(([x, y, z], index) => orb(0.3, index % 2 ? peach : gold, [x, y, z], [1, 0.8, 0.35])),
  ...joint('head', [orb(1.35, hide, [0, 6.0, 2.05], [1.15, 0.95, 1])]),
  ...joint('head', [orb(0.42, '#d8a878', [0, 5.95, 3.4], [1.2, 1, 1])]),
  ...joint('head', [block([1.9, 0.42, 0.5], trousers, [0, 6.62, 3.0], [-0.2, 0, 0])]),
  ...joint('head', eyes(gold, 0.52, 6.35, 3.3, 0.32, 3.2)),
  ...joint('head', [block([1.3, 0.22, 0.2], dark, [0, 5.35, 3.25])]),
  ...joint('cauldron', [part(tube(1.75, 1.3, 2.4, 10), iron, { at: [0, 8.15, 0] })]),
  ...joint('cauldron', [part(arc(1.78, 0.22, Math.PI * 2, 10), rim, { at: [0, 9.35, 0], turn: [Math.PI / 2, 0, 0] })]),
  ...joint('cauldron', [part(tube(1.55, 1.55, 0.12, 10), broth, { at: [0, 9.32, 0], glow: 1.15 })]),
  ...joint('cauldron', ringOf(6, (angle, index) => orb(0.2 + (index % 3) * 0.08, soup, [Math.sin(angle) * 0.85, 9.5 + (index % 2) * 0.25, Math.cos(angle) * 0.85], [1, 1, 1], 1.1))),
  ...joint('cauldron', bothSides((side) => [part(arc(0.55, 0.16, Math.PI, 8), rim, { at: mirror(side, [1.75, 8.5, 0]), turn: [0, 0, (-side * Math.PI) / 2] })])),
  ...joint('dumpling', [orb(0.42, '#d0ffe0', [0.3, 10.6, -0.3], [1, 0.8, 1], 1.1)]),
  ...joint('cauldron', [orb(0.28, '#d0ffe0', [-0.15, 11.35, -0.4], [1, 0.8, 1])]),
  ...joint('ladle', [limb([-3.75, 1.6, 2.0], [-3.75, 7.6, 3.2], 0.22, 0.22, wood)]),
  ...joint('ladle', [orb(1.15, rim, [-3.75, 8.3, 3.4], [1, 0.75, 1])]),
  ...joint('ladle', [part(tube(0.9, 0.9, 0.16, 9), soup, { at: [-3.75, 8.85, 3.4], glow: 1.8 })]),
  ...joint('pan', [part(tube(1.15, 0.85, 1.1, 9), iron, { at: [3.9, 2.9, 3.0] })]),
  ...joint('pan', [part(tube(1.0, 1.0, 0.12, 9), peach, { at: [3.9, 3.46, 3.0], glow: 1.8 })]),
  ...joint('pan', [part(arc(1.17, 0.13, Math.PI * 2, 9), rim, { at: [3.9, 3.45, 3.0], turn: [Math.PI / 2, 0, 0] })]),
]

export const look: Creature = { build: headCook, gait: { style: 'lumber', height: 0.3 }, burst: { colour: '#9affb0', glow: 1.8 }, rig }
