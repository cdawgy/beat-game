import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const black = '#14121e'
const coat = '#221e32'
const fold = '#322c48'
const white = '#e8e2d0'
const gold = '#ffc93c'
const brass = '#b88a28'
const leather = '#4a2a62'
const cover = '#7c4aa0'
const paper = '#d8cca0'
const pale = '#f4f0ff'

const chequers = (side: number) =>
  Array.from({ length: 6 }, (_, row) => row).flatMap((row) =>
    [0, 1].map((column) => {
      const y = 0.55 + row * 0.62
      const narrowing = 1 - row * 0.1
      return block([0.5, 0.58, 0.14], (row + column) % 2 ? white : black, mirror(side, [(0.35 + column * 0.5) * narrowing + 0.05, y, (2.15 - row * 0.24) * (1 - column * 0.08)]), [-0.38, side * column * 0.5, 0])
    }),
  )

const scale = (side: number) => [
  ...joint(sided('arm', side), [
    limb(mirror(side, [1.3, 6, 0]), mirror(side, [2.9, 5.2, 0.5]), 0.5, 0.36, coat),
    limb(mirror(side, [2.9, 5.2, 0.5]), mirror(side, [4, 5.6, 1.1]), 0.34, 0.24, fold),
    rock(0.34, pale, mirror(side, [4.1, 5.65, 1.15])),
  ]),
  ...joint(sided('pan', side), [
    block([1.9, 0.14, 0.14], brass, mirror(side, [4.1, 5.45, 1.2])),
    ...[-0.85, 0.85].map((offset) => limb(mirror(side, [4.1 + offset, 5.45, 1.2]), mirror(side, [4.1 + offset * 0.35, 3.75, 1.2]), 0.035, 0.035, gold, 1.5, 3)),
    part(tube(1, 0.6, 0.3, 9), brass, { at: mirror(side, [4.1, 3.6, 1.2]) }),
    part(arc(1, 0.09, Math.PI * 2, 12), gold, { at: mirror(side, [4.1, 3.75, 1.2]), turn: [Math.PI / 2, 0, 0], glow: 2 }),
    ...(side < 0 ? [0, 1, 2].map((index) => orb(0.24, pale, mirror(side, [4.1 + (index - 1) * 0.4, 3.95, 1.2 + (index % 2) * 0.3]), [1, 1, 1], 2.6)) : [block([0.55, 0.5, 0.55], black, mirror(side, [4.1, 4, 1.2]), [0, 0.6, 0])]),
  ]),
]

const collector = () => [
  ...bothSides((side) => [
    block([0.8, 0.35, 1.2], black, mirror(side, [0.65, 0.18, 1.5])),
    ...chequers(side),
    sheet([mirror(side, [1, 6, 0.3]), mirror(side, [2.9, 0.15, 1.1]), mirror(side, [3.1, 0.15, -1.2]), mirror(side, [1.9, 0.15, -2.6])], fold),
    limb(mirror(side, [1.15, 4.3, 0.95]), mirror(side, [2.75, 0.18, 1.45]), 0.09, 0.09, gold, 1.8),
    rock(0.85, coat, mirror(side, [1.45, 6, 0]), [1.25, 0.7, 1]),
    part(arc(0.75, 0.08, Math.PI, 8), gold, { at: mirror(side, [1.5, 6.15, 0]), turn: [0, Math.PI / 2, 0], glow: 1.6 }),
    ...scale(side),
    sheet([mirror(side, [0.3, 6.1, 0.8]), mirror(side, [1.5, 7.6, 0]), mirror(side, [1.25, 6, 0.55])], black),
  ]),
  part(tube(1.05, 2.5, 5.6, 9), coat, { at: [0, 3.1, -0.45] }),
  part(arc(2.45, 0.11, Math.PI * 2, 18), gold, { at: [0, 0.35, -0.45], turn: [Math.PI / 2, 0, 0], glow: 1.8 }),
  part(tube(1.35, 1.1, 1.6, 8), coat, { at: [0, 5.55, 0] }),
  block([0.9, 1.9, 0.2], white, [0, 5.25, 1.2], [-0.12, 0, 0]),
  spike([0, 6, 1.4], [0, 4.4, 1.55], 0.3, black),
  ...[4.6, 5, 5.4].map((y) => orb(0.13, gold, [0.55, y, 1.3], [1, 1, 1], 2)),
  block([2.2, 2.3, 0.3], leather, [-0, 7.65, 0.1]),
  block([1.95, 2.1, 0.55], paper, [0, 7.65, 0.5]),
  block([0.35, 2.3, 1.1], black, [-1.05, 7.65, 0.5]),
  ...joint('ledger', [
    block([2.2, 2.3, 0.3], cover, [0, 7.65, 0.9]),
    block([1.4, 0.3, 0.12], gold, [0.05, 8.25, 1.1], [0, 0, 0], 1.6),
    block([0.6, 0.18, 0.12], '#fff4c0', [-0.5, 7.7, 1.1], [0, 0, -0.18], 3.2),
    block([0.6, 0.18, 0.12], '#fff4c0', [0.55, 7.7, 1.1], [0, 0, 0.18], 3.2),
    block([0.6, 0.4, 0.25], brass, [1.05, 7.2, 1.05]),
  ]),
  ...joint('hat', [
    part(tube(1.25, 1.35, 0.18, 10), black, { at: [0, 8.95, -0.25] }),
    part(tube(0.8, 0.9, 1.4, 9), black, { at: [0, 9.7, -0.25] }),
    part(arc(0.88, 0.11, Math.PI * 2, 12), gold, { at: [0, 9.2, -0.25], turn: [Math.PI / 2, 0, 0], glow: 2 }),
    ...ringOf(8, (angle) => block([0.34, 0.12, 0.34], white, [Math.sin(angle) * 1.12, 9.06, Math.cos(angle) * 1.12 - 0.25], [0, angle, 0])),
  ]),
]

export const look: Creature = { build: collector, gait: { style: 'stomp', height: 0.3 }, burst: { colour: gold, glow: 2 }, rig }
