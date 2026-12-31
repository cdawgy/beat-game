import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const jade = '#46e8ac'
const jadeDark = '#127458'
const gold = '#ffc830'
const paleGold = '#fff0a0'
const cream = '#e8fff4'
const night = '#14243c'

const jadeHatchling = () => [
  orb(0.34, jade, [0, 0.42, -0.1], [1, 0.9, 1.15]),
  orb(0.32, jade, [0, 0.82, 0.25]),
  spike([0, 0.76, 0.45], [0, 0.7, 0.9], 0.17, gold),
  ...eyes(paleGold, 0.16, 0.95, 0.5, 0.13, 3),
  sheet([[0, 1.05, 0.05], [-0.42, 1.3, -0.15], [-0.25, 1.05, -0.3], [0, 1.35, -0.45], [0.25, 1.05, -0.3], [0.42, 1.3, -0.15]], cream),
  ...bothSides((side) => [
    block([0.14, 0.28, 0.2], jadeDark, mirror(side, [0.2, 0.14, 0.05])),
    spike(mirror(side, [0.13, 1.05, 0.2]), mirror(side, [0.3, 1.4, 0.05]), 0.08, gold, 1.3),
  ]),
  limb([0, 0.35, -0.4], [0, 0.55, -1], 0.17, 0.03, jadeDark),
]

const scaleGuard = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.25, 1.1, 0]), mirror(side, [0.3, 0.05, 0.1]), 0.18, 0.14, night),
    orb(0.28, gold, mirror(side, [0.55, 1.8, 0])),
  ]),
  part(tube(0.45, 0.32, 0.85, 6), jade, { at: [0, 1.5, 0] }),
  orb(0.28, night, [0, 2.2, 0]),
  part(cone(0.36, 0.7, 4), gold, { at: [0, 2.6, 0] }),
  ...eyes(paleGold, 0.1, 2.18, 0.27, 0.09, 3),
  block([0.95, 1.45, 0.14], jadeDark, [-0.6, 1.25, 0.55], [0, -0.25, 0]),
  block([0.14, 1.45, 0.1], gold, [-0.6, 1.25, 0.65], [0, -0.25, 0], 1.2),
  limb([0.7, 0.1, 0.45], [0.7, 3, 0.45], 0.06, 0.06, gold),
  ...[-1, 0, 1].map((prong) => spike([0.7 + prong * 0.22, 2.9, 0.45], [0.7 + prong * 0.32, 3.55 - Math.abs(prong) * 0.15, 0.45], 0.09, paleGold, 1.4)),
  block([0.6, 0.08, 0.08], gold, [0.7, 2.9, 0.45]),
]

const hornedViper = () => [
  ...[[0.35, 0.28, -1.5], [-0.3, 0.3, -1], [-0.35, 0.34, -0.45], [0.2, 0.4, 0.05], [0.15, 0.75, 0.45], [0, 1.25, 0.6]].map(([x, y, z], segment) => orb(0.2 + segment * 0.045, segment % 2 ? gold : jade, [x, y, z], [1, 0.9, 1.3])),
  orb(0.46, jade, [0, 1.6, 0.95], [1.15, 0.7, 1.25]),
  block([0.6, 0.12, 0.6], night, [0, 1.33, 1.15]),
  ...eyes(paleGold, 0.3, 1.75, 1.4, 0.15, 3.4),
  ...bothSides((side) => [
    spike(mirror(side, [0.3, 1.8, 1]), mirror(side, [0.85, 2.6, 0.6]), 0.17, gold, 1.3),
    spike(mirror(side, [0.16, 1.45, 1.4]), mirror(side, [0.18, 0.95, 1.55]), 0.07, cream, 1.3),
  ]),
  limb([0.35, 0.28, -1.5], [0, 0.5, -2.1], 0.14, 0.02, jadeDark),
]

const cobraPriest = () => [
  part(cone(0.6, 1.2, 7), night, { at: [0, 0.65, 0] }),
  limb([0, 1, -0.1], [0, 2.2, 0.1], 0.24, 0.2, jade),
  sheet([[0, 2.1, 0], [-0.35, 1.3, -0.1], [-1.15, 2.3, -0.2], [-0.65, 3.1, -0.15], [0, 2.95, -0.1], [0.65, 3.1, -0.15], [1.15, 2.3, -0.2], [0.35, 1.3, -0.1]], jadeDark),
  ...bothSides((side) => [
    orb(0.17, gold, mirror(side, [0.65, 2.4, -0.05]), [1, 1.3, 0.4], 1.6),
    limb(mirror(side, [0.2, 1.6, 0]), mirror(side, [0.55, 1.35, 0.5]), 0.08, 0.06, jade),
  ]),
  orb(0.32, jade, [0, 2.45, 0.25], [1, 0.85, 1.2]),
  ...eyes(paleGold, 0.16, 2.52, 0.6, 0.11, 3.2),
  spike([0, 2.3, 0.6], [0, 2.1, 0.95], 0.05, cream, 1.4),
  band(0.36, 0.07, gold, [0, 1.25, 0], 1.3),
  orb(0.26, '#80ffd0', [0, 1.4, 0.7], [1, 1, 1], 2.6),
]

const templeColossus = () => [
  ...bothSides((side) => [
    block([0.9, 1.5, 1], jadeDark, mirror(side, [0.75, 0.75, 0])),
    block([1.05, 0.35, 1.2], gold, mirror(side, [0.75, 0.18, 0.05])),
    block([1.1, 0.95, 1.2], jade, mirror(side, [1.7, 3.6, 0])),
    part(cone(0.55, 1.1, 4), gold, { at: mirror(side, [1.85, 4.6, 0]) }),
    block([0.6, 1.5, 0.65], jadeDark, mirror(side, [2, 2.4, 0.25])),
    block([0.95, 0.95, 1], jade, mirror(side, [2, 1.3, 0.55])),
    spike(mirror(side, [0.45, 4.7, 0.4]), mirror(side, [1.45, 5.8, 0.2]), 0.24, gold, 1.3),
    block([0.24, 0.2, 0.1], paleGold, mirror(side, [0.28, 4.42, 0.98]), [0, 0, side * 0.3], 3.4),
  ]),
  block([2.2, 1, 1.3], night, [0, 1.9, 0]),
  block([2.6, 1.6, 1.6], jade, [0, 3.1, 0]),
  orb(0.5, '#80ffd0', [0, 3.05, 0.8], [1, 1, 0.5], 2.4),
  ...ringOf(8, (angle) => rock(0.15, gold, [Math.sin(angle) * 0.72, 3.05 + Math.cos(angle) * 0.72, 0.85])),
  block([1.2, 1.1, 1.1], jadeDark, [0, 4.35, 0.4]),
  block([1.45, 0.3, 1.3], gold, [0, 4.95, 0.4]),
]

export const serpentsBrow = {
  swarmling: { build: jadeHatchling, gait: { style: 'hop', height: 0.35 } },
  footman: { build: scaleGuard, gait: { style: 'hop', height: 0.45 } },
  charger: { build: hornedViper, gait: { style: 'scuttle', height: 0.15 } },
  shooter: { build: cobraPriest, gait: { style: 'hover', height: 0.15, elevation: 0.2 } },
  crusher: { build: templeColossus, gait: { style: 'stomp', height: 0.4 } },
} satisfies Partial<Record<EnemyRole, Creature>>
