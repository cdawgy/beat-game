import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const chrome = '#cfd8ea'
const chromeDark = '#7e8aa6'
const glass = '#a8f4ff'
const pink = '#ff3fb0'
const wine = '#7a1848'
const plum = '#8a4ac8'
const porcelain = '#ffe6da'
const wood = '#8a4a6a'
const black = '#2a2038'

const handMirror = () => [
  part(tube(0.5, 0.5, 0.12, 10), glass, { at: [0, 1.25, 0], turn: [Math.PI / 2, 0, 0], glow: 1.4 }),
  part(arc(0.55, 0.1, Math.PI * 2, 12), pink, { at: [0, 1.25, 0.02], glow: 1.4 }),
  ...eyes(black, 0.18, 1.32, 0.1, 0.12, 1),
  block([0.3, 0.07, 0.05], wine, [0, 1.05, 0.09]),
  limb([0, 0.72, 0], [0, 0.25, 0], 0.1, 0.13, chrome, 1.2),
  orb(0.17, pink, [0, 0.18, 0], [1, 1, 1], 1.4),
  spike([0, 1.8, 0], [0, 2.2, 0], 0.14, chrome, 1.3),
  ...bothSides((side) => [spike(mirror(side, [0.5, 1.45, 0]), mirror(side, [1.0, 1.75, 0]), 0.1, chrome, 1.2), limb(mirror(side, [0.15, 0.4, 0]), mirror(side, [0.45, 0.02, 0.15]), 0.06, 0.05, chromeDark)]),
]

const mannequin = () => [
  orb(0.3, porcelain, [0, 2.85, 0], [0.9, 1.2, 0.95], 1.05),
  limb([0, 2.4, 0], [0, 2.6, 0], 0.09, 0.09, wood),
  part(tube(0.44, 0.2, 0.72, 7), porcelain, { at: [0, 2.02, 0] }),
  part(tube(0.22, 0.38, 0.42, 7), pink, { at: [0, 1.45, 0], glow: 1.1 }),
  orb(0.12, chromeDark, [0, 1.68, 0]),
  block([0.08, 0.5, 0.04], black, [0, 2.05, 0.38], [-0.3, 0, 0]),
  ...bothSides((side) => [
    orb(0.14, chromeDark, mirror(side, [0.52, 2.3, 0])),
    limb(mirror(side, [0.55, 2.28, 0]), mirror(side, [1.0, 1.95, 0.1]), 0.1, 0.09, porcelain),
    orb(0.11, chromeDark, mirror(side, [1.0, 1.95, 0.1])),
    limb(mirror(side, [1.0, 1.95, 0.1]), mirror(side, [1.15, 2.5, 0.55]), 0.09, 0.07, porcelain),
    limb(mirror(side, [0.2, 1.3, 0]), mirror(side, [0.32, 0.68, 0.08]), 0.14, 0.1, porcelain),
    orb(0.11, chromeDark, mirror(side, [0.32, 0.68, 0.08])),
    limb(mirror(side, [0.32, 0.68, 0.08]), mirror(side, [0.36, 0.05, 0]), 0.1, 0.07, porcelain),
  ]),
]

const velvetPanther = () => [
  orb(0.5, wine, [0, 0.95, 0.35], [0.95, 0.95, 1.35], 1.15),
  orb(0.42, wine, [0, 0.9, -0.55], [0.9, 0.9, 1.3], 1.15),
  orb(0.38, plum, [0, 1.25, 1.2], [1.05, 0.9, 1]),
  orb(0.2, plum, [0, 1.12, 1.52], [1.1, 0.75, 1]),
  ...eyes('#7affff', 0.17, 1.34, 1.54, 0.13, 3.6),
  part(arc(0.34, 0.07, Math.PI * 2, 8), chrome, { at: [0, 1.1, 0.95], turn: [0.5, 0, 0], glow: 1.5 }),
  ...bothSides((side) => [
    spike(mirror(side, [0.22, 1.5, 1.15]), mirror(side, [0.36, 1.92, 1.05]), 0.13, pink, 1.3),
    spike(mirror(side, [0.08, 1.02, 1.62]), mirror(side, [0.12, 0.72, 1.66]), 0.06, chrome, 1.6),
    limb(mirror(side, [0.35, 0.85, 0.75]), mirror(side, [0.5, 0.05, 1.15]), 0.17, 0.1, wine),
    limb(mirror(side, [0.3, 0.85, -0.8]), mirror(side, [0.45, 0.45, -1.2]), 0.2, 0.12, wine),
    limb(mirror(side, [0.45, 0.45, -1.2]), mirror(side, [0.42, 0.05, -0.9]), 0.12, 0.09, plum),
  ]),
  limb([0, 0.95, -1.1], [0, 1.4, -1.8], 0.13, 0.1, wine),
  limb([0, 1.4, -1.8], [0.35, 2.05, -1.75], 0.1, 0.07, plum),
  orb(0.14, pink, [0.35, 2.05, -1.75], [1, 1, 1], 2),
]

