import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const cinder = '#7a7090'
const cinderDark = '#4c4464'
const gold = '#e8b028'
const goldDeep = '#a87820'
const pilgrim = '#8c84b4'
const pilgrimDark = '#5a5284'
const mask = '#e8e0d0'
const lion = '#c89848'
const lionShade = '#8a6830'
const voidBlack = '#2a2040'
const starSkin = '#6878b0'
const bearer = '#9a8a80'
const bearerDark = '#64585c'

const deadSpark = () => [
  part(cone(0.3, 0.6, 4), cinder, { at: [0, 1.45, 0] }),
  part(cone(0.3, 0.6, 4), cinderDark, { at: [0, 0.85, 0], turn: [Math.PI, 0, 0] }),
  orb(0.2, gold, [0, 1.15, 0], [1.3, 0.55, 1.3], 1.6),
  ...ringOf(4, (angle, index) => spike([Math.sin(angle + 0.8) * 0.35, 1.15, Math.cos(angle + 0.8) * 0.35], [Math.sin(angle + 0.8) * 0.85, 1.15 + (index % 2 ? 0.35 : -0.35), Math.cos(angle + 0.8) * 0.85], 0.11, index % 2 ? cinder : goldDeep)),
  ...eyes('#ffffff', 0.11, 1.38, 0.24, 0.13, 3),
]

const nightPilgrim = () => [
  part(cone(0.68, 2, 6), pilgrim, { at: [0, 1, 0] }),
  orb(0.42, pilgrimDark, [0, 2.2, -0.05]),
  orb(0.27, voidBlack, [0, 2.15, 0.22]),
  spike([0, 2.45, -0.15], [0, 3.05, -0.55], 0.26, pilgrimDark),
  ...eyes('#a890ff', 0.11, 2.2, 0.47, 0.11, 3),
  block([0.16, 1.3, 0.08], gold, [0, 1.2, 0.5], [-0.3, 0, 0]),
  limb([0.8, 0.05, 0.3], [0.8, 2.8, 0.3], 0.06, 0.06, lionShade),
  part(arc(0.28, 0.06, Math.PI * 2, 8), gold, { at: [0.8, 3.08, 0.3], glow: 1.3 }),
  limb([0.35, 1.7, 0], [0.8, 1.5, 0.3], 0.14, 0.1, pilgrimDark),
  limb([-0.35, 1.7, 0], [-0.3, 1.3, 0.62], 0.14, 0.1, pilgrimDark),
  part(tube(0.3, 0.16, 0.22, 7), goldDeep, { at: [-0.24, 1.32, 0.75] }),
]

const eclipseLion = () => [
  orb(0.6, lion, [0, 1.25, -0.1], [0.95, 0.95, 1.45]),
  part(tube(1.05, 1.05, 0.22, 12), voidBlack, { at: [0, 1.75, 0.8], turn: [Math.PI / 2, 0, 0] }),
  part(arc(1.08, 0.1, Math.PI * 2, 12), gold, { at: [0, 1.75, 0.92], glow: 1.6 }),
  ...ringOf(9, (angle) => spike([Math.sin(angle) * 1.05, 1.75 + Math.cos(angle) * 1.05, 0.8], [Math.sin(angle) * 1.55, 1.75 + Math.cos(angle) * 1.55, 0.6], 0.14, goldDeep)),
  orb(0.42, lion, [0, 1.7, 1.05]),
  block([0.34, 0.24, 0.3], mask, [0, 1.5, 1.4]),
  ...eyes('#ffa810', 0.18, 1.85, 1.44, 0.15, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.4, 1.1, 0.4]), mirror(side, [0.55, 0.12, 0.8]), 0.22, 0.16, lion),
    orb(0.2, lionShade, mirror(side, [0.55, 0.12, 0.9]), [1, 0.6, 1.3]),
    limb(mirror(side, [0.4, 1.05, -0.7]), mirror(side, [0.5, 0.1, -1]), 0.22, 0.13, lionShade),
  ]),
  limb([0, 1.35, -0.95], [0, 2.05, -1.65], 0.1, 0.07, lionShade),
  orb(0.2, voidBlack, [0, 2.15, -1.75]),
]

