import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const paper = '#f6f2e4'
const paperShade = '#c8c4dc'
const ink = '#241c34'
const curtain = '#9a1c34'
const curtainDark = '#5e1028'
const gold = '#ffcf5a'
const moon = '#b8c4ff'
const rose = '#ff9ab8'

const loosePage = () => [
  sheet([[0, 1.1, 0.1], [-0.6, 1.65, 0], [0.05, 1.6, -0.05], [0.55, 1.75, 0.1], [0.6, 1.0, -0.05], [0.45, 0.45, 0.15], [-0.1, 0.55, 0], [-0.55, 0.4, -0.1], [-0.5, 1.0, 0.05], [-0.6, 1.65, 0]], paper, 1.25),
  ...[1.45, 1.25, 0.8].map((height, index) => block([0.7 - index * 0.12, 0.06, 0.03], ink, [0, height, 0.13])),
  ...eyes(ink, 0.16, 1.05, 0.16, 0.15, 1),
  spike([0.55, 1.75, 0.1], [0.95, 2.05, 0.2], 0.09, paperShade, 1.2),
  ...bothSides((side) => [limb(mirror(side, [0.2, 0.5, 0]), mirror(side, [0.35, 0.02, 0.1]), 0.05, 0.04, ink)]),
]

const understudy = () => [
  part(cone(0.55, 1.4, 6), ink, { at: [0, 1.0, 0] }),
  part(tube(0.34, 0.26, 0.6, 6), ink, { at: [0, 1.95, 0] }),
  part(tube(0.5, 0.3, 0.18, 8), paper, { at: [0, 2.32, 0], glow: 1.15 }),
  orb(0.3, paper, [0, 2.72, 0], [0.95, 1.1, 0.95], 1.2),
  block([0.14, 0.05, 0.04], ink, [-0.12, 2.78, 0.3], [0, 0, 0.4]),
  block([0.14, 0.05, 0.04], ink, [0.12, 2.78, 0.3], [0, 0, -0.4]),
  block([0.2, 0.05, 0.04], curtain, [0, 2.55, 0.29]),
  sheet([[0, 2.2, -0.35], [-0.75, 2.15, -0.45], [-0.85, 0.45, -0.7], [0, 0.65, -0.75], [0.85, 0.45, -0.7], [0.75, 2.15, -0.45]], curtain, 1.1),
  ...bothSides((side) => [
    limb(mirror(side, [0.35, 2.15, 0]), mirror(side, [0.8, 1.65, 0.3]), 0.12, 0.09, ink),
    orb(0.13, paper, mirror(side, [0.83, 1.6, 0.35]), [1, 1, 1], 1.2),
    limb(mirror(side, [0.18, 0.65, 0]), mirror(side, [0.25, 0.05, 0.1]), 0.09, 0.08, paper),
  ]),
]

const stageHorse = () => [
  orb(0.6, paper, [0, 1.3, -0.1], [0.9, 0.95, 1.4], 1.1),
  limb([0, 1.45, 0.55], [0, 2.3, 1.0], 0.3, 0.2, paper, 1.1),
  orb(0.28, paper, [0, 2.45, 1.1], [0.9, 0.95, 1], 1.15),
  limb([0, 2.45, 1.15], [0, 2.05, 1.75], 0.22, 0.13, paperShade),
  ...eyes(curtain, 0.2, 2.52, 1.33, 0.12, 2.4),
  spike([0, 2.65, 1.05], [0, 3.35, 0.95], 0.13, gold, 1.5),
  ...[0.35, 0.55, 0.75, 0.95].map((z, index) => spike([0, 1.75 + index * 0.2, z], [0, 2.2 + index * 0.22, z - 0.45], 0.14, curtain, 1.3)),
  block([1.2, 0.12, 0.8], curtain, [0, 1.82, -0.15]),
  block([1.24, 0.06, 0.84], gold, [0, 1.73, -0.15], [0, 0, 0], 1.3),
  ...bothSides((side) => [
    spike(mirror(side, [0.14, 2.65, 1.05]), mirror(side, [0.26, 3.0, 1.0]), 0.08, paper),
    limb(mirror(side, [0.32, 1.05, 0.5]), mirror(side, [0.4, 0.55, 0.95]), 0.15, 0.1, paper),
    limb(mirror(side, [0.4, 0.55, 0.95]), mirror(side, [0.38, 0.05, 0.75]), 0.1, 0.09, ink),
    limb(mirror(side, [0.32, 1.05, -0.7]), mirror(side, [0.42, 0.05, -0.95]), 0.17, 0.09, ink),
  ]),
  limb([0, 1.5, -0.85], [0, 0.65, -1.6], 0.2, 0.04, curtain, 1.2),
]

