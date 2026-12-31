import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const tin = '#c2cbe0'
const tinShade = '#8e99bc'
const rust = '#d9823a'
const lime = '#b6e83a'
const teal = '#35c4cc'
const mustard = '#f0b030'
const violet = '#b492ff'
const iron = '#4a4a6e'
const skin = '#c98a62'
const pink = '#ff5fc4'

const tinRat = () => [
  rock(0.42, tin, [0, 0.42, -0.05], [0.9, 0.75, 1.3]),
  part(cone(0.3, 0.7, 5), tinShade, { at: [0, 0.4, 0.72], turn: [Math.PI / 2, 0, 0] }),
  orb(0.08, pink, [0, 0.4, 1.1], [1, 1, 1], 1.8),
  ...bothSides((side) => [
    part(tube(0.3, 0.3, 0.07, 7), rust, { at: mirror(side, [0.34, 0.82, 0.3]), turn: [1.05, 0, -side * 0.35] }),
    ...[-0.35, 0.3].map((z) => limb(mirror(side, [0.25, 0.3, z]), mirror(side, [0.48, 0.03, z + 0.12]), 0.08, 0.05, iron)),
  ]),
  ...eyes('#ffd0f0', 0.14, 0.6, 0.62, 0.11, 3),
  block([0.1, 0.12, 0.7], rust, [0, 0.74, -0.15]),
  limb([0, 0.45, -0.55], [0.35, 0.3, -1.05], 0.08, 0.06, mustard),
  limb([0.35, 0.3, -1.05], [0, 0.35, -1.55], 0.06, 0.045, mustard),
  limb([0, 0.35, -1.55], [-0.3, 0.55, -1.7], 0.045, 0.02, mustard),
]

const yardGuard = () => [
  ...bothSides((side) => [
    block([0.3, 0.6, 0.32], iron, mirror(side, [0.22, 0.3, 0])),
    block([0.34, 0.18, 0.46], tinShade, mirror(side, [0.22, 0.09, 0.07])),
  ]),
  part(tube(0.4, 0.46, 0.95, 7), lime, { at: [0, 1.08, -0.05] }),
  block([0.8, 0.1, 0.55], tin, [0, 1.15, -0.05]),
  orb(0.33, skin, [0, 1.82, 0]),
  part(tube(0.34, 0.38, 0.22, 7), violet, { at: [0, 2.13, -0.02] }),
  block([0.5, 0.06, 0.36], violet, [0, 2.05, 0.34]),
  orb(0.09, mustard, [0, 2.2, 0.34], [1, 1, 1], 1.6),
  ...eyes('#eaffb0', 0.13, 1.86, 0.3, 0.1),
  block([1.15, 1.2, 0.1], tin, [-0.28, 0.95, 0.62], [0, -0.12, 0]),
  ...[-0.66, -0.42, -0.18, 0.06].map((x) => block([0.1, 1.2, 0.08], tinShade, [x, 0.95, 0.7 + (x + 0.28) * 0.12], [0, -0.12, 0])),
  block([0.5, 0.1, 0.06], pink, [-0.28, 1.2, 0.76], [0, -0.12, 0.3], 1.7),
  limb([0.42, 1.45, 0], [0.75, 1.05, 0.3], 0.13, 0.11, lime),
  orb(0.13, skin, [0.76, 1.05, 0.32]),
  limb([0.76, 1, 0.2], [0.95, 1.75, 0.95], 0.09, 0.11, rust),
]

