import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const lime = '#a8e820'
const leaf = '#5c9c1c'
const magenta = '#f02cac'
const pink = '#ff80d0'
const violet = '#8a3cc8'
const bark = '#8a6844'
const straw = '#e8cc70'

const thornBeetle = () => [
  orb(0.45, magenta, [0, 0.45, -0.1], [1, 0.75, 1.2]),
  block([0.07, 0.1, 0.95], violet, [0, 0.77, -0.1]),
  orb(0.24, violet, [0, 0.4, 0.52]),
  spike([0, 0.5, 0.65], [0, 1, 1.05], 0.11, lime, 1.6),
  ...eyes(lime, 0.14, 0.45, 0.72, 0.11, 3),
  ...[[-0.2, -0.35], [0.22, -0.1], [-0.18, 0.15]].map(([x, z]) => spike([x, 0.68, z], [x * 2, 1.05, z - 0.2], 0.1, lime, 1.3)),
  ...bothSides((side) => [-0.35, 0, 0.35].map((z) => limb(mirror(side, [0.35, 0.35, z]), mirror(side, [0.8, 0.03, z * 1.5]), 0.08, 0.04, violet))),
]

const gardener = () => [
  ...bothSides((side) => [block([0.26, 0.65, 0.3], bark, mirror(side, [0.2, 0.33, 0]))]),
  part(tube(0.3, 0.45, 0.85, 7), leaf, { at: [0, 1.05, 0] }),
  block([0.6, 0.65, 0.1], violet, [0, 0.95, 0.4], [-0.12, 0, 0]),
  orb(0.28, lime, [0, 1.72, 0.05]),
  ...eyes(pink, 0.11, 1.74, 0.3, 0.1, 3),
  part(cone(0.85, 0.35, 9), straw, { at: [0, 2.08, 0] }),
  part(cone(0.32, 0.35, 7), straw, { at: [0, 2.3, 0] }),
  band(0.34, 0.06, magenta, [0, 2.18, 0], 1.3),
  limb([0.45, 1.3, 0], [0.72, 1.15, 0.45], 0.11, 0.09, leaf),
  limb([0.75, 0.2, 0.45], [0.75, 2.3, 0.45], 0.05, 0.05, bark),
  part(arc(0.45, 0.07, Math.PI * 0.85, 7), '#e0f0ff', { at: [0.3, 2.3, 0.45], glow: 1.4 }),
  limb([-0.45, 1.3, 0], [-0.7, 0.85, 0.4], 0.11, 0.09, leaf),
  orb(0.2, magenta, [-0.72, 0.8, 0.45], [1, 1, 1], 1.4),
]

const roseStag = () => [
  orb(0.52, bark, [0, 1.35, -0.25], [0.85, 0.9, 1.55]),
  limb([0, 1.5, 0.35], [0, 2.3, 0.85], 0.27, 0.19, bark),
  orb(0.28, bark, [0, 2.4, 0.98], [0.85, 0.9, 1.3]),
  spike([0, 2.35, 1.15], [0, 2.2, 1.65], 0.13, straw),
  ...eyes(pink, 0.18, 2.48, 1.22, 0.1, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.15, 2.6, 0.85]), mirror(side, [0.7, 3.25, 0.65]), 0.09, 0.07, lime, 1.2),
    limb(mirror(side, [0.7, 3.25, 0.65]), mirror(side, [0.9, 3.9, 0.95]), 0.07, 0.03, lime, 1.2),
    spike(mirror(side, [0.55, 3.1, 0.7]), mirror(side, [1.2, 3.25, 0.7]), 0.07, lime, 1.2),
    rock(0.22, magenta, mirror(side, [0.9, 3.9, 0.95]), [1, 0.7, 1], 1.4),
    rock(0.18, pink, mirror(side, [1.2, 3.25, 0.7]), [1, 0.7, 1], 1.3),
    ...[0.35, -0.8].flatMap((z) => [
      limb(mirror(side, [0.3, 1.2, z]), mirror(side, [0.38, 0.6, z + 0.15]), 0.13, 0.08, bark),
      limb(mirror(side, [0.38, 0.6, z + 0.15]), mirror(side, [0.38, 0.02, z]), 0.08, 0.06, violet),
    ]),
  ]),
  ...ringOf(5, (_, index) => rock(0.2 - (index % 2) * 0.04, index % 2 ? pink : magenta, [(index % 3 - 1) * 0.2, 1.85, 0.25 - index * 0.28])),
  spike([0, 1.4, -1], [0, 1.85, -1.5], 0.16, magenta),
]

