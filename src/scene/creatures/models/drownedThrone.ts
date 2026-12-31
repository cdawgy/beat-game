import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const glass = '#d8fff4'
const acid = '#b4ff30'
const gold = '#ffd24a'
const goldDeep = '#c08a20'
const guardBlue = '#5a6ae0'
const guardDeep = '#2e3490'
const shark = '#c0cce0'
const sharkBelly = '#ffffff'
const urchin = '#a858e8'
const urchinDeep = '#5a2a90'
const whale = '#6a90d8'
const whaleBelly = '#d8e8ff'
const vestment = '#f4f0d8'

const glassShrimp = () => [
  ...[0, 1, 2, 3].map((index) => orb(0.25 - index * 0.04, glass, [0, 0.62 + Math.sin(index * 0.9) * 0.22, 0.25 - index * 0.27], [0.85, 1, 1], 1.35)),
  orb(0.1, acid, [0, 0.68, 0.15], [1, 1, 1.6], 3),
  ...eyes(acid, 0.14, 0.76, 0.46, 0.11, 3),
  spike([0, 0.72, 0.4], [0, 1, 0.95], 0.09, glass, 1.3),
  ...bothSides((side) => [
    limb(mirror(side, [0.08, 0.75, 0.4]), mirror(side, [0.55, 1.25, -0.45]), 0.02, 0.01, acid, 2),
    ...[0.2, -0.05, -0.3].map((z) => limb(mirror(side, [0.12, 0.55, z]), mirror(side, [0.3, 0.03, z + 0.1]), 0.04, 0.02, glass, 1.2)),
    sheet([mirror(side, [0, 0.7, -0.6]), mirror(side, [0.4, 0.45, -0.95]), mirror(side, [0.05, 0.35, -0.9])], glass, 1.2),
  ]),
]

const palaceGuard = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.24, 1.05, 0]), mirror(side, [0.3, 0.1, 0.05]), 0.19, 0.15, guardDeep),
    block([0.32, 0.18, 0.45], gold, mirror(side, [0.3, 0.09, 0.14])),
    orb(0.3, gold, mirror(side, [0.55, 2.02, 0]), [1, 0.75, 1]),
    limb(mirror(side, [0.55, 1.95, 0]), mirror(side, [0.82, 1.35, 0.35]), 0.15, 0.12, guardBlue),
  ]),
  part(tube(0.52, 0.34, 1.05, 6), guardBlue, { at: [0, 1.55, 0] }),
  part(tube(0.36, 0.5, 0.45, 6), guardDeep, { at: [0, 0.95, 0] }),
  orb(0.14, acid, [0, 1.75, 0.46], [1, 1, 0.6], 2.6),
  part(tube(0.28, 0.33, 0.45, 6), gold, { at: [0, 2.45, 0.02] }),
  block([0.4, 0.09, 0.1], acid, [0, 2.45, 0.32], [0, 0, 0], 3.2),
  sheet([[0, 2.6, 0.2], [0, 3.25, 0.05], [0, 3.1, -0.55], [0, 2.55, -0.35]], acid, 1.4),
  limb([0.86, 0.05, 0.4], [0.86, 3.35, 0.4], 0.06, 0.06, goldDeep),
  ...[-0.22, 0, 0.22].map((x) => spike([0.86 + x, 3.3, 0.4], [0.86 + x * 1.2, x ? 3.85 : 4.05, 0.4], 0.09, glass, 1.6)),
  part(tube(0.62, 0.62, 0.14, 8), guardDeep, { at: [-0.82, 1.35, 0.55], turn: [Math.PI / 2, 0, -0.2] }),
  part(arc(0.55, 0.08, Math.PI * 2, 8), gold, { at: [-0.84, 1.35, 0.64] }),
]

const sharkPage = () => [
  orb(0.65, shark, [0, 1.3, -0.1], [0.9, 0.9, 1.7]),
  orb(0.5, sharkBelly, [0, 1.05, 0.15], [0.85, 0.7, 1.6]),
  spike([0, 1.45, 0.65], [0, 1.45, 1.8], 0.48, shark),
  ...[-0.26, -0.09, 0.09, 0.26].map((x) => spike([x, 1.05, 1.15], [x, 0.82, 1.2], 0.07, '#ffffff', 1.2)),
  ...eyes(acid, 0.42, 1.55, 0.95, 0.16, 3),
  sheet([[0, 1.75, 0.3], [0, 2.85, -0.55], [0, 1.75, -0.65]], shark, 1.1),
  sheet([[0, 1.3, -1.1], [0, 2.3, -2.1], [0, 1.35, -1.65], [0, 0.6, -1.95]], shark, 1.1),
  ...bothSides((side) => [
    sheet([mirror(side, [0.45, 1.15, 0.4]), mirror(side, [1.55, 0.55, -0.35]), mirror(side, [0.5, 0.95, -0.25])], shark),
    limb(mirror(side, [0.3, 0.8, -0.2]), mirror(side, [0.45, 0.05, 0]), 0.13, 0.1, guardDeep),
  ]),
  band(0.62, 0.11, gold, [0, 1.3, 0.35], 1.1),
  part(tube(0.3, 0.34, 0.2, 6), acid, { at: [0, 2.02, 0.45], glow: 1.6 }),
]

