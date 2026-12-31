import type { EnemyRole } from '../../../world/state'
import type { Creature } from '../creature'
import { arc, bothSides, cone, part, tube } from '../parts'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'

const cyan = '#7de8ff'
const violet = '#b57bff'
const pale = '#eee4ff'
const blush = '#ffc8ec'
const leaf = '#4ab890'
const night = '#2a2448'
const coat = '#55507e'
const bone = '#cfc4e8'
const bark = '#8a6ab0'
const gold = '#ffd890'

const thornPixie = () => [
  orb(0.24, violet, [0, 0.95, 0], [1, 1.2, 1], 1.2),
  orb(0.17, pale, [0, 1.22, 0.1]),
  ...eyes(night, 0.07, 1.26, 0.25, 0.06, 1),
  ...bothSides((side) => [
    spike(mirror(side, [0.12, 1.05, 0]), mirror(side, [0.95, 1.3, 0.5]), 0.09, cyan, 1.8),
    spike(mirror(side, [0.12, 0.95, -0.05]), mirror(side, [0.85, 1.1, -0.55]), 0.09, cyan, 1.8),
    spike(mirror(side, [0.08, 1.32, 0]), mirror(side, [0.3, 1.72, -0.1]), 0.05, bark, 1.3),
  ]),
  spike([0, 0.8, -0.05], [0, 0.2, -0.4], 0.12, bark),
]

const petalPage = () => [
  ...bothSides((side) => [limb(mirror(side, [0.15, 0.6, 0]), mirror(side, [0.2, 0.05, 0]), 0.1, 0.07, night), block([0.18, 0.09, 0.32], violet, mirror(side, [0.2, 0.04, 0.1]))]),
  ...ringOf(6, (angle, index) => sheet([[0, 1.5, 0], [Math.sin(angle - 0.5) * 0.5, 0.95, Math.cos(angle - 0.5) * 0.5], [Math.sin(angle) * 0.68, 0.55, Math.cos(angle) * 0.68], [Math.sin(angle + 0.5) * 0.5, 0.95, Math.cos(angle + 0.5) * 0.5]], index % 2 ? blush : pale, 1.05)),
  orb(0.27, pale, [0, 1.75, 0.03]),
  ...eyes(night, 0.1, 1.77, 0.27, 0.07, 1),
  part(cone(0.3, 0.4, 5), violet, { at: [0, 2.08, -0.02] }),
  orb(0.09, cyan, [0, 2.34, -0.02], [1, 1, 1], 2.4),
  limb([0.62, 0.2, 0.3], [0.62, 2.45, 0.3], 0.045, 0.045, bone),
  sheet([[0.66, 2.4, 0.3], [1.25, 2.2, 0.3], [0.66, 1.85, 0.3]], cyan, 1.4),
]

const blackUnicorn = () => [
  rock(0.6, coat, [0, 1.2, -0.45], [0.85, 0.85, 1.45]),
  rock(0.55, coat, [0, 1.3, 0.3], [0.85, 0.9, 1]),
  limb([0, 1.4, 0.55], [0, 2.0, 1.15], 0.34, 0.22, coat, 1, 6),
  rock(0.3, coat, [0, 2.1, 1.3], [0.95, 0.95, 1.2]),
  limb([0, 2.1, 1.45], [0, 1.8, 1.85], 0.2, 0.13, night, 1, 6),
  spike([0, 2.3, 1.5], [0, 2.85, 2.55], 0.13, cyan, 2.6),
  ...eyes(cyan, 0.24, 2.18, 1.55, 0.12, 3),
  ...[[0, 2.35, 1.05], [0, 2.1, 0.75], [0, 1.85, 0.5], [0, 1.75, 0.1]].map(([x, y, z], index) => spike([x, y, z], [x + (index % 2 ? 0.25 : -0.25), y + 0.35, z - 0.6], 0.17, violet, 1.7)),
  limb([0, 1.45, -1.2], [0, 1.65, -1.75], 0.14, 0.2, violet, 1.5),
  spike([0, 1.65, -1.75], [0, 0.75, -2.3], 0.28, violet, 1.6),
  ...bothSides((side) => [
    spike(mirror(side, [0.17, 2.3, 1.2]), mirror(side, [0.3, 2.7, 1.05]), 0.09, coat),
    ...[0.5, -0.9].flatMap((z) => [
      limb(mirror(side, [0.3, 1.05, z]), mirror(side, [0.38, 0.55, z + 0.18]), 0.17, 0.1, coat),
      limb(mirror(side, [0.38, 0.55, z + 0.18]), mirror(side, [0.38, 0.12, z + 0.08]), 0.1, 0.08, night),
      part(tube(0.11, 0.14, 0.15, 6), cyan, { at: mirror(side, [0.38, 0.08, z + 0.08]), glow: 1.8 }),
    ]),
  ]),
]