const drumRoller = () => [
  part(tube(0.72, 0.72, 2.2, 10), violet, { at: [0, 0.74, 0.95], turn: [0, 0, Math.PI / 2] }),
  ...[-1.05, -0.4, 0.4, 1.05].map((x) => part(tube(0.79, 0.79, 0.14, 10), tin, { at: [x, 0.74, 0.95], turn: [0, 0, Math.PI / 2] })),
  ...[-0.72, 0, 0.72].flatMap((x) => ringOf(5, (angle) => spike([x, 0.74 + Math.cos(angle) * 0.66, 0.95 + Math.sin(angle) * 0.66], [x, 0.74 + Math.cos(angle) * 1.08, 0.95 + Math.sin(angle) * 1.08], 0.13, lime, 1.2))),
  ...bothSides((side) => [
    part(cone(0.2, 0.55, 5), tin, { at: mirror(side, [1.35, 0.74, 0.95]), turn: [0, 0, -side * Math.PI / 2] }),
    limb(mirror(side, [0.35, 1.2, -0.35]), mirror(side, [0.7, 1.35, 0.6]), 0.16, 0.13, skin),
    limb(mirror(side, [0.25, 0.85, -1.3]), mirror(side, [0.4, 0.45, -1.05]), 0.19, 0.15, iron),
    limb(mirror(side, [0.4, 0.45, -1.05]), mirror(side, [0.35, 0.06, -1.7]), 0.15, 0.12, iron),
    block([0.3, 0.16, 0.45], tinShade, mirror(side, [0.35, 0.1, -1.7])),
  ]),
  part(tube(0.3, 0.46, 1.15, 6), mustard, { at: [0, 1.05, -0.8], turn: [1.15, 0, 0] }),
  orb(0.34, skin, [0, 1.42, -0.15]),
  part(tube(0.24, 0.4, 0.28, 7), rust, { at: [0, 1.72, -0.18] }),
  ...eyes('#eaffb0', 0.14, 1.5, 0.15, 0.12),
  spike([0, 1.3, -1], [0, 1.95, -1.7], 0.18, tin),
]

const bottleSlinger = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.16, 1.05, -0.05]), mirror(side, [0.4, 0.55, 0.1]), 0.09, 0.07, iron),
    limb(mirror(side, [0.4, 0.55, 0.1]), mirror(side, [0.35, 0.05, -0.05]), 0.07, 0.06, iron),
    block([0.22, 0.1, 0.4], mustard, mirror(side, [0.35, 0.05, 0.08])),
  ]),
  part(tube(0.2, 0.3, 0.85, 6), violet, { at: [0, 1.45, 0] }),
  orb(0.28, skin, [0, 2.1, 0.08]),
  spike([0, 2.25, 0], [0, 2.75, -0.55], 0.22, pink, 1.2, 5),
  ...eyes('#d8ffa0', 0.12, 2.14, 0.33, 0.1),
  block([0.7, 0.55, 0.45], rust, [0, 1.5, -0.45]),
  ...[-0.22, 0, 0.22].map((x) => part(tube(0.05, 0.1, 0.4, 5), lime, { at: [x, 1.95, -0.48], glow: 1.5 })),
  limb([-0.2, 1.7, 0], [-0.75, 1.35, 0.35], 0.09, 0.07, skin),
  limb([0.2, 1.7, 0], [0.95, 2.05, 0], 0.09, 0.07, skin),
  limb([0.95, 2.05, 0], [1.6, 2.35, 0.5], 0.04, 0.04, tin, 1, 3),
  part(arc(0.55, 0.05, Math.PI * 1.6, 10), tin, { at: [1.6, 2.35, 0.5], turn: [Math.PI / 2, 0, 0], glow: 1.3 }),
  part(tube(0.18, 0.22, 0.5, 6), lime, { at: [2.12, 2.35, 0.5], turn: [Math.PI / 2, 0, 0], glow: 2 }),
  part(tube(0.08, 0.08, 0.3, 5), tin, { at: [2.12, 2.35, 0.9], turn: [Math.PI / 2, 0, 0] }),
]