const urchinArcher = () => [
  orb(0.55, urchin, [0, 1.35, -0.1]),
  ...ringOf(10, (angle) => spike([Math.sin(angle) * 0.35, 1.35 + Math.cos(angle) * 0.35, -0.2], [Math.sin(angle) * 1.25, 1.35 + Math.cos(angle) * 1.25, -0.4], 0.1, urchinDeep)),
  ...ringOf(6, (angle) => spike([Math.sin(angle) * 0.2, 1.35 + Math.cos(angle) * 0.2, -0.45], [Math.sin(angle) * 0.7, 1.35 + Math.cos(angle) * 0.7, -1.15], 0.09, acid, 1.5)),
  ...eyes(acid, 0.18, 1.48, 0.42, 0.15, 3.2),
  part(arc(0.95, 0.07, Math.PI, 8), gold, { at: [0, 1.15, 0.75], turn: [Math.PI / 2, 0, 0], glow: 1.2 }),
  block([1.9, 0.03, 0.03], glass, [0, 1.15, 0.75]),
  limb([0, 1.15, 0.6], [0, 1.15, 2], 0.04, 0.04, glass),
  spike([0, 1.15, 1.95], [0, 1.15, 2.4], 0.14, acid, 2.8),
  ...bothSides((side) => [
    limb(mirror(side, [0.2, 0.95, -0.1]), mirror(side, [0.45, 0.05, 0]), 0.13, 0.09, urchinDeep),
    limb(mirror(side, [0.4, 1.2, 0.15]), mirror(side, [0.3, 1.15, 0.85]), 0.1, 0.08, urchin),
  ]),
]

const whalePriest = () => [
  part(cone(1.55, 2.6, 8), vestment, { at: [0, 1.3, 0] }),
  part(tube(1.57, 1.57, 0.2, 8), gold, { at: [0, 0.14, 0] }),
  orb(1.15, whale, [0, 2.95, 0.1], [1.05, 1, 1]),
  orb(0.95, whaleBelly, [0, 2.65, 0.45], [1, 0.75, 0.9]),
  block([1.35, 0.09, 0.2], '#1c2450', [0, 2.75, 1.3]),
  ...eyes(acid, 0.85, 3.15, 0.85, 0.2, 3.4),
  part(cone(0.85, 1.6, 4), vestment, { at: [0, 4.6, -0.05], turn: [0, Math.PI / 4, 0] }),
  block([0.2, 1.05, 0.12], gold, [0, 4.45, 0.52], [-0.42, 0, 0]),
  orb(0.2, acid, [0, 4.35, 0.68], [1, 1, 0.7], 2.8),
  ...bothSides((side) => [
    sheet([mirror(side, [0.95, 3, 0]), mirror(side, [2.45, 1.6, 0.5]), mirror(side, [2, 1.3, 0.35]), mirror(side, [0.9, 2.2, 0])], whale),
    block([0.28, 2.3, 0.12], guardBlue, mirror(side, [0.5, 1.6, 1.02]), [-0.3, 0, side * 0.1]),
  ]),
  limb([2.3, 0.05, 0.7], [2.3, 4.6, 0.7], 0.11, 0.11, goldDeep),
  part(arc(0.55, 0.13, Math.PI * 1.6, 10), gold, { at: [2.3, 5.1, 0.7], turn: [0, 0, -0.9], glow: 1.3 }),
  orb(0.26, acid, [2.3, 5.1, 0.7], [1, 1, 1], 3),
  sheet([[0, 3.6, -0.8], [-0.9, 2.6, -1.5], [0, 1.6, -1.9], [0.9, 2.6, -1.5]], guardDeep),
]

export const drownedThrone = {
  swarmling: { build: glassShrimp, gait: { style: 'scuttle', height: 0.25 } },
  footman: { build: palaceGuard, gait: { style: 'hop', height: 0.3 } },
  charger: { build: sharkPage, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: urchinArcher, gait: { style: 'hop', height: 0.25 } },
  crusher: { build: whalePriest, gait: { style: 'lumber', height: 0.25 }, scale: 0.92 },
} satisfies Partial<Record<EnemyRole, Creature>>