const roseArcher = () => [
  ...bothSides((side) => [limb(mirror(side, [0.1, 0.95, 0]), mirror(side, [0.3, 0.05, 0]), 0.08, 0.05, leaf), spike(mirror(side, [0.2, 0.5, 0.02]), mirror(side, [0.55, 0.65, 0]), 0.06, leaf)]),
  part(tube(0.2, 0.13, 0.7, 6), leaf, { at: [0, 1.25, 0] }),
  sheet([[0, 1.45, -0.1], [-0.7, 1.15, -0.55], [-0.2, 1.3, -0.45]], leaf, 1.1),
  sheet([[0, 1.45, -0.1], [0.7, 1.15, -0.55], [0.2, 1.3, -0.45]], leaf, 1.1),
  orb(0.2, pale, [0, 1.8, 0.05]),
  ...ringOf(6, (angle, index) => spike([0, 1.85, 0], [Math.sin(angle) * 0.55, 2.0 + (index % 2) * 0.15, Math.cos(angle) * 0.4 - 0.1], 0.2, index % 2 ? blush : pale, 1.1)),
  orb(0.17, violet, [0, 2.12, 0], [1, 1, 1], 1.5),
  ...eyes(night, 0.08, 1.8, 0.26, 0.06, 1),
  part(arc(0.85, 0.06, Math.PI * 0.95, 9), bone, { at: [-0.3, 1.45, 0.75], turn: [0, 0, Math.PI * 0.525] }),
  limb([-0.28, 0.62, 0.75], [-0.28, 2.3, 0.75], 0.015, 0.015, cyan, 2),
  limb([-0.28, 1.45, 0.35], [-0.28, 1.45, 1.6], 0.035, 0.035, bone),
  spike([-0.28, 1.45, 1.55], [-0.28, 1.45, 2.0], 0.11, cyan, 2.4),
  limb([0.18, 1.5, 0], [-0.15, 1.45, 0.45], 0.06, 0.05, leaf),
  limb([-0.18, 1.5, 0], [-0.9, 1.45, 0.7], 0.06, 0.05, leaf),
]

const throneBearer = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.85, 1.9, -0.1]), mirror(side, [1.15, 0.95, 0.25]), 0.45, 0.35, bark, 1, 7),
    limb(mirror(side, [1.15, 0.95, 0.25]), mirror(side, [1.1, 0.2, 0]), 0.35, 0.42, night, 1, 7),
    block([0.85, 0.3, 1.2], coat, mirror(side, [1.1, 0.15, 0.2])),
    rock(0.85, bone, mirror(side, [1.55, 3.0, 0.3]), [1, 0.85, 1]),
    spike(mirror(side, [1.75, 3.45, 0.3]), mirror(side, [2.75, 4.25, 0.2]), 0.28, violet, 1.4),
    limb(mirror(side, [1.65, 2.85, 0.4]), mirror(side, [2.35, 1.8, 1.0]), 0.42, 0.36, bark),
    limb(mirror(side, [2.35, 1.8, 1.0]), mirror(side, [2.2, 0.8, 1.55]), 0.36, 0.34, bark),
    rock(0.5, bone, mirror(side, [2.2, 0.6, 1.65])),
    limb(mirror(side, [1.1, 3.6, -0.9]), mirror(side, [1.1, 6.6, -1.15]), 0.2, 0.14, bone),
    spike(mirror(side, [1.1, 6.6, -1.15]), mirror(side, [1.45, 7.5, -1.2]), 0.22, violet, 1.6),
    block([0.3, 0.3, 1.4], bone, mirror(side, [1.15, 4.2, -0.4])),
  ]),
  rock(1.35, coat, [0, 2.4, 0], [1.15, 1.05, 0.95]),
  band(1.15, 0.18, gold, [0, 1.85, 0], 1.2),
  block([2.0, 0.45, 1.6], violet, [0, 3.75, -0.55]),
  block([2.0, 2.3, 0.35], violet, [0, 5.1, -1.2], [0, 0, 0], 0.85),
  ...[-0.6, 0, 0.6].map((x) => spike([x, 6.2, -1.2], [x * 1.4, 7.3 - Math.abs(x), -1.2], 0.2, bone)),
  orb(0.35, cyan, [0, 5.35, -0.98], [1, 1.3, 0.5], 2.4),
  orb(0.72, bone, [0, 3.05, 1.2]),
  block([1.0, 0.22, 0.2], night, [0, 3.3, 1.85]),
  ...eyes(cyan, 0.27, 3.1, 1.86, 0.22, 3.2),
  block([0.55, 0.1, 0.1], night, [0, 2.75, 1.85]),
]

export const queensCourt = {
  swarmling: { build: thornPixie, gait: { style: 'flutter', height: 0.3 }, wings: { root: 0.2, floor: 0.8, strength: 0.6 }, burst: { colour: cyan, glow: 1.8 } },
  footman: { build: petalPage, gait: { style: 'hop', height: 0.55 } },
  charger: { build: blackUnicorn, gait: { style: 'gallop', height: 0.55 } },
  shooter: { build: roseArcher, gait: { style: 'hover', height: 0.12, elevation: 0.4 } },
  crusher: { build: throneBearer, gait: { style: 'lumber', height: 0.3 }, scale: 0.75 },
} satisfies Partial<Record<EnemyRole, Creature>>
