import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const ash = '#e4d8c0'
const soot = '#4a3c38'
const tabard = '#c8b48c'
const steel = '#a8b0c4'
const gold = '#ffc53a'
const pink = '#d8906c'
const timber = '#d8a45c'

const cinderHare = () => [
  orb(0.34, ash, [0, 0.42, -0.1], [0.9, 0.95, 1.25]),
  orb(0.24, ash, [0, 0.66, 0.32]),
  ...eyes(gold, 0.12, 0.72, 0.53, 0.09, 3),
  orb(0.17, gold, [0, 0.5, -0.55], [1, 1, 1], 2),
  ...bothSides((side) => [
    spike(mirror(side, [0.1, 0.8, 0.28]), mirror(side, [0.28, 1.55, 0]), 0.12, ash),
    spike(mirror(side, [0.26, 1.4, 0.05]), mirror(side, [0.32, 1.72, -0.07]), 0.07, soot),
    limb(mirror(side, [0.22, 0.45, -0.3]), mirror(side, [0.34, 0.08, 0]), 0.14, 0.09, soot),
    limb(mirror(side, [0.14, 0.4, 0.22]), mirror(side, [0.18, 0.05, 0.42]), 0.07, 0.06, soot),
  ]),
]

const deserter = () => [
  ...bothSides((side) => [
    block([0.2, 0.7, 0.24], soot, mirror(side, [0.2, 0.35, 0])),
    limb(mirror(side, [0.36, 1.5, 0]), mirror(side, [0.55, 0.95, 0.35]), 0.11, 0.09, tabard),
  ]),
  part(tube(0.3, 0.46, 0.95, 6), tabard, { at: [0, 1.18, 0] }),
  block([0.6, 0.12, 0.5], soot, [0, 0.95, 0]),
  orb(0.34, pink, [0, 1.92, 0.03]),
  part(tube(0.56, 0.56, 0.08, 8), steel, { at: [0, 2.12, 0] }),
  part(cone(0.34, 0.34, 8), steel, { at: [0, 2.3, 0] }),
  ...eyes(soot, 0.12, 1.94, 0.34, 0.09, 1),
  limb([0.55, 0.3, 0.45], [0.55, 2.7, 0.35], 0.05, 0.05, timber),
  sheet([[0.55, 2.65, 0.35], [1.3, 2.5, 0.2], [0.95, 2.25, 0.25], [1.25, 1.95, 0.2], [0.55, 2.05, 0.35]], gold, 1.2),
  rock(0.3, soot, [-0.1, 1.45, -0.45], [1, 1.2, 0.8]),
]

const warPig = () => [
  orb(0.72, pink, [0, 0.95, -0.15], [1, 0.95, 1.35]),
  block([1.2, 0.3, 1.1], steel, [0, 1.55, -0.25]),
  orb(0.48, pink, [0, 1.05, 0.95]),
  part(tube(0.22, 0.28, 0.4, 7), '#eab090', { at: [0, 0.92, 1.45], turn: [Math.PI / 2, 0, 0] }),
  ...eyes(gold, 0.2, 1.2, 1.36, 0.11, 3),
  ...[-0.5, 0, 0.5].map((z) => spike([0, 1.65, z - 0.2], [0, 2.2, z - 0.45], 0.14, gold, 1.3)),
  ...bothSides((side) => [
    spike(mirror(side, [0.22, 0.85, 1.35]), mirror(side, [0.55, 1.3, 1.6]), 0.11, ash, 1.2),
    spike(mirror(side, [0.3, 1.4, 0.9]), mirror(side, [0.65, 1.8, 0.75]), 0.16, soot),
    limb(mirror(side, [0.45, 0.75, 0.55]), mirror(side, [0.55, 0.08, 0.7]), 0.19, 0.13, soot),
    limb(mirror(side, [0.45, 0.75, -0.8]), mirror(side, [0.55, 0.08, -0.9]), 0.21, 0.13, soot),
  ]),
]

const crossbowman = () => [
  ...bothSides((side) => [
    block([0.2, 0.62, 0.26], soot, mirror(side, [0.22, 0.31, 0])),
    limb(mirror(side, [0.38, 1.4, 0]), mirror(side, [0.22, 1.2, 0.6]), 0.11, 0.09, steel),
  ]),
  part(tube(0.34, 0.5, 0.9, 6), '#6c8494', { at: [0, 1.08, 0] }),
  orb(0.33, pink, [0, 1.8, 0.02]),
  part(cone(0.42, 0.55, 6), steel, { at: [0, 2.2, 0] }),
  ...eyes(gold, 0.12, 1.8, 0.33, 0.09, 2.6),
  block([0.18, 0.2, 1.15], timber, [0, 1.3, 0.75]),
  limb([0, 1.34, 1.25], [-0.85, 1.34, 0.95], 0.08, 0.04, gold, 1.3),
  limb([0, 1.34, 1.25], [0.85, 1.34, 0.95], 0.08, 0.04, gold, 1.3),
  block([1.65, 0.03, 0.03], ash, [0, 1.34, 0.93]),
  spike([0, 1.45, 1.1], [0, 1.45, 1.75], 0.08, ash, 1.8),
  block([0.9, 1.3, 0.14], timber, [0, 1.15, -0.55], [0.1, 0, 0]),
  band(0.28, 0.06, gold, [0, 1.3, -0.65], 1.3),
]

const ramBearer = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.55, 1.5, 0]), mirror(side, [0.75, 0.15, 0]), 0.34, 0.32, soot),
    block([0.7, 0.3, 0.9], soot, mirror(side, [0.77, 0.15, 0.15])),
    rock(0.52, steel, mirror(side, [1.15, 2.95, 0])),
    limb(mirror(side, [1.15, 2.8, 0]), mirror(side, [1.3, 2, 0.6]), 0.26, 0.22, pink),
    spike(mirror(side, [1.3, 3.3, 0]), mirror(side, [1.85, 4, -0.2]), 0.22, ash),
  ]),
  part(tube(1.05, 0.7, 1.7, 7), tabard, { at: [0, 2.3, -0.1] }),
  block([1.5, 0.3, 1], soot, [0, 1.55, 0]),
  orb(0.45, pink, [0, 3.5, 0.1]),
  part(tube(0.4, 0.52, 0.4, 7), steel, { at: [0, 3.8, 0.1] }),
  ...eyes(gold, 0.17, 3.5, 0.52, 0.13, 3),
  limb([-1.9, 1.95, 0.9], [1.7, 1.95, 0.9], 0.42, 0.42, timber),
  orb(0.6, steel, [2.05, 1.95, 0.9], [1, 1, 1]),
  spike([2.4, 2.1, 0.9], [2.9, 2.65, 0.9], 0.2, gold, 1.4),
  spike([2.4, 1.8, 0.9], [2.9, 1.35, 0.9], 0.2, gold, 1.4),
  ...[-0.9, 0.2].map((x) => band(0.44, 0.07, gold, [x, 1.95, 0.9], 1.2)),
]

export const crateredMarch = {
  swarmling: { build: cinderHare, gait: { style: 'hop', height: 0.5 }, scale: 1.25 },
  footman: { build: deserter, gait: { style: 'hop', height: 0.4 } },
  charger: { build: warPig, gait: { style: 'gallop', height: 0.55 } },
  shooter: { build: crossbowman, gait: { style: 'hop', height: 0.2 } },
  crusher: { build: ramBearer, gait: { style: 'stomp', height: 0.4 } },
} satisfies Partial<Record<EnemyRole, Creature>>
