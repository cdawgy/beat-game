import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const sulphur = '#f0dc20'
const flesh = '#e89880'
const bone = '#f4e8c4'
const boneShade = '#bca880'
const iron = '#8c98b0'
const bile = '#8ca020'
const gore = '#5a1c34'

const gutWorm = () => [
  ...[[-0.14, 0.2, -0.95], [0.1, 0.25, -0.6], [0.13, 0.3, -0.22], [-0.05, 0.42, 0.14], [-0.05, 0.62, 0.45]].map(([x, y, z], segment) => orb(0.16 + segment * 0.045, segment % 2 ? flesh : bone, [x, y, z])),
  part(arc(0.22, 0.07, Math.PI * 2, 8), gore, { at: [-0.05, 0.66, 0.74] }),
  orb(0.1, sulphur, [-0.05, 0.66, 0.74], [1, 1, 1], 2.6),
  ...ringOf(5, (angle) => spike([-0.05 + Math.sin(angle) * 0.22, 0.66 + Math.cos(angle) * 0.22, 0.74], [-0.05 + Math.sin(angle) * 0.14, 0.66 + Math.cos(angle) * 0.14, 1.02], 0.05, bone, 1.2)),
]

const halfEatenKnight = () => [
  limb([-0.24, 1, 0], [-0.3, 0.05, 0.1], 0.18, 0.13, iron),
  limb([0.24, 1, 0], [0.28, 0.5, 0], 0.16, 0.1, bone),
  limb([0.28, 0.5, 0], [0.3, 0.02, 0], 0.07, 0.06, bone),
  part(tube(0.45, 0.3, 0.85, 6), iron, { at: [0, 1.45, 0] }),
  ...[1.25, 1.45, 1.65].map((y) => block([0.4, 0.07, 0.12], bone, [0.22, y, 0.32])),
  orb(0.3, bone, [0, 2.15, 0.05]),
  part(tube(0.24, 0.36, 0.4, 7), iron, { at: [-0.04, 2.36, 0], turn: [0, 0, 0.22] }),
  spike([-0.1, 2.5, 0], [-0.45, 3, -0.2], 0.12, sulphur, 1.5),
  ...eyes(sulphur, 0.11, 2.14, 0.31, 0.09, 3),
  orb(0.3, iron, [-0.55, 1.8, 0]),
  limb([-0.55, 1.7, 0], [-0.8, 1.2, 0.35], 0.13, 0.11, iron),
  block([0.1, 1.5, 0.06], '#e0e8ff', [-0.85, 1.6, 0.75], [0.7, 0, 0.15], 1.3),
  limb([0.5, 1.75, 0], [0.75, 1.35, 0.2], 0.08, 0.05, bone),
  sheet([[0, 1.9, -0.35], [-0.6, 0.6, -0.6], [-0.15, 0.9, -0.7], [0.1, 0.4, -0.65], [0.55, 1.1, -0.55]], gore),
]

const ribHound = () => [
  limb([0, 1.2, -0.85], [0, 1.4, 0.55], 0.14, 0.17, boneShade),
  ...[-0.55, -0.15, 0.25].map((z) => part(arc(0.48, 0.07, Math.PI * 1.45, 9), bone, { at: [0, 0.98, z], turn: [0, 0, -Math.PI * 0.22] })),
  orb(0.3, sulphur, [0, 1.05, -0.1], [0.9, 0.9, 1.6], 1.7),
  orb(0.36, bone, [0, 1.55, 0.9], [0.95, 0.85, 1.1]),
  block([0.36, 0.14, 0.75], bone, [0, 1.52, 1.45]),
  block([0.3, 0.1, 0.62], boneShade, [0, 1.22, 1.35], [0.2, 0, 0]),
  ...eyes(sulphur, 0.19, 1.68, 1.25, 0.12, 3.2),
  ...bothSides((side) => [
    spike(mirror(side, [0.22, 1.75, 0.8]), mirror(side, [0.45, 2.4, 0.35]), 0.13, boneShade),
    spike(mirror(side, [0.13, 1.45, 1.75]), mirror(side, [0.13, 1.2, 1.78]), 0.06, bone, 1.2),
    ...[0.45, -0.75].flatMap((z) => [
      limb(mirror(side, [0.3, 1.15, z]), mirror(side, [0.55, 0.65, z - 0.25]), 0.11, 0.08, bone),
      limb(mirror(side, [0.55, 0.65, z - 0.25]), mirror(side, [0.5, 0.02, z + 0.1]), 0.08, 0.06, bone),
    ]),
  ]),
  limb([0, 1.2, -0.85], [0, 1.7, -1.6], 0.09, 0.03, bone),
]

