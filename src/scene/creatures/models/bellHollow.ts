import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const bronze = '#d8943c'
const brass = '#ffc45a'
const verdigris = '#5fc8a8'
const slate = '#6b7890'
const slateDark = '#3c4458'
const orange = '#ff8a24'
const hide = '#eadfc8'
const leather = '#8a5a3a'
const rope = '#c8a870'

const clapperBat = () => [
  part(cone(0.34, 0.5, 8), bronze, { at: [0, 1.25, 0], glow: 1.15 }),
  band(0.34, 0.06, brass, [0, 1.0, 0], 1.3),
  orb(0.13, orange, [0, 0.88, 0], [1, 1, 1], 2.4),
  ...eyes('#fff27a', 0.12, 1.25, 0.3, 0.1, 3),
  ...bothSides((side) => [
    spike(mirror(side, [0.12, 1.45, 0]), mirror(side, [0.3, 1.9, -0.05]), 0.09, slateDark),
    sheet([mirror(side, [0.25, 1.35, 0]), mirror(side, [0.8, 1.85, -0.1]), mirror(side, [1.45, 1.6, -0.2]), mirror(side, [1.15, 1.35, -0.15]), mirror(side, [1.25, 0.95, -0.2]), mirror(side, [0.8, 1.15, -0.15]), mirror(side, [0.65, 0.8, -0.1]), mirror(side, [0.25, 1.1, 0])], orange, 1.1),
    limb(mirror(side, [0.25, 1.35, 0]), mirror(side, [1.45, 1.6, -0.2]), 0.06, 0.03, slateDark),
  ]),
]

const quarryHand = () => [
  part(tube(0.4, 0.34, 0.85, 6), leather, { at: [0, 1.45, 0] }),
  band(0.38, 0.08, orange, [0, 1.15, 0], 1.3),
  orb(0.3, hide, [0, 2.15, 0.02], [1, 1, 1], 1.05),
  part(cone(0.46, 0.4, 8), orange, { at: [0, 2.5, 0], glow: 1.3 }),
  orb(0.11, '#fff8c0', [0, 2.45, 0.42], [1, 1, 1], 3.2),
  ...eyes(slateDark, 0.11, 2.16, 0.29, 0.09, 1),
  limb([0.75, 0.9, 0.5], [0.75, 2.7, 0.2], 0.07, 0.07, rope),
  spike([0.75, 2.65, 0.2], [0.75, 2.55, 1.1], 0.16, slate, 1.3),
  spike([0.75, 2.65, 0.2], [0.75, 2.45, -0.5], 0.13, slate, 1.3),
  ...bothSides((side) => [
    limb(mirror(side, [0.42, 1.75, 0]), mirror(side, [0.75, 1.35, 0.35]), 0.16, 0.13, hide),
    limb(mirror(side, [0.2, 1.05, 0]), mirror(side, [0.3, 0.1, 0.05]), 0.2, 0.15, slateDark),
    block([0.34, 0.2, 0.5], leather, mirror(side, [0.3, 0.1, 0.12])),
  ]),
]

const bellGoat = () => [
  orb(0.55, hide, [0, 1.15, -0.1], [0.9, 0.95, 1.35]),
  limb([0, 1.3, 0.5], [0, 1.9, 0.95], 0.24, 0.18, hide),
  orb(0.3, hide, [0, 2.0, 1.05], [0.9, 0.9, 1], 1.05),
  spike([0, 1.95, 1.2], [0, 1.7, 1.75], 0.19, hide),
  spike([0, 1.75, 1.3], [0, 1.15, 1.25], 0.1, slate),
  ...eyes(orange, 0.17, 2.1, 1.3, 0.11, 3.4),
  part(cone(0.3, 0.42, 8), brass, { at: [0, 1.15, 0.95], glow: 1.5 }),
  orb(0.1, slateDark, [0, 0.88, 0.95]),
  ...bothSides((side) => [
    part(arc(0.55, 0.11, Math.PI * 1.2, 8), slate, { at: mirror(side, [0.3, 2.3, 0.6]), turn: [0, Math.PI / 2, 0.1] }),
    spike(mirror(side, [0.3, 1.95, 0.1]), mirror(side, [0.45, 1.6, -0.15]), 0.12, slate),
    limb(mirror(side, [0.32, 0.9, 0.45]), mirror(side, [0.38, 0.05, 0.6]), 0.13, 0.08, leather),
    limb(mirror(side, [0.32, 0.9, -0.65]), mirror(side, [0.4, 0.05, -0.8]), 0.14, 0.08, leather),
  ]),
  spike([0, 1.3, -0.8], [0, 1.85, -1.25], 0.14, orange, 1.2),
]

