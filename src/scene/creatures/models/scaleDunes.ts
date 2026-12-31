import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const turquoise = '#14b8b0'
const deepTeal = '#0a5c66'
const saffron = '#ffb21e'
const cream = '#fff2d0'
const umber = '#5a3014'
const hide = '#a8642c'

const sandSkink = () => [
  orb(0.34, turquoise, [0, 0.34, 0], [0.9, 0.65, 1.7]),
  orb(0.27, turquoise, [0, 0.38, 0.62], [1.05, 0.7, 1.2]),
  ...[-0.3, 0, 0.3].map((z) => block([0.55, 0.08, 0.1], saffron, [0, 0.56, z], [0, 0, 0], 1.3)),
  ...eyes('#fff47a', 0.17, 0.48, 0.82, 0.12),
  limb([0, 0.34, -0.5], [0.22, 0.24, -1], 0.17, 0.09, deepTeal),
  limb([0.22, 0.24, -1], [-0.15, 0.3, -1.45], 0.09, 0.02, saffron),
  ...bothSides((side) => [0.34, -0.3].flatMap((z) => [
    limb(mirror(side, [0.2, 0.34, z]), mirror(side, [0.62, 0.3, z + 0.14]), 0.09, 0.07, deepTeal),
    limb(mirror(side, [0.62, 0.3, z + 0.14]), mirror(side, [0.7, 0.03, z + 0.28]), 0.07, 0.06, deepTeal),
  ])),
]

const duneNomad = () => [
  part(cone(0.66, 1.75, 7), deepTeal, { at: [0, 0.95, 0] }),
  band(0.42, 0.1, saffron, [0, 1, 0], 1.2),
  orb(0.36, turquoise, [0, 1.65, 0], [1.3, 0.8, 0.9]),
  orb(0.26, umber, [0, 2, 0.06]),
  orb(0.34, cream, [0, 2.2, -0.02], [1.1, 0.7, 1.1]),
  block([0.5, 0.2, 0.3], cream, [0, 1.88, 0.18]),
  ...eyes('#7ffff0', 0.1, 2.04, 0.3, 0.09),
  sheet([[0, 2.2, -0.3], [-0.5, 1.7, -0.55], [0, 0.6, -0.75], [0.5, 1.7, -0.55]], cream),
  limb([0.7, 0.1, 0.35], [0.7, 2.9, 0.35], 0.05, 0.05, umber),
  spike([0.7, 2.85, 0.35], [0.7, 3.5, 0.35], 0.15, cream, 1.4),
  ...bothSides((side) => [limb(mirror(side, [0.38, 1.6, 0]), mirror(side, [0.7, 1.25, 0.35]), 0.12, 0.1, turquoise)]),
]

const sandJackal = () => [
  orb(0.48, umber, [0, 1.15, -0.2], [0.75, 0.85, 1.7]),
  orb(0.42, saffron, [0, 1.3, 0.45], [0.85, 1, 0.8]),
  limb([0, 1.35, 0.55], [0, 1.85, 0.9], 0.24, 0.2, umber),
  orb(0.3, umber, [0, 1.95, 1], [1, 0.9, 1]),
  spike([0, 1.9, 1.1], [0, 1.78, 1.75], 0.17, saffron),
  ...eyes('#7ffff0', 0.15, 2.04, 1.24, 0.11, 3),
  band(0.27, 0.07, turquoise, [0, 1.6, 0.74], 1.4),
  ...bothSides((side) => [
    spike(mirror(side, [0.16, 2.1, 0.92]), mirror(side, [0.38, 2.95, 0.76]), 0.16, saffron),
    ...[0.45, -0.75].flatMap((z) => [
      limb(mirror(side, [0.26, 1.1, z]), mirror(side, [0.34, 0.55, z - 0.2]), 0.14, 0.09, umber),
      limb(mirror(side, [0.34, 0.55, z - 0.2]), mirror(side, [0.34, 0.02, z + 0.1]), 0.08, 0.07, cream),
    ]),
  ]),
  limb([0, 1.2, -0.95], [0, 1.75, -1.55], 0.12, 0.08, umber),
  spike([0, 1.7, -1.5], [0, 2.1, -1.8], 0.16, saffron),
]