const scrapGolem = () => [
  ...bothSides((side) => [
    part(tube(0.55, 0.62, 1.3, 8), iron, { at: mirror(side, [0.75, 0.65, -0.1]) }),
    band(0.62, 0.12, rust, mirror(side, [0.75, 0.3, -0.1])),
  ]),
  block([2.5, 1.7, 1.6], tinShade, [0, 2.15, -0.1], [0.1, 0, 0]),
  block([1.9, 1.1, 0.2], mustard, [0, 2.3, 0.78], [0.1, 0, 0]),
  part(arc(0.42, 0.14, Math.PI * 2, 10), pink, { at: [0, 2.3, 0.92], glow: 2.4 }),
  block([1.1, 0.75, 0.9], tin, [0, 3.4, 0.5], [0, 0.1, 0]),
  block([0.8, 0.14, 0.1], lime, [0, 3.45, 0.98], [0, 0.1, 0], 2.8),
  block([2.6, 0.14, 1.7], tin, [-0.85, 3.3, -0.35], [0, 0, 0.3]),
  ...[-1.7, -1.3, -0.9, -0.5].map((x) => block([0.14, 0.14, 1.7], tinShade, [x, 3.4 + (x + 0.85) * 0.3, -0.35], [0, 0, 0.3])),
  limb([-1.3, 2.7, 0], [-2.2, 1.7, 0.5], 0.3, 0.3, iron),
  part(tube(0.78, 0.78, 1.5, 9), teal, { at: [-2.45, 1.25, 0.9], turn: [Math.PI / 2, 0, 0] }),
  ...[0.4, 1.4].map((z) => part(tube(0.85, 0.85, 0.16, 9), mustard, { at: [-2.45, 1.25, z], turn: [Math.PI / 2, 0, 0] })),
  limb([1.3, 2.7, 0], [2.1, 2, 0.4], 0.3, 0.3, iron),
  block([1.3, 1.5, 1.2], violet, [2.35, 1.45, 0.75]),
  part(tube(0.62, 0.3, 0.3, 9), iron, { at: [2.35, 1.45, 1.45], turn: [Math.PI / 2, 0, 0] }),
  part(tube(0.22, 0.22, 0.12, 8), lime, { at: [2.35, 1.45, 1.62], turn: [Math.PI / 2, 0, 0], glow: 2.2 }),
  ...[-0.6, 0.1, 0.7].map((x, index) => limb([x, 2.9, -0.85], [x * 1.3, 4.1 + (index % 2) * 0.4, -1.25], 0.14, 0.12, rust)),
  ...[-0.6, 0.1, 0.7].map((x, index) => orb(0.18, lime, [x * 1.3, 4.2 + (index % 2) * 0.4, -1.25], [1, 1, 1], 2)),
]

const magpieWing = (side: number) => [
  ...[[1.95, 0.35], [1.8, 0.02], [1.55, -0.3], [1.2, -0.55]].map(([x, z], index) =>
    sheet([mirror(side, [0.2, 1.02, 0.3 - index * 0.18]), mirror(side, [x, 1.12 - index * 0.03, z + 0.12]), mirror(side, [x - 0.08, 1.12 - index * 0.03, z - 0.18]), mirror(side, [0.2, 0.98, 0.05 - index * 0.18])], index % 2 ? tinShade : tin),
  ),
  limb(mirror(side, [0.2, 1.05, 0.3]), mirror(side, [1.95, 1.14, 0.45]), 0.09, 0.04, violet),
]

const zincMagpie = () => [
  orb(0.34, iron, [0, 0.98, -0.02], [0.95, 0.9, 1.45]),
  orb(0.2, tin, [0, 0.86, 0.1], [1, 0.8, 1.6]),
  orb(0.27, violet, [0, 1.2, 0.5]),
  spike([0, 1.18, 0.66], [0, 1.08, 1.18], 0.11, mustard),
  ...eyes(pink, 0.14, 1.3, 0.69, 0.11, 3),
  ...bothSides((side) => [...magpieWing(side), spike(mirror(side, [0.1, 1, -0.45]), mirror(side, [0.34, 1, -1.65]), 0.13, teal)]),
  spike([0, 1.02, -0.45], [0, 1.02, -1.9], 0.11, tin),
  ...ringOf(3, (_, index) => spike([0, 1.38, 0.45 - index * 0.14], [0, 1.68 - index * 0.05, 0.32 - index * 0.2], 0.07, lime, 1.4)),
]

export const zincYard = {
  swarmling: { build: tinRat, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: yardGuard, gait: { style: 'hop', height: 0.6 } },
  charger: { build: drumRoller, gait: { style: 'gallop', height: 0.25 } },
  shooter: { build: bottleSlinger, gait: { style: 'hop', height: 0.4 } },
  crusher: { build: scrapGolem, gait: { style: 'lumber', height: 0.35 } },
  drifter: { build: zincMagpie, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.3, floor: 0.6, strength: 1.1 } },
} satisfies Partial<Record<EnemyRole, Creature>>
