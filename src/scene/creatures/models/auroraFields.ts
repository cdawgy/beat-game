import { bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const glass = '#a8bce0'
const glassShade = '#6880bc'
const night = '#3c3c80'
const leopard = '#c0bccc'
const spot = '#4c3c6c'
const wool = '#8670a0'
const woolDark = '#5c4a7c'
const tusk = '#c8cce0'
const mint = '#7affb0'
const violet = '#c08aff'

const frostMoth = () => [
  limb([0, 0.55, -0.35], [0, 0.6, 0.2], 0.08, 0.11, night),
  orb(0.14, glassShade, [0, 0.64, 0.3]),
  ...eyes(mint, 0.08, 0.68, 0.4, 0.07, 2.4),
  ...bothSides((side) => [
    sheet([mirror(side, [0.08, 0.6, 0.1]), mirror(side, [0.45, 0.85, 0.5]), mirror(side, [0.85, 0.75, 0.2]), mirror(side, [0.55, 0.6, -0.05])], glass),
    sheet([mirror(side, [0.08, 0.58, -0.05]), mirror(side, [0.55, 0.65, -0.15]), mirror(side, [0.6, 0.55, -0.55]), mirror(side, [0.2, 0.55, -0.4])], violet),
    spike(mirror(side, [0.06, 0.7, 0.38]), mirror(side, [0.28, 0.98, 0.7]), 0.035, mint, 1.6),
  ]),
  spike([0, 0.55, -0.32], [0, 0.46, -0.68], 0.07, violet, 1.3),
  ...bothSides((side) => [
    limb(mirror(side, [0.07, 0.54, 0.1]), mirror(side, [0.2, 0.3, 0.2]), 0.03, 0.02, glassShade),
    orb(0.06, mint, mirror(side, [0.62, 0.74, 0.2]), [1, 0.5, 1], 1.8),
  ]),
]

const glassSkater = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.15, 0.95, 0]), mirror(side, [0.3, 0.2, side * 0.2]), 0.11, 0.07, night),
    block([0.05, 0.08, 0.75], mint, mirror(side, [0.31, 0.06, side * 0.2]), [0, 0, 0], 1.6),
    limb(mirror(side, [0.28, 1.65, 0]), mirror(side, [0.85, 1.45 + side * 0.25, -side * 0.15]), 0.09, 0.06, glassShade),
    orb(0.09, glass, mirror(side, [0.88, 1.45 + side * 0.26, -side * 0.16])),
  ]),
  part(tube(0.3, 0.17, 0.75, 6), glass, { at: [0, 1.38, 0] }),
  part(tube(0.17, 0.62, 0.32, 8), violet, { at: [0, 1, 0] }),
  orb(0.24, glass, [0, 2.02, 0.02]),
  ...eyes(night, 0.09, 2.05, 0.23, 0.08, 1),
  spike([0, 2.18, -0.02], [0, 2.5, -0.55], 0.17, violet),
  block([0.14, 0.2, 0.08], mint, [0, 1.48, 0.27], [0, 0, Math.PI / 4], 2.2),
  sheet([[0, 1.75, -0.2], [-0.35, 1.55, -0.7], [-0.15, 1.6, -1.15], [0.1, 1.75, -0.7]], mint, 1.3),
]

const snowLeopard = () => [
  rock(0.42, leopard, [0, 0.82, 0.35], [0.95, 0.9, 1.3]),
  rock(0.37, leopard, [0, 0.8, -0.4], [0.95, 0.9, 1.45]),
  rock(0.32, leopard, [0, 1.02, 1.02]),
  block([0.3, 0.2, 0.22], tusk, [0, 0.9, 1.3]),
  ...eyes(mint, 0.14, 1.09, 1.31, 0.11, 2.6),
  ...[[0.18, 1.19, 0.45], [-0.2, 1.18, 0.1], [0.14, 1.12, -0.3], [-0.12, 1.12, -0.65], [0.3, 1, -0.05], [-0.34, 0.95, 0.45], [0.32, 0.96, -0.55]].map(([x, y, z]) => rock(0.11, spot, [x, y, z], [1, 0.45, 1])),
  ...bothSides((side) => [
    orb(0.11, spot, mirror(side, [0.22, 1.3, 0.93])),
    limb(mirror(side, [0.3, 0.75, 0.6]), mirror(side, [0.36, 0.08, 0.95]), 0.15, 0.1, leopard),
    limb(mirror(side, [0.3, 0.75, -0.75]), mirror(side, [0.36, 0.08, -1.05]), 0.17, 0.1, leopard),
    block([0.24, 0.12, 0.3], glassShade, mirror(side, [0.36, 0.07, 1.02])),
    block([0.24, 0.12, 0.3], glassShade, mirror(side, [0.36, 0.07, -0.98])),
  ]),
  limb([0, 0.85, -0.85], [0, 0.6, -1.65], 0.15, 0.14, leopard),
  limb([0, 0.6, -1.65], [0.25, 0.9, -2.2], 0.14, 0.13, leopard),
  orb(0.17, spot, [0.27, 0.93, -2.25]),
]