const scorpion = () => [
  orb(0.55, deepTeal, [0, 0.55, 0.1], [1.15, 0.55, 1.25]),
  orb(0.34, turquoise, [0, 0.62, 0.62], [1.2, 0.7, 0.9]),
  ...eyes('#fff47a', 0.14, 0.78, 0.9, 0.11),
  ...[[0, 0.65, -0.5], [0, 1.05, -0.95], [0, 1.65, -1.05], [0, 2.15, -0.75], [0, 2.35, -0.25]].map(([x, y, z], step) => orb(0.3 - step * 0.025, step % 2 ? turquoise : deepTeal, [x, y, z])),
  orb(0.26, saffron, [0, 2.3, 0.2], [1, 1, 1], 1.8),
  spike([0, 2.3, 0.35], [0, 1.75, 0.8], 0.13, saffron, 2.4),
  ...bothSides((side) => [
    limb(mirror(side, [0.45, 0.6, 0.5]), mirror(side, [1.05, 0.75, 0.85]), 0.13, 0.11, turquoise),
    orb(0.27, turquoise, mirror(side, [1.12, 0.77, 1.02]), [0.9, 0.7, 1.2]),
    spike(mirror(side, [1.02, 0.8, 1.2]), mirror(side, [0.92, 0.8, 1.75]), 0.11, saffron),
    spike(mirror(side, [1.26, 0.8, 1.15]), mirror(side, [1.3, 0.8, 1.65]), 0.1, saffron),
    ...[-0.35, 0, 0.3].flatMap((z) => [
      limb(mirror(side, [0.5, 0.55, z]), mirror(side, [1, 0.75, z - 0.1]), 0.07, 0.06, deepTeal),
      limb(mirror(side, [1, 0.75, z - 0.1]), mirror(side, [1.25, 0.03, z - 0.15]), 0.06, 0.03, deepTeal),
    ]),
  ]),
]

const camelGiant = () => [
  rock(0.95, hide, [0, 2.25, -0.3], [1, 0.85, 1.35]),
  ...[-0.85, 0.15].map((z) => part(cone(0.55, 0.95, 6), umber, { at: [0, 3.3, z] })),
  block([1.75, 0.55, 0.75], turquoise, [0, 2.6, -0.35]),
  block([1.85, 0.12, 0.85], saffron, [0, 2.3, -0.35], [0, 0, 0], 1.2),
  limb([0, 2.3, 0.7], [0, 3.55, 1.5], 0.42, 0.28, hide),
  limb([0, 3.55, 1.5], [0, 4.45, 1.45], 0.28, 0.24, hide),
  orb(0.42, hide, [0, 4.6, 1.7], [0.9, 0.85, 1.35]),
  block([0.5, 0.25, 0.45], cream, [0, 4.45, 2.2]),
  ...eyes('#7ffff0', 0.25, 4.75, 2.1, 0.14, 3),
  band(0.34, 0.09, saffron, [0, 3.9, 1.48], 1.3),
  ...bothSides((side) => [
    spike(mirror(side, [0.25, 4.85, 1.55]), mirror(side, [0.55, 5.35, 1.3]), 0.13, umber),
    ...[0.55, -1.15].flatMap((z) => [
      limb(mirror(side, [0.6, 1.9, z]), mirror(side, [0.75, 1, z + 0.1]), 0.26, 0.19, hide),
      limb(mirror(side, [0.75, 1, z + 0.1]), mirror(side, [0.75, 0.2, z]), 0.18, 0.22, umber),
      rock(0.3, umber, mirror(side, [0.75, 0.2, z + 0.1]), [1.1, 0.7, 1.2]),
    ]),
    part(tube(0.34, 0.26, 0.75, 7), deepTeal, { at: mirror(side, [1.15, 2.15, -0.3]) }),
  ]),
  ...ringOf(4, (angle) => part(arc(0.14, 0.05, Math.PI * 2, 6), cream, { at: [Math.sin(angle) * 0.3, 3.05, 1.15 + Math.cos(angle) * 0.3], glow: 1.3 })),
]

export const scaleDunes = {
  swarmling: { build: sandSkink, gait: { style: 'scuttle', height: 0.14 } },
  footman: { build: duneNomad, gait: { style: 'hop', height: 0.45 } },
  charger: { build: sandJackal, gait: { style: 'gallop', height: 0.6 } },
  shooter: { build: scorpion, gait: { style: 'scuttle', height: 0.12 } },
  crusher: { build: camelGiant, gait: { style: 'lumber', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