const bileToad = () => [
  orb(0.8, bile, [0, 0.72, -0.1], [1.2, 0.8, 1.1]),
  orb(0.55, sulphur, [0, 0.62, 0.55], [1.15, 0.85, 0.75], 1.7),
  block([1.15, 0.1, 0.3], gore, [0, 1, 0.92]),
  ...bothSides((side) => [
    orb(0.27, bile, mirror(side, [0.42, 1.32, 0.45])),
    orb(0.15, sulphur, mirror(side, [0.44, 1.4, 0.68]), [1, 1, 1], 3),
    limb(mirror(side, [0.7, 0.7, -0.35]), mirror(side, [1.3, 0.75, 0.1]), 0.27, 0.18, bile),
    limb(mirror(side, [1.3, 0.75, 0.1]), mirror(side, [1.25, 0.05, -0.2]), 0.18, 0.11, bile),
    limb(mirror(side, [0.55, 0.55, 0.55]), mirror(side, [0.75, 0.05, 0.95]), 0.14, 0.1, bile),
  ]),
  ...[[-0.4, 1.3, -0.35, 0.18], [0.3, 1.36, -0.5, 0.22], [0.05, 1.42, -0.05, 0.15], [-0.1, 1.15, -0.8, 0.14]].map(([x, y, z, size]) => orb(size, sulphur, [x, y, z], [1, 1, 1], 1.5)),
]

const boneEater = () => [
  ...bothSides((side) => [
    part(tube(0.42, 0.55, 1.1, 7), gore, { at: mirror(side, [0.7, 0.55, 0]) }),
    limb(mirror(side, [1.15, 2.9, 0]), mirror(side, [2, 1.8, 0.5]), 0.4, 0.32, flesh),
    limb(mirror(side, [2, 1.8, 0.5]), mirror(side, [2.1, 0.8, 1.2]), 0.3, 0.42, flesh),
    ...[-0.25, 0.25].map((spread) => spike(mirror(side, [2.1 + spread, 0.75, 1.45]), mirror(side, [2.1 + spread * 1.6, 0.2, 2]), 0.15, bone)),
    spike(mirror(side, [0.7, 3.5, -0.4]), mirror(side, [1.6, 4.9, -0.8]), 0.22, bone),
    spike(mirror(side, [1.1, 3.2, -0.5]), mirror(side, [2.3, 3.9, -1.1]), 0.18, boneShade),
    orb(0.19, sulphur, mirror(side, [0.45, 3.65, 0.75]), [1, 1, 1], 3.2),
  ]),
  rock(1.35, flesh, [0, 2.3, -0.1], [1.1, 1.05, 0.95]),
  orb(0.95, gore, [0, 2.15, 0.75], [1.05, 0.95, 0.5]),
  orb(0.45, sulphur, [0, 2.15, 1.05], [1.2, 0.9, 0.5], 2.2),
  ...ringOf(10, (angle) => spike([Math.sin(angle) * 0.95, 2.15 + Math.cos(angle) * 0.85, 1.1], [Math.sin(angle) * 0.45, 2.15 + Math.cos(angle) * 0.4, 1.4], 0.11, bone, 1.2)),
  rock(0.55, flesh, [0, 3.55, 0.35]),
  band(0.7, 0.13, iron, [0, 3.2, 0.15]),
  limb([-0.9, 3.4, -0.6], [0.9, 3.7, -0.8], 0.13, 0.13, bone),
]

export const serpentsGut = {
  swarmling: { build: gutWorm, gait: { style: 'scuttle', height: 0.14 } },
  footman: { build: halfEatenKnight, gait: { style: 'lumber', height: 0.3 } },
  charger: { build: ribHound, gait: { style: 'gallop', height: 0.55 } },
  shooter: { build: bileToad, gait: { style: 'hop', height: 0.6 } },
  crusher: { build: boneEater, gait: { style: 'stomp', height: 0.45 } },
} satisfies Partial<Record<EnemyRole, Creature>>