const starEater = () => [
  orb(0.7, starSkin, [0, 1.6, 0], [1, 1, 0.85]),
  orb(0.42, voidBlack, [0, 1.4, 0.45], [1.1, 1, 0.6]),
  ...ringOf(7, (angle) => spike([Math.sin(angle) * 0.42, 1.4 + Math.cos(angle) * 0.42, 0.68], [Math.sin(angle) * 0.16, 1.4 + Math.cos(angle) * 0.16, 0.85], 0.08, mask)),
  orb(0.13, '#ffe070', [0, 1.4, 0.72], [1, 1, 1], 2),
  ...eyes('#40ffd8', 0.33, 2.02, 0.52, 0.15, 3),
  part(arc(1.05, 0.07, Math.PI * 2, 12), gold, { at: [0, 1.6, 0], turn: [1.2, 0, 0.25] }),
  ...[[-1.05, 1.95, 0.1], [0.95, 1.25, 0.4], [0.3, 2.1, -0.95]].map(([x, y, z]) => orb(0.12, '#ffe8a0', [x, y, z], [1, 1, 1], 1.6)),
  ...bothSides((side) => [spike(mirror(side, [0.45, 2.1, -0.1]), mirror(side, [0.8, 2.75, -0.35]), 0.16, cinder)]),
  spike([0, 0.95, -0.15], [0, 0.3, -0.55], 0.26, cinderDark),
]

const sunBearer = () => [
  part(tube(0.85, 0.55, 1.3, 7), bearer, { at: [0, 1.95, 0.15], turn: [0.3, 0, 0] }),
  rock(0.55, bearerDark, [0, 1.15, 0], [1.2, 0.8, 1]),
  orb(0.4, bearer, [0, 2.5, 1]),
  ...eyes('#ffe828', 0.17, 2.55, 1.38, 0.14, 3),
  orb(1.3, voidBlack, [0, 3.95, -0.3]),
  part(arc(1.34, 0.08, Math.PI * 2, 12), gold, { at: [0, 3.95, -0.3], turn: [0.35, 0.5, 0], glow: 1.7 }),
  part(arc(1.34, 0.07, Math.PI * 1.2, 9), goldDeep, { at: [0, 3.95, -0.3], turn: [1.4, 0, 0.6], glow: 1.4 }),
  ...ringOf(8, (angle) => spike([Math.sin(angle) * 1.2, 3.95 + Math.cos(angle) * 1.2, -0.3], [Math.sin(angle) * 1.95, 3.95 + Math.cos(angle) * 1.95, -0.4], 0.17, goldDeep)),
  ...bothSides((side) => [
    limb(mirror(side, [0.8, 2.3, 0.3]), mirror(side, [1.5, 2.5, 0.2]), 0.32, 0.26, bearer),
    limb(mirror(side, [1.5, 2.5, 0.2]), mirror(side, [1.05, 3.45, -0.1]), 0.26, 0.3, bearerDark),
    limb(mirror(side, [0.5, 1.05, 0]), mirror(side, [0.8, 0.08, 0.2]), 0.34, 0.4, bearerDark),
    block([0.14, 0.7, 0.1], gold, mirror(side, [0.45, 1.85, 0.95]), [0.3, 0, side * 0.3]),
  ]),
  sheet([[0, 1.5, 0.7], [-0.55, 1.45, 0.6], [0, 0.5, 0.75], [0.55, 1.45, 0.6]], goldDeep),
]

export const sunsGrave = {
  swarmling: { build: deadSpark, gait: { style: 'hover', height: 0.35, elevation: 0.3 } },
  footman: { build: nightPilgrim, gait: { style: 'hop', height: 0.25 } },
  charger: { build: eclipseLion, gait: { style: 'gallop', height: 0.6 }, scale: 0.95 },
  shooter: { build: starEater, gait: { style: 'hover', height: 0.3, elevation: 0.35 } },
  crusher: { build: sunBearer, gait: { style: 'stomp', height: 0.35 }, scale: 0.95 },
} satisfies Partial<Record<EnemyRole, Creature>>
