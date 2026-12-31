import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'
import type { Triple } from '../parts'

const ivory = '#f4ecd8'
const gold = '#ffd76a'
const pink = '#ff86d0'
const ink = '#241c38'
const plum = '#7a48a0'
const teal = '#48c8b0'

const diceMite = () => [
  ...bothSides((side) => [spike(mirror(side, [0.2, 0.85, -0.1]), mirror(side, [0.42, 1.25, -0.25]), 0.08, gold, 1.6), orb(0.07, ink, mirror(side, [0.55, 0.04, 0.5])), orb(0.07, ink, mirror(side, [0.55, 0.04, -0.5]))]),
  block([0.62, 0.62, 0.62], ivory, [0, 0.55, 0], [0.55, 0.78, 0.2], 1.1),
  ...[[-0.2, 0.95, 0.05], [0.16, 0.98, -0.12], [0.02, 1.02, 0.18]].map((at) => orb(0.09, pink, at as Triple, [1, 0.7, 1], 1.8)),
  ...eyes('#fff6c0', 0.14, 0.62, 0.47, 0.12, 3.2),
  ...bothSides((side) => [-0.25, 0.25].map((z) => limb(mirror(side, [0.2, 0.3, z]), mirror(side, [0.55, 0.02, z * 1.8]), 0.08, 0.05, ink))),
]

const croupier = () => [
  ...bothSides((side) => [
    block([0.24, 0.75, 0.28], ink, mirror(side, [0.18, 0.38, 0])),
    block([0.26, 0.62, 0.4], ink, mirror(side, [0.27, 1.32, 0])),
    limb(mirror(side, [0.45, 1.55, 0]), mirror(side, [0.62, 1.1, 0.35]), 0.12, 0.1, ivory),
  ]),
  block([0.6, 0.85, 0.36], ivory, [0, 1.25, 0]),
  block([0.16, 0.12, 0.08], pink, [0, 1.63, 0.22], [0, 0, 0], 1.7),
  orb(0.32, '#d8b0e0', [0, 1.98, 0]),
  ...eyes('#fff6c0', 0.12, 1.98, 0.3, 0.1, 3),
  part(tube(0.36, 0.36, 0.16, 8), ink, { at: [0, 2.22, 0] }),
  part(tube(0.52, 0.52, 0.05, 8), teal, { at: [0, 2.14, 0.28], stretch: [1, 1, 0.75], glow: 1.7 }),
  limb([0.66, 1.05, 0.3], [0.8, 0.55, 1.45], 0.045, 0.045, gold, 1.3),
  block([1, 0.14, 0.18], gold, [0.8, 0.52, 1.5], [0, 0, 0], 1.6),
  ...[-0.35, 0, 0.35].map((x) => block([0.1, 0.1, 0.24], gold, [0.8 + x, 0.46, 1.62], [0, 0, 0], 1.4)),
]

const rouletteRunner = () => [
  part(tube(0.95, 0.75, 0.3, 12), plum, { at: [0, 0.8, -0.25] }),
  ...ringOf(12, (angle, index) => block([0.34, 0.08, 0.28], index % 2 ? ivory : ink, [Math.sin(angle) * 0.7, 0.99, -0.25 + Math.cos(angle) * 0.7], [0, angle, 0], index % 2 ? 1.2 : 1)),
  band(0.96, 0.08, gold, [0, 0.93, -0.25], 1.5),
  part(tube(0.24, 0.36, 0.3, 8), gold, { at: [0, 1.08, -0.25], glow: 1.3 }),
  spike([0, 1.15, -0.25], [0, 1.65, -0.25], 0.12, gold, 1.8),
  limb([0, 0.82, 0.5], [0, 0.9, 1.45], 0.3, 0.22, plum),
  block([0.5, 0.42, 0.55], ivory, [0, 0.98, 1.6], [0.15, 0, 0]),
  ...eyes(pink, 0.17, 1.1, 1.9, 0.12, 3),
  ...bothSides((side) => [
    spike(mirror(side, [0.2, 1.15, 1.5]), mirror(side, [0.5, 1.5, 1.05]), 0.1, gold, 1.5),
    ...[0.35, -0.8].map((z) => limb(mirror(side, [0.55, 0.72, z]), mirror(side, [0.98, 0.04, z * 1.35]), 0.13, 0.08, ink)),
  ]),
  limb([0, 0.8, -1.1], [0, 0.95, -1.8], 0.1, 0.06, gold),
  part(tube(0.22, 0.22, 0.12, 8), pink, { at: [0, 0.98, -1.9], glow: 1.6 }),
]

