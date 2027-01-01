import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const gown = '#5a3a94'
const deep = '#33215c'
const thorn = '#8a68c0'
const violet = '#b57bff'
const cyan = '#7de8ff'
const skin = '#f0e8ff'
const antler = '#e8dcc0'
const blush = '#ffc8ec'
const night = '#1c1230'

const antlers = (side: number) => [
  limb(mirror(side, [0.45, 10.9, 0]), mirror(side, [1.7, 12.1, -0.2]), 0.36, 0.27, antler, 1.1),
  limb(mirror(side, [1.7, 12.1, -0.2]), mirror(side, [2.2, 13.6, -0.3]), 0.27, 0.16, antler, 1.1),
  spike(mirror(side, [2.2, 13.6, -0.3]), mirror(side, [2.0, 14.7, -0.3]), 0.18, antler, 1.2),
  spike(mirror(side, [1.2, 11.6, -0.1]), mirror(side, [1.1, 13.0, 0.3]), 0.22, antler),
  spike(mirror(side, [1.7, 12.1, -0.2]), mirror(side, [3.3, 12.5, -0.1]), 0.22, antler),
  spike(mirror(side, [2.0, 13.0, -0.3]), mirror(side, [3.2, 13.9, -0.4]), 0.17, antler),
  orb(0.17, cyan, mirror(side, [3.3, 12.55, -0.1]), [1, 1, 1], 2.6),
]

const arm = (side: number) => [
  ...joint(sided('arm', side), [rock(0.75, violet, mirror(side, [1.45, 8.3, 0]))]),
  ...joint(sided('arm', side), [spike(mirror(side, [1.6, 8.6, -0.1]), mirror(side, [3.0, 10.3, -0.6]), 0.45, thorn, 1.2)]),
  ...joint(sided('arm', side), [limb(mirror(side, [1.6, 8.2, 0]), mirror(side, [3.6, 7.0, 0.5]), 0.36, 0.26, skin)]),
  ...joint(sided('hand', side), [limb(mirror(side, [3.6, 7.0, 0.5]), mirror(side, [4.4, 8.8, 1.8]), 0.26, 0.2, skin)]),
  ...joint(sided('hand', side), [orb(0.42, skin, mirror(side, [4.45, 8.95, 1.9]))]),
  ...joint(sided('hand', side), [-0.5, -0.17, 0.17, 0.5].map((spread) => spike(mirror(side, [4.45 + spread * 0.5, 9.1, 2.0]), mirror(side, [4.45 + spread * 1.7, 10.4 - Math.abs(spread), 2.5]), 0.11, skin))),
  ...joint(sided('hand', side), [orb(0.22, cyan, mirror(side, [4.5, 9.3, 2.45]), [1, 1, 1], 3)]),
]

const madQueen = () => [
  part(tube(1.5, 3.4, 3.2, 9), gown, { at: [0, 2.4, 0] }),
  part(tube(0.95, 1.6, 2.6, 9), deep, { at: [0, 5.2, 0] }),
  part(tube(1.35, 0.8, 2.0, 8), gown, { at: [0, 7.5, 0], stretch: [1, 1, 0.75] }),
  ...joint('gown', ringOf(11, (angle, index) => sheet([[Math.sin(angle) * 1.4, 4.4, Math.cos(angle) * 1.4], [Math.sin(angle - 0.3) * 3.5, 1.6, Math.cos(angle - 0.3) * 3.5], [Math.sin(angle) * 4.4, 0.35, Math.cos(angle) * 4.4], [Math.sin(angle + 0.3) * 3.5, 1.6, Math.cos(angle + 0.3) * 3.5]], index % 2 ? deep : violet, index % 2 ? 1.2 : 0.8))),
  ...joint('thorns', ringOf(11, (angle) => spike([Math.sin(angle + 0.28) * 2.6, 2.6, Math.cos(angle + 0.28) * 2.6], [Math.sin(angle + 0.28) * 4.5, 3.4, Math.cos(angle + 0.28) * 4.5], 0.2, thorn, 1.3))),
  ...joint('thorns', ringOf(8, (angle) => spike([Math.sin(angle) * 1.55, 4.2, Math.cos(angle) * 1.55], [Math.sin(angle) * 2.9, 5.5, Math.cos(angle) * 2.9], 0.16, thorn, 1.3))),
  ...ringOf(9, (angle) => orb(0.19, blush, [Math.sin(angle) * 2.85, 1.7, Math.cos(angle) * 2.85], [1, 1, 1], 1.8)),
  part(arc(1.7, 0.16, Math.PI * 2, 10), cyan, { at: [0, 3.95, 0], turn: [Math.PI / 2, 0, 0], glow: 1.6 }),
  part(arc(1.05, 0.14, Math.PI * 2, 10), violet, { at: [0, 6.5, 0], turn: [Math.PI / 2, 0, 0], glow: 1.8 }),
  orb(0.45, cyan, [0, 7.6, 1.05], [1, 1.3, 0.5], 2.6),
  ...ringOf(7, (angle, index) => spike([Math.sin(angle) * 0.7, 8.4, Math.cos(angle) * 0.55 - 0.3], [Math.sin(angle) * 2.1, 9.6 + (index % 2) * 0.8, Math.cos(angle) * 1.2 - 1.2], 0.3, index % 2 ? violet : thorn, 1.1)),
  ...joint('head', [part(tube(0.3, 0.42, 0.9, 7), skin, { at: [0, 8.95, 0] })]),
  ...joint('head', [rock(0.95, skin, [0, 9.95, 0.15], [0.9, 1.1, 0.9])]),
  ...joint('head', eyes(cyan, 0.32, 10.1, 0.98, 0.26, 3.4)),
  ...joint('head', [block([0.42, 0.12, 0.1], '#8a4ac0', [0, 9.5, 0.95])]),
  ...joint('head', [rock(0.9, night, [0, 10.25, -0.45], [1.15, 1.1, 1])]),
  ...joint('head', [spike([0, 10.2, -0.8], [0, 8.2, -2.4], 0.85, night, 1, 6)]),
  ...joint('crown', [part(arc(0.85, 0.12, Math.PI * 2, 9), '#ffd890', { at: [0, 10.8, 0.05], turn: [Math.PI / 2 - 0.15, 0, 0], glow: 1.8 })]),
  ...joint('crown', [-0.5, 0, 0.5].map((x) => part(cone(0.18, 0.7, 4), cyan, { at: [x, 11.3 - Math.abs(x) * 0.3, 0.75], glow: 2.2 }))),
  ...bothSides((side) => [...joint('head', antlers(side)), ...arm(side)]),
]

export const look: Creature = { build: madQueen, gait: { style: 'hover', height: 0.3, elevation: 0.2 }, scale: 0.95, burst: { colour: '#b57bff', glow: 1.8 }, rig }
