import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const ivory = '#fff4dc'
const shade = '#d8bc9c'
const wine = '#a01c4c'
const darkWine = '#54102c'
const gold = '#ffc450'
const rose = '#ff86a8'

const silkMoth = () => [
  orb(0.18, wine, [0, 0.75, 0], [0.8, 0.8, 2]),
  orb(0.16, ivory, [0, 0.8, 0.42]),
  ...eyes(rose, 0.09, 0.84, 0.55, 0.08, 3),
  ...bothSides((side) => [
    sheet([mirror(side, [0.08, 0.8, 0.1]), mirror(side, [0.55, 0.95, 0.75]), mirror(side, [1.15, 0.9, 0.35]), mirror(side, [0.8, 0.8, -0.1])], ivory, 1.1),
    sheet([mirror(side, [0.08, 0.8, -0.1]), mirror(side, [0.8, 0.82, -0.2]), mirror(side, [0.65, 0.75, -0.8]), mirror(side, [0.25, 0.75, -0.6])], rose),
    orb(0.09, wine, mirror(side, [0.72, 0.92, 0.33]), [1, 0.4, 1]),
    limb(mirror(side, [0.08, 0.92, 0.5]), mirror(side, [0.35, 1.25, 0.85]), 0.025, 0.02, gold, 1.4),
  ]),
]

const skinDancer = () => [
  part(cone(0.8, 1.05, 9), wine, { at: [0, 0.78, 0] }),
  band(0.72, 0.07, ivory, [0, 0.35, 0], 1.2),
  part(tube(0.24, 0.18, 0.65, 6), ivory, { at: [0, 1.55, 0] }),
  orb(0.24, shade, [0, 2.08, 0.04]),
  orb(0.22, darkWine, [0, 2.2, -0.14]),
  orb(0.13, rose, [0.2, 2.3, 0], [1, 1, 1], 1.8),
  ...eyes(rose, 0.09, 2.1, 0.26, 0.08),
  limb([-0.25, 1.75, 0], [-0.55, 2.3, 0.1], 0.09, 0.07, ivory),
  limb([-0.55, 2.3, 0.1], [-0.15, 2.7, 0.15], 0.07, 0.05, ivory),
  limb([0.25, 1.75, 0], [0.8, 1.55, 0.25], 0.09, 0.07, ivory),
  spike([0.8, 1.55, 0.25], [1.35, 1.9, 0.75], 0.09, gold, 1.4),
  ...[-0.14, 0.14].map((x) => limb([x, 0.55, 0], [x, 0.02, 0.08], 0.07, 0.05, ivory)),
]

const redBull = () => [
  rock(0.8, wine, [0, 1.25, 0.15], [1, 1.05, 1]),
  orb(0.6, darkWine, [0, 1.1, -0.75], [0.9, 0.9, 1.2]),
  orb(0.48, darkWine, [0, 1.15, 1.1], [1.05, 0.95, 1]),
  block([0.6, 0.35, 0.4], shade, [0, 0.9, 1.45]),
  part(arc(0.15, 0.045, Math.PI * 2, 8), gold, { at: [0, 0.75, 1.68], glow: 1.5 }),
  ...eyes(gold, 0.24, 1.32, 1.55, 0.13, 3),
  sheet([[0, 2.05, 0.1], [-0.4, 1.7, 0.5], [0, 2.35, -0.3], [0.4, 1.7, 0.5]], darkWine),
  ...bothSides((side) => [
    limb(mirror(side, [0.35, 1.45, 1.05]), mirror(side, [1.05, 1.55, 1.15]), 0.17, 0.12, ivory, 1.15),
    spike(mirror(side, [1.02, 1.52, 1.15]), mirror(side, [1.2, 2.25, 1.6]), 0.13, ivory, 1.3),
    ...[0.55, -0.9].map((z) => limb(mirror(side, [0.45, 0.95, z]), mirror(side, [0.55, 0.02, z]), 0.2, 0.11, darkWine)),
  ]),
  limb([0, 1.35, -1.35], [0, 1.9, -1.75], 0.06, 0.05, wine),
  orb(0.15, ivory, [0, 1.95, -1.8]),
]

const fanThrower = () => [
  part(cone(0.45, 1.5, 6), darkWine, { at: [0, 0.8, 0] }),
  part(tube(0.22, 0.2, 0.55, 6), wine, { at: [0, 1.65, 0] }),
  orb(0.25, shade, [0, 2.1, 0.05]),
  ...eyes(gold, 0.09, 2.12, 0.28, 0.08),
  ...[-3, -2, -1, 0, 1, 2, 3].flatMap((rib) => {
    const angle = rib * 0.36
    return [spike([0, 1.6, -0.3], [Math.sin(angle) * 1.55, 1.6 + Math.cos(angle) * 1.55, -0.35], 0.19, rib % 2 ? rose : ivory, 1.15, 3)]
  }),
  band(0.3, 0.06, gold, [0, 1.42, 0], 1.3),
  ...bothSides((side) => [
    limb(mirror(side, [0.22, 1.8, 0]), mirror(side, [0.65, 1.5, 0.45]), 0.09, 0.07, ivory),
    sheet([mirror(side, [0.65, 1.5, 0.45]), mirror(side, [0.45, 1.9, 0.7]), mirror(side, [0.75, 2.05, 0.75]), mirror(side, [1.1, 1.85, 0.7])], gold, 1.5),
  ]),
]

const veiledMatron = () => [
  part(cone(1.55, 3.1, 8), ivory, { at: [0, 1.55, 0] }),
  part(cone(1.2, 2, 8), shade, { at: [0, 2.6, 0] }),
  orb(0.6, wine, [0, 3.45, 0.1], [1, 1.1, 0.9]),
  orb(0.42, darkWine, [0, 3.45, 0.45]),
  ...eyes(rose, 0.17, 3.52, 0.86, 0.14, 3.4),
  sheet([[0, 4.5, -0.1], [-0.95, 3.5, 0.2], [-1.6, 1.4, -0.6], [0, 0.9, -1.8], [1.6, 1.4, -0.6], [0.95, 3.5, 0.2]], wine),
  part(cone(0.3, 1, 5), wine, { at: [0, 4.6, -0.1] }),
  band(0.66, 0.11, gold, [0, 3.95, 0.05], 1.3),
  ...ringOf(5, (_, index) => spike([(index - 2) * 0.24, 4, 0.2], [(index - 2) * 0.45, 4.75 - Math.abs(index - 2) * 0.2, 0.1], 0.09, gold, 1.4)),
  band(1.45, 0.14, wine, [0, 0.35, 0]),
  ...bothSides((side) => [
    limb(mirror(side, [0.75, 2.7, 0.2]), mirror(side, [1.55, 2, 0.8]), 0.28, 0.4, shade),
    ...[-0.15, 0.08, 0.3].map((spread) => spike(mirror(side, [1.55, 2, 0.85]), mirror(side, [1.6 + spread, 1.45, 1.35]), 0.08, darkWine)),
  ]),
]

export const shedSkin = {
  swarmling: { build: silkMoth, gait: { style: 'flutter', height: 0.25, elevation: 0.2 }, wings: { root: 0.12, floor: 0.5, strength: 1 } },
  footman: { build: skinDancer, gait: { style: 'hop', height: 0.6 } },
  charger: { build: redBull, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: fanThrower, gait: { style: 'hop', height: 0.25 } },
  crusher: { build: veiledMatron, gait: { style: 'hover', height: 0.15 } },
} satisfies Partial<Record<EnemyRole, Creature>>