const lipstickArcher = () => [
  part(cone(0.66, 1.5, 8), black, { at: [0, 0.8, 0] }),
  part(tube(0.34, 0.2, 0.62, 7), plum, { at: [0, 1.82, 0] }),
  orb(0.3, porcelain, [0, 2.45, 0], [1, 1.05, 1], 1.05),
  orb(0.36, black, [0, 2.6, -0.12], [1.1, 1, 1]),
  block([0.2, 0.08, 0.06], pink, [0, 2.32, 0.29], [0, 0, 0], 3),
  ...eyes('#7affff', 0.12, 2.5, 0.29, 0.09, 2.6),
  part(tube(0.19, 0.19, 0.55, 8), chrome, { at: [0, 3.0, -0.1], glow: 1.2 }),
  part(cone(0.17, 0.5, 6), pink, { at: [0, 3.5, -0.1], turn: [0, 0, 0.3], glow: 1.6 }),
  part(arc(0.95, 0.07, Math.PI, 8), chrome, { turn: [Math.PI / 2, 0, 0], at: [0, 1.75, 0.55], glow: 1.3 }),
  block([1.9, 0.03, 0.03], porcelain, [0, 1.75, 0.55]),
  limb([0, 1.75, 0.45], [0, 1.75, 1.65], 0.09, 0.09, chrome),
  spike([0, 1.75, 1.6], [0, 1.75, 2.15], 0.16, pink, 2.4),
  ...bothSides((side) => [limb(mirror(side, [0.3, 2.0, 0]), mirror(side, [0.7, 1.75, 0.5]), 0.1, 0.08, porcelain)]),
]

const wardrobe = () => [
  block([2.3, 3.1, 1.2], wood, [0, 2.05, 0]),
  block([2.6, 0.35, 1.45], chrome, [0, 3.75, 0]),
  block([2.5, 0.25, 1.35], chromeDark, [0, 0.55, 0]),
  part(arc(0.85, 0.16, Math.PI, 8), chrome, { at: [0, 3.9, 0.1], glow: 1.2 }),
  orb(0.26, pink, [0, 4.5, 0.1], [1, 1, 1], 2.2),
  block([0.92, 2.2, 0.08], glass, [-0.56, 2.15, 0.65], [0, 0, 0], 1.25),
  block([0.92, 2.2, 0.08], black, [0.56, 2.15, 0.65]),
  ...[0.25, 0.55, 0.85].map((x, index) => spike([x, 3.0, 0.7], [x - 0.12, 2.5 - (index % 2) * 0.25, 0.75], 0.1, chrome, 1.3)),
  ...[0.3, 0.65, 0.95].map((x) => spike([x, 1.25, 0.7], [x - 0.1, 1.7, 0.75], 0.1, chrome, 1.3)),
  ...eyes(pink, 0.42, 3.35, 0.66, 0.26, 3.4),
  ...bothSides((side) => [
    orb(0.14, pink, mirror(side, [0.12, 2.1, 0.75]), [1, 1, 1], 2),
    limb(mirror(side, [1.15, 2.7, 0]), mirror(side, [1.9, 1.9, 0.35]), 0.24, 0.2, chromeDark),
    limb(mirror(side, [1.9, 1.9, 0.35]), mirror(side, [1.85, 0.9, 0.95]), 0.2, 0.26, wood),
    rock(0.36, chrome, mirror(side, [1.85, 0.75, 1.0])),
    limb(mirror(side, [0.85, 0.5, 0.3]), mirror(side, [1.1, 0.05, 0.5]), 0.24, 0.16, chrome),
  ]),
  sheet([[0, 0.5, 0.7], [-1.0, 0.55, 0.7], [-0.5, 0.15, 0.75], [0, 0.45, 0.75], [0.5, 0.15, 0.75], [1.0, 0.55, 0.7]], wine, 1.3),
  ...ringOf(2, (_, index) => block([0.14, 3.1, 0.14], chrome, [index ? 1.15 : -1.15, 2.05, 0.62], [0, 0, 0], 1.2)),
]

export const mirrorHalls = {
  swarmling: { build: handMirror, gait: { style: 'hop', height: 0.5 } },
  footman: { build: mannequin, gait: { style: 'lumber', height: 0.2 } },
  charger: { build: velvetPanther, gait: { style: 'gallop', height: 0.55 } },
  shooter: { build: lipstickArcher, gait: { style: 'hover', height: 0.15 } },
  crusher: { build: wardrobe, gait: { style: 'stomp', height: 0.45 } },
} satisfies Partial<Record<EnemyRole, Creature>>