const prompter = () => [
  part(arc(0.85, 0.2, Math.PI, 9), gold, { at: [0, 1.25, -0.15], glow: 1.3 }),
  part(tube(0.85, 0.95, 1.15, 8), curtainDark, { at: [0, 0.65, 0] }),
  orb(0.34, paper, [0, 1.7, 0.2], [1, 1, 1], 1.2),
  ...eyes(ink, 0.13, 1.76, 0.52, 0.12, 1),
  block([0.18, 0.2, 0.05], ink, [0, 1.55, 0.52]),
  part(cone(0.3, 0.75, 8), gold, { at: [0, 1.55, 0.95], turn: [-Math.PI / 2, 0, 0], glow: 1.5 }),
  ...ringOf(5, (angle) => spike([Math.sin(angle - 1.3) * 0.85, 1.25 + Math.abs(Math.cos(angle - 1.3)) * 0.85, -0.15], [Math.sin(angle - 1.3) * 1.25, 1.35 + Math.abs(Math.cos(angle - 1.3)) * 1.35, -0.3], 0.11, moon, 1.6)),
  ...bothSides((side) => [
    sheet([mirror(side, [0.65, 1.4, 0.55]), mirror(side, [1.25, 1.55, 0.6]), mirror(side, [1.3, 0.95, 0.75]), mirror(side, [0.7, 0.85, 0.7])], paper, 1.25),
    block([0.3, 0.05, 0.03], ink, mirror(side, [0.97, 1.25, 0.72])),
  ]),
]

const curtainBeast = () => [
  ...ringOf(9, (angle, index) => part(cone(0.55, 3.4 + (index % 3) * 0.25, 5), index % 2 ? curtain : curtainDark, { at: [Math.sin(angle) * 0.9, 1.75 + (index % 3) * 0.12, Math.cos(angle) * 0.9], glow: index % 2 ? 1.15 : 1 })),
  part(tube(1.5, 1.2, 0.35, 9), gold, { at: [0, 3.5, 0], glow: 1.3 }),
  ...ringOf(5, (angle) => orb(0.2, rose, [Math.sin(angle) * 1.45, 3.65, Math.cos(angle) * 1.45], [1, 1, 1], 1.5)),
  orb(0.75, ink, [0, 2.5, 1.15], [1.1, 1.2, 0.5]),
  ...eyes(moon, 0.3, 2.75, 1.56, 0.25, 3.6),
  ...[-0.4, -0.13, 0.13, 0.4].map((x) => spike([x, 2.25, 1.5], [x, 1.85, 1.6], 0.09, paper, 1.6)),
  ...bothSides((side) => [
    limb(mirror(side, [1.3, 2.7, 0.3]), mirror(side, [2.35, 1.5, 0.8]), 0.3, 0.42, curtain),
    orb(0.45, paper, mirror(side, [2.4, 1.3, 0.9]), [1, 0.9, 1], 1.2),
    limb(mirror(side, [0.9, 4.1, 0]), mirror(side, [1.1, 3.6, 0]), 0.05, 0.05, gold),
    spike(mirror(side, [0.5, 3.6, 0]), mirror(side, [1.3, 4.7, -0.1]), 0.24, gold, 1.3),
  ]),
]

export const lastWord = {
  swarmling: { build: loosePage, gait: { style: 'flutter', height: 0.35, elevation: 0.15 } },
  footman: { build: understudy, gait: { style: 'hop', height: 0.4 } },
  charger: { build: stageHorse, gait: { style: 'gallop', height: 0.75 } },
  shooter: { build: prompter, gait: { style: 'hop', height: 0.15 } },
  crusher: { build: curtainBeast, gait: { style: 'lumber', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