const prismArcher = () => [
  ...bothSides((side) => [limb(mirror(side, [0.1, 1.1, 0]), mirror(side, [0.22, 0.06, 0]), 0.08, 0.05, night)]),
  part(tube(0.24, 0.14, 0.8, 4), violet, { at: [0, 1.48, 0] }),
  part(tube(0.01, 0.24, 0.5, 4), glass, { at: [0, 2.28, 0] }),
  block([0.18, 0.1, 0.1], mint, [0, 2.15, 0.17], [0, 0, 0], 2.6),
  limb([0.22, 1.75, 0], [0.6, 1.7, 0.6], 0.08, 0.06, glassShade),
  limb([-0.22, 1.75, 0], [0.25, 1.65, 0.1], 0.08, 0.06, glassShade),
  limb([0.62, 1.7, 0.65], [0.62, 2.75, 0.25], 0.07, 0.035, glass),
  limb([0.62, 1.7, 0.65], [0.62, 0.65, 0.25], 0.07, 0.035, glass),
  limb([0.62, 2.75, 0.25], [0.3, 1.65, 0.05], 0.015, 0.015, mint, 1.8, 4),
  limb([0.62, 0.65, 0.25], [0.3, 1.65, 0.05], 0.015, 0.015, mint, 1.8, 4),
  limb([0.3, 1.66, 0.05], [0.66, 1.7, 1.05], 0.03, 0.03, violet, 1.6, 4),
  spike([0.65, 1.7, 0.95], [0.69, 1.7, 1.35], 0.11, mint, 2),
  orb(0.17, mint, [-0.55, 2.35, -0.15], [0.8, 1.3, 0.8], 1.8),
  orb(0.11, violet, [-0.75, 1.75, -0.2], [0.8, 1.3, 0.8], 1.8),
]

const iceMammoth = () => [
  rock(1.35, wool, [0, 2.4, -0.55], [1.1, 1.1, 1.2]),
  rock(1.1, wool, [0, 2.8, 0.55], [1.15, 1.1, 0.9]),
  rock(0.7, woolDark, [0, 3.75, 0.05], [1.2, 0.8, 1.2]),
  rock(0.8, wool, [0, 3.05, 1.5], [1, 1.15, 0.9]),
  ...eyes(mint, 0.45, 3.2, 2.12, 0.16, 2.8),
  limb([0, 2.8, 2.05], [0, 1.6, 2.6], 0.34, 0.24, woolDark),
  limb([0, 1.6, 2.6], [0, 0.7, 2.45], 0.24, 0.16, woolDark),
  limb([0, 0.7, 2.45], [0, 0.55, 3], 0.16, 0.13, woolDark),
  ...bothSides((side) => [
    limb(mirror(side, [0.45, 2.45, 1.9]), mirror(side, [1.15, 1.1, 2.6]), 0.2, 0.17, tusk),
    spike(mirror(side, [1.12, 1.14, 2.58]), mirror(side, [0.65, 1.75, 3.55]), 0.18, tusk),
    rock(0.6, woolDark, mirror(side, [1.15, 3.15, 1.15]), [0.35, 1.2, 0.9]),
    ...[0.65, -1.2].map((z) => part(tube(0.45, 0.52, 1.6, 7), woolDark, { at: mirror(side, [0.95, 0.8, z]) })),
    ...[0.65, -1.2].map((z) => part(tube(0.55, 0.58, 0.28, 7), glassShade, { at: mirror(side, [0.95, 0.14, z]) })),
  ]),
  ...[0, 1, 2].map((index) => spike([0, 4.05 - index * 0.22, 0.45 - index * 0.75], [0, 5 - index * 0.35, 0.2 - index * 0.8], 0.36, glass)),
  limb([0, 2.6, -2.1], [0, 1.4, -2.55], 0.16, 0.08, woolDark),
]

const lightRay = () => [
  orb(0.3, night, [0, 0.82, 0], [1.1, 0.5, 1.7]),
  ...eyes(mint, 0.19, 0.95, 0.4, 0.09, 2.4),
  ...bothSides((side) => [
    sheet([mirror(side, [0.18, 0.84, 0.45]), mirror(side, [1.55, 0.86, -0.2]), mirror(side, [0.2, 0.82, -0.55])], glassShade),
    sheet([mirror(side, [0.3, 0.87, 0.2]), mirror(side, [1.15, 0.89, -0.17]), mirror(side, [0.3, 0.87, -0.3])], mint, 1.2),
    limb(mirror(side, [0.18, 0.86, 0.48]), mirror(side, [1.55, 0.88, -0.2]), 0.06, 0.03, violet, 1.5, 4),
    spike(mirror(side, [0.16, 0.83, 0.4]), mirror(side, [0.28, 0.83, 0.95]), 0.08, glass),
  ]),
  limb([0, 0.82, -0.45], [0, 0.82, -1.25], 0.08, 0.04, night),
  limb([0, 0.82, -1.25], [0.12, 0.85, -1.85], 0.04, 0.02, violet, 1.4, 4),
  orb(0.08, mint, [0.13, 0.85, -1.9], [1, 1, 1], 2.2),
]

export const auroraFields = {
  swarmling: { build: frostMoth, gait: { style: 'flutter', height: 0.2, elevation: 0.15 }, wings: { root: 0.1, floor: 0.4, strength: 0.6 }, burst: { colour: violet, glow: 1.6 } },
  footman: { build: glassSkater, gait: { style: 'lumber', height: 0.12 } },
  charger: { build: snowLeopard, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: prismArcher, gait: { style: 'hover', height: 0.2, elevation: 0.2 } },
  crusher: { build: iceMammoth, gait: { style: 'stomp', height: 0.3 } },
  drifter: { build: lightRay, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.2, floor: 0.4, strength: 0.8 } },
} satisfies Partial<Record<EnemyRole, Creature>>
