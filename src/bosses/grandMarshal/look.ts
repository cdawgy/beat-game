import type { Creature } from '../../scene/creatures/creature'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { arc, bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { band, block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const coat = '#8a62d0'
const lining = '#4e3a8a'
const hat = '#453470'
const gold = '#ffc45c'
const mint = '#7fe3c0'
const cream = '#f4e6c8'
const pink = '#f08ac8'

const tail = (side: number) => [
  sheet([mirror(side, [0.3, 3.4, -0.6]), mirror(side, [1.5, 3.2, -0.5]), mirror(side, [1.9, 0.5, -1.3]), mirror(side, [0.9, 1.1, -1.4]), mirror(side, [0.15, 0.3, -1.2])], coat),
  limb(mirror(side, [1.5, 3.2, -0.5]), mirror(side, [1.9, 0.5, -1.3]), 0.1, 0.07, gold, 1.3),
]

const canopy: [number, number, number] = [4.1, 8.1, -0.2]
const rimAt = (angle: number): [number, number, number] => [canopy[0] + Math.sin(angle) * 1.6, canopy[1] - 0.8, canopy[2] + Math.cos(angle) * 1.6]

const parasol = () => [
  limb([2.55, 2.6, 0.9], [4.1, 8, -0.2], 0.1, 0.1, cream),
  ...ringOf(10, (angle, index) => sheet([canopy, rimAt(angle), rimAt(angle + 0.63)], index % 2 ? pink : mint, 1.2)),
  ...ringOf(10, (angle) => orb(0.13, gold, rimAt(angle), [1, 1.3, 1], 2)),
  spike(canopy, [4.15, 8.75, -0.2], 0.16, gold, 1.8),
]

const grandMarshal = () => [
  ...joint('parasol', parasol()),
  part(tube(1.45, 0.85, 2.4, 8), coat, { at: [0, 3.9, 0], stretch: [1, 1, 0.7] }),
  part(tube(0.85, 1.15, 0.8, 8), coat, { at: [0, 2.4, 0], stretch: [1, 1, 0.75] }),
  part(tube(0.95, 0.95, 0.28, 8), gold, { at: [0, 2.8, 0], stretch: [1, 1, 0.75], glow: 1.4 }),
  part(tube(0.5, 0.5, 0.1, 8), '#120e22', { at: [0, 5.12, 0] }),
  block([1.9, 0.5, 0.16], lining, [0, 1.95, 0.55]),
  block([0.7, 1.9, 0.14], cream, [0, 4.05, 0.98], [-0.1, 0, 0], 1.15),
  block([0.42, 3.1, 0.14], mint, [0, 3.85, 1.14], [-0.08, 0, 0.62], 1.7),
  orb(0.34, gold, [-0.75, 2.95, 1.05], [1, 1, 0.5], 2.4),
  ...[3.3, 3.8, 4.3].map((y) => orb(0.14, gold, [0.65, y, 0.98], [1, 1, 1], 1.8)),
  ...bothSides((side) => [
    sheet([mirror(side, [0.3, 5.1, 0.95]), mirror(side, [1.15, 5, 0.85]), mirror(side, [0.45, 3.9, 1.12])], lining),
    part(cone(0.55, 0.9, 4), lining, { at: mirror(side, [0.55, 5.35, 0.05]), turn: [0, 0, -side * 0.5] }),
    rock(0.55, gold, mirror(side, [1.6, 4.95, 0]), [1.2, 0.5, 1.1], 1.2),
    ...[-0.3, 0, 0.3].map((z) => spike(mirror(side, [1.95, 4.9, z]), mirror(side, [2.2, 4.35, z]), 0.13, gold, 1.4)),
    ...joint('tails', tail(side)),
  ]),
  ...joint('armRight', [
    limb([1.45, 4.7, 0], [2.2, 3.5, 0.4], 0.42, 0.34, coat),
    limb([2.2, 3.5, 0.4], [2.6, 3.3, 0.9], 0.34, 0.3, coat),
    orb(0.4, cream, [2.65, 3.3, 1], [1, 1, 1], 1.2),
  ]),
  ...joint('armLeft', [
    limb([-1.45, 4.7, 0], [-2.3, 4, 0.2], 0.42, 0.34, coat),
    limb([-2.3, 4, 0.2], [-2.5, 5.2, 1], 0.34, 0.3, coat),
    orb(0.4, cream, [-2.55, 5.35, 1.05], [1, 1, 1], 1.2),
    limb([-2.55, 3.6, 1.05], [-2.55, 7.1, 1.05], 0.09, 0.09, cream),
    orb(0.34, gold, [-2.55, 7.3, 1.05], [1, 1, 1], 2.4),
  ]),
  ...joint('hat', [
    part(tube(1.1, 1.1, 0.16, 11), hat, { at: [0, 6, 0.1], turn: [0.12, 0, 0] }),
    part(tube(0.85, 0.75, 1.85, 9), hat, { at: [0, 6.98, 0.22], turn: [0.12, 0, 0] }),
    part(tube(0.79, 0.79, 0.4, 9), gold, { at: [0, 6.35, 0.15], turn: [0.12, 0, 0], glow: 1.5 }),
    part(tube(0.89, 0.89, 0.14, 9), lining, { at: [0, 7.92, 0.34], turn: [0.12, 0, 0] }),
    band(1.1, 0.07, gold, [0, 6.02, 0.1], 1.6),
    ...[-0.9, -0.45, 0, 0.45, 0.9].map((lean, index) => spike([lean * 0.6, 7.8, 0], [lean * 2.2, 9.9 - Math.abs(lean) * 1.1, -0.6], 0.36, [mint, pink, cream, pink, mint][index], 1.6)),
  ]),
  orb(0.2, '#fff6c0', [-0.34, 5.6, 0.45], [1.3, 0.7, 1], 3.6),
  orb(0.2, '#fff6c0', [0.34, 5.6, 0.45], [1.3, 0.7, 1], 3.6),
  part(arc(0.55, 0.16, Math.PI * 2, 10), mint, { at: [0, 5.18, 0], turn: [Math.PI / 2, 0, 0], glow: 1.4 }),
]

export const look: Creature = { build: grandMarshal, gait: { style: 'hover', height: 0.3, elevation: 0.3 }, scale: 1.05, burst: { colour: gold, glow: 1.8 }, rig }