const bellRinger = () => [
  part(cone(0.6, 1.5, 6), slate, { at: [0, 0.85, 0] }),
  part(tube(0.3, 0.42, 0.5, 6), slateDark, { at: [0, 1.7, 0] }),
  part(cone(0.4, 0.8, 6), orange, { at: [0, 2.45, -0.05], glow: 1.15 }),
  orb(0.22, slateDark, [0, 2.2, 0.12]),
  ...eyes('#fff27a', 0.09, 2.23, 0.33, 0.08, 3.4),
  limb([0, 0.4, -0.45], [0, 3.6, -0.45], 0.07, 0.07, rope),
  block([1.9, 0.1, 0.1], leather, [0, 3.55, -0.45]),
  ...[-0.8, 0.8].flatMap((x) => [
    part(cone(0.36, 0.55, 8), brass, { at: [x, 3.05, -0.45], glow: 1.3 }),
    band(0.36, 0.05, bronze, [x, 2.8, -0.45], 1.3),
    orb(0.09, orange, [x, 2.7, -0.45], [1, 1, 1], 2.2),
  ]),
  ...bothSides((side) => [limb(mirror(side, [0.32, 1.85, 0]), mirror(side, [0.8, 2.5, 0.2]), 0.11, 0.08, slate)]),
  part(cone(0.3, 0.45, 8), bronze, { at: [0.8, 2.3, 0.45], turn: [-0.5, 0, 0], glow: 1.4 }),
]

const craneGolem = () => [
  rock(0.95, slate, [0, 1.75, 0], [1.15, 1, 1]),
  block([1.5, 0.3, 1.2], orange, [0, 2.6, 0], [0, 0, 0], 1.15),
  rock(0.42, slateDark, [0, 3.0, 0.45]),
  ...eyes('#fff27a', 0.16, 3.05, 0.86, 0.15, 3.4),
  limb([-0.6, 2.6, -0.4], [-0.6, 5.0, -0.5], 0.2, 0.16, orange, 1.2),
  limb([-0.6, 5.0, -0.5], [1.7, 4.5, 1.2], 0.17, 0.13, orange, 1.2),
  limb([-0.6, 2.8, -1.1], [-0.6, 5.0, -0.5], 0.08, 0.08, rope),
  rock(0.55, slateDark, [-0.6, 2.7, -1.2]),
  limb([1.7, 4.5, 1.2], [1.7, 2.8, 1.2], 0.05, 0.05, rope),
  part(arc(0.3, 0.09, Math.PI * 1.4, 8), brass, { at: [1.7, 2.45, 1.2], turn: [0, 0, 2.6], glow: 1.5 }),
  orb(0.22, brass, [-0.6, 5.05, -0.5], [1, 1, 1], 1.8),
  ...bothSides((side) => [
    limb(mirror(side, [0.95, 2.1, 0]), mirror(side, [1.55, 1.2, 0.5]), 0.3, 0.26, slateDark),
    rock(0.45, slate, mirror(side, [1.6, 0.85, 0.7])),
    limb(mirror(side, [0.55, 1.2, 0]), mirror(side, [0.9, 0.15, 0]), 0.36, 0.3, slateDark),
    block([0.75, 0.3, 1.0], slate, mirror(side, [0.95, 0.15, 0.1])),
  ]),
  ...ringOf(3, (_, index) => band(0.5, 0.05, verdigris, [0, 1.3 + index * 0.45, 0.62], 1.4)),
]

export const bellHollow = {
  swarmling: { build: clapperBat, gait: { style: 'flutter', height: 0.25, elevation: 0.3 } },
  footman: { build: quarryHand, gait: { style: 'hop', height: 0.45 } },
  charger: { build: bellGoat, gait: { style: 'gallop', height: 0.7 } },
  shooter: { build: bellRinger, gait: { style: 'hop', height: 0.2 } },
  crusher: { build: craneGolem, gait: { style: 'stomp', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