const spittingLily = () => [
  ...ringOf(5, (angle) => sheet([[0, 0.2, 0], [Math.sin(angle - 0.45) * 0.85, 0.12, Math.cos(angle - 0.45) * 0.85], [Math.sin(angle) * 1.3, 0.3, Math.cos(angle) * 1.3], [Math.sin(angle + 0.45) * 0.85, 0.12, Math.cos(angle + 0.45) * 0.85]], leaf)),
  limb([0, 0.15, -0.2], [0, 1.2, -0.45], 0.18, 0.13, leaf),
  limb([0, 1.2, -0.45], [0, 1.95, 0.05], 0.13, 0.13, leaf),
  part(cone(0.55, 0.9, 6), magenta, { at: [0, 2.05, 0.45], turn: [-1.75, 0, 0] }),
  ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.35, 2.15 + Math.cos(angle) * 0.35, 0.75], [Math.sin(angle) * 1.05, 2.15 + Math.cos(angle) * 1.05, 0.95], 0.28, pink, 1.1, 3)),
  orb(0.24, lime, [0, 2.15, 0.95], [1, 1, 1], 2.6),
  ...eyes(lime, 0.26, 2.5, 0.6, 0.11, 3),
]

const rootOgre = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.55, 1.7, 0]), mirror(side, [1.1, 0.1, 0.45]), 0.45, 0.26, bark),
    limb(mirror(side, [0.8, 1, 0.2]), mirror(side, [0.6, 0.05, -0.8]), 0.2, 0.08, bark),
    limb(mirror(side, [0.9, 2.9, 0]), mirror(side, [2.1, 2.2, 0.4]), 0.35, 0.28, bark),
    limb(mirror(side, [2.1, 2.2, 0.4]), mirror(side, [2.3, 0.8, 1]), 0.28, 0.4, bark),
    ...[-0.3, 0, 0.3].map((spread) => spike(mirror(side, [2.3 + spread, 0.85, 1]), mirror(side, [2.3 + spread * 1.8, 0.1, 1.55]), 0.13, straw)),
    rock(0.55, leaf, mirror(side, [1.2, 3.35, -0.1]), [1.1, 0.75, 1]),
    spike(mirror(side, [1.3, 3.6, -0.1]), mirror(side, [2, 4.5, -0.3]), 0.17, lime, 1.3),
    rock(0.26, magenta, mirror(side, [1.1, 3.8, 0.25]), [1, 0.7, 1], 1.3),
  ]),
  rock(1.1, bark, [0, 2.35, 0], [1, 1.15, 0.85]),
  orb(0.48, violet, [0, 2.3, 0.75], [1, 1.1, 0.7], 1.5),
  orb(0.55, bark, [0, 3.55, 0.45]),
  ...eyes(lime, 0.22, 3.62, 0.96, 0.18, 3.4),
  block([0.6, 0.12, 0.2], '#241430', [0, 3.3, 0.95]),
  ...ringOf(6, (angle) => spike([Math.sin(angle) * 0.35, 3.95, 0.35 + Math.cos(angle) * 0.35], [Math.sin(angle) * 0.9, 4.75, 0.35 + Math.cos(angle) * 0.9], 0.12, leaf)),
  rock(0.45, magenta, [0, 4.25, 0.35], [1, 0.75, 1], 1.2),
  band(0.9, 0.14, lime, [0, 1.65, 0], 1.2),
]

export const venomGardens = {
  swarmling: { build: thornBeetle, gait: { style: 'scuttle', height: 0.18 } },
  footman: { build: gardener, gait: { style: 'hop', height: 0.45 } },
  charger: { build: roseStag, gait: { style: 'gallop', height: 0.7 } },
  shooter: { build: spittingLily, gait: { style: 'hop', height: 0.15 } },
  crusher: { build: rootOgre, gait: { style: 'lumber', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