const card = (angle: number, side: number, colour: string, glow: number) => {
  const at = (turn: number, reach: number): Triple => [side * Math.cos(turn) * reach, 1.35 + Math.sin(turn) * reach, -0.18 - reach * 0.08]
  return sheet([at(angle - 0.17, 0.3), at(angle - 0.15, 1.6), at(angle + 0.15, 1.6), at(angle + 0.17, 0.3)], colour, glow)
}

const cardFlicker = () => [
  ...bothSides((side) => [-0.45, -0.05, 0.35, 0.75].flatMap((angle, index) => [
    card(angle, side, index % 2 ? pink : ivory, index % 2 ? 1.4 : 1.15),
    block([0.16, 0.16, 0.05], index % 2 ? ivory : pink, [side * Math.cos(angle) * 1.2, 1.35 + Math.sin(angle) * 1.2, -0.22], [0, 0, Math.PI / 4], 1.6),
  ])),
  block([0.36, 0.8, 0.16], plum, [0, 1.2, 0]),
  spike([0, 0.85, 0], [0, 0.15, -0.1], 0.2, plum),
  orb(0.3, ivory, [0, 1.85, 0.05]),
  ...eyes(gold, 0.12, 1.88, 0.33, 0.11, 3.2),
  spike([0, 2.05, 0], [0, 2.6, -0.1], 0.2, gold, 1.5),
  orb(0.17, gold, [0, 1.2, 0.22], [1, 1, 1], 2.4),
]

const slotMachine = () => [
  ...bothSides((side) => [
    block([0.6, 0.6, 0.8], ink, mirror(side, [0.75, 0.3, 0])),
    block([0.7, 0.22, 1], gold, mirror(side, [0.75, 0.11, 0.1])),
    block([0.3, 3.1, 1.5], gold, mirror(side, [1.25, 2.1, 0])),
  ]),
  block([2.3, 3, 1.35], plum, [0, 2.1, 0]),
  block([2.2, 1.05, 0.12], ink, [0, 2.75, 0.7]),
  ...[-0.68, 0, 0.68].flatMap((x, index) => [
    block([0.56, 0.82, 0.08], ivory, [x, 2.75, 0.8], [0, 0, 0], 1.4),
    orb(0.19, [pink, teal, pink][index], [x, 2.72, 0.9], [1, 1.2, 0.4], 2),
  ]),
  block([2.4, 0.3, 1.6], gold, [0, 3.75, 0], [0, 0, 0], 1.3),
  part(tube(1.25, 1.25, 1.2, 10), pink, { at: [0, 3.9, 0], turn: [Math.PI / 2, 0, 0], stretch: [1, 0.55, 1], glow: 1.1 }),
  ...ringOf(5, (_, index) => orb(0.15, gold, [-1 + index * 0.5, 4.55 - Math.abs(index - 2) * 0.13, 0.62], [1, 1, 1], 2.6)),
  block([1.9, 0.5, 0.35], ink, [0, 1.25, 0.75]),
  ...ringOf(6, (_, index) => spike([-0.75 + index * 0.3, 1.48, 0.95], [-0.75 + index * 0.3, 1.14, 1], 0.11, ivory, 1.3)),
  block([1.7, 0.2, 0.55], gold, [0, 0.92, 0.85]),
  ...bothSides((side) => eyes('#fff6c0', 0.2, 1.85, 0.7, 0.2, 3.2).slice(0, 1).map((each) => each.translate(side * 0.3, 0, 0))),
  limb([1.45, 2.3, 0.1], [2.15, 2.55, 0.3], 0.14, 0.12, ivory),
  limb([2.15, 2.55, 0.3], [2.25, 4.1, 0.3], 0.11, 0.11, ivory),
  orb(0.42, pink, [2.25, 4.3, 0.3], [1, 1, 1], 1.8),
  part(arc(0.3, 0.1, Math.PI * 2, 8), gold, { at: [1.45, 2.3, 0.1], turn: [0, Math.PI / 2, 0] }),
]

export const velvetArcade = {
  swarmling: { build: diceMite, gait: { style: 'scuttle', height: 0.25 } },
  footman: { build: croupier, gait: { style: 'hop', height: 0.6 } },
  charger: { build: rouletteRunner, gait: { style: 'gallop', height: 0.35 } },
  shooter: { build: cardFlicker, gait: { style: 'flutter', height: 0.3, elevation: 0.7 }, wings: { root: 0.3, floor: 0.4, strength: 0.7 } },
  crusher: { build: slotMachine, gait: { style: 'stomp', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
