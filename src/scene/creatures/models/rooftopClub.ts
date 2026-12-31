import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const cyan = '#60e8ff'
const pink = '#ff80d8'
const gold = '#ffdf8a'
const coat = '#7c58b0'
const steel = '#a8b4d8'
const cat = '#c8a0e8'
const skin = '#e8b898'
const wood = '#c08858'
const iron = '#5a6488'

const neonGnat = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.08, 0.95, 0.2]), mirror(side, [0.3, 1.3, 0.42]), 0.035, 0.025, steel),
    orb(0.07, gold, mirror(side, [0.3, 1.32, 0.43]), [1, 1, 1], 2.4),
    limb(mirror(side, [0.12, 0.6, -0.25]), mirror(side, [0.36, 0.14, -0.45]), 0.045, 0.028, steel),
  ]),
  orb(0.26, iron, [0, 0.75, 0.1]),
  orb(0.32, cyan, [0, 0.66, -0.34], [0.85, 0.85, 1.3], 2.2),
  ...eyes(pink, 0.13, 0.82, 0.33, 0.13, 3.2),
  spike([0, 0.68, 0.3], [0, 0.45, 0.72], 0.06, gold, 1.8),
  ...bothSides((side) => [
    sheet([mirror(side, [0.1, 0.92, 0]), mirror(side, [0.75, 1.2, 0.2]), mirror(side, [0.9, 1.1, -0.15]), mirror(side, [0.55, 0.98, -0.3])], '#d0f8ff', 1.4),
    limb(mirror(side, [0.15, 0.62, 0]), mirror(side, [0.42, 0.15, 0.1]), 0.05, 0.03, steel),
  ]),
]

const doorman = () => [
  ...bothSides((side) => [
    block([0.3, 0.45, 0.38], iron, mirror(side, [0.23, 0.22, 0])),
    block([0.5, 0.24, 0.5], gold, mirror(side, [0.66, 1.68, 0]), [0, 0, -side * 0.15], 1.4),
    limb(mirror(side, [0.68, 1.6, 0]), mirror(side, [0.72, 1.12, 0.35]), 0.18, 0.15, coat),
    limb(mirror(side, [0.72, 1.12, 0.35]), mirror(side, [-0.15, 1.18 + side * 0.08, 0.5]), 0.15, 0.13, coat),
    orb(0.13, skin, mirror(side, [-0.18, 1.18 + side * 0.08, 0.52])),
  ]),
  part(tube(0.55, 0.45, 1.35, 7), coat, { at: [0, 1.05, 0], stretch: [1.1, 1, 0.75] }),
  ...[0.75, 1, 1.42].map((y) => orb(0.07, gold, [0, y, 0.42], [1, 1, 1], 2)),
  orb(0.3, skin, [0, 1.95, 0]),
  block([0.42, 0.12, 0.1], iron, [0, 2, 0.26]),
  ...eyes(cyan, 0.11, 1.99, 0.33, 0.09, 3),
  part(tube(0.34, 0.31, 0.28, 8), coat, { at: [0, 2.28, 0] }),
  part(tube(0.34, 0.34, 0.08, 8), gold, { at: [0, 2.18, 0], glow: 1.5 }),
  block([0.46, 0.05, 0.28], iron, [0, 2.14, 0.3]),
]

const alleyCat = () => [
  rock(0.4, cat, [0, 0.82, 0.4], [0.9, 0.95, 1.1]),
  rock(0.42, cat, [0, 0.92, -0.62], [0.9, 1, 1.15]),
  limb([0, 0.85, 0.4], [0, 1.02, -0.5], 0.28, 0.3, cat),
  rock(0.36, cat, [0, 1.05, 1.02], [1.05, 0.9, 0.95]),
  spike([0, 0.98, 1.3], [0, 0.95, 1.48], 0.1, skin),
  ...eyes('#d8ff60', 0.17, 1.13, 1.33, 0.14, 3.4),
  ...bothSides((side) => [
    spike(mirror(side, [0.2, 1.28, 0.95]), mirror(side, [0.38, 1.72, 0.9]), 0.15, cat),
    limb(mirror(side, [0.08, 0.98, 1.34]), mirror(side, [0.55, 1.02, 1.42]), 0.018, 0.012, '#ffffff', 1.5),
    limb(mirror(side, [0.25, 0.75, 0.55]), mirror(side, [0.32, 0.06, 0.85]), 0.13, 0.09, cat),
    limb(mirror(side, [0.3, 0.85, -0.7]), mirror(side, [0.36, 0.06, -0.95]), 0.17, 0.09, cat),
  ]),
  limb([0, 1.1, -1], [0, 1.6, -1.55], 0.14, 0.11, cat),
  limb([0, 1.6, -1.55], [0.1, 2.2, -1.45], 0.11, 0.09, cat),
  limb([0.1, 2.2, -1.45], [0.2, 2.35, -1.05], 0.09, 0.05, pink, 1.6),
  band(0.3, 0.06, pink, [0, 0.95, 0.82], 2),
]

const neonSlinger = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.1, 0.9, 0]), mirror(side, [0.3, 0.08, 0.1]), 0.09, 0.06, iron),
    block([0.16, 0.1, 0.32], pink, mirror(side, [0.3, 0.06, 0.16]), [0, 0, 0], 1.3),
  ]),
  part(tube(0.24, 0.14, 0.65, 6), iron, { at: [0, 1.22, 0] }),
  block([0.1, 0.6, 0.06], cyan, [0, 1.22, 0.23], [0, 0, 0], 2),
  orb(0.26, skin, [0, 1.78, 0]),
  ...eyes(cyan, 0.11, 1.82, 0.23, 0.1, 3),
  spike([-0.05, 1.98, 0], [0.25, 2.4, 0.05], 0.16, pink, 1.6),
  ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.4, 1.65 + Math.cos(angle) * 0.4, -0.35], [Math.sin(angle) * 1.15, 1.65 + Math.cos(angle) * 1.15, -0.45], 0.16, gold, 1.7)),
  limb([0.22, 1.45, 0], [0.75, 1.5, 0.35], 0.08, 0.06, skin),
  limb([-0.22, 1.45, 0], [-0.55, 1.1, 0.3], 0.08, 0.06, skin),
  part(arc(0.55, 0.07, Math.PI * 2, 12), pink, { at: [0.95, 1.55, 0.6], turn: [0.3, -0.4, 0], glow: 2.2 }),
  orb(0.14, cyan, [-0.6, 1.02, 0.36], [1, 1, 1], 2.6),
]

const waterTank = () => [
  ...bothSides((side) => [-0.65, 0.65].flatMap((z) => [
    limb(mirror(side, [0.8, 1.7, z]), mirror(side, [1.5, 0.15, z * 1.5]), 0.2, 0.18, steel),
    block([0.5, 0.22, 0.6], iron, mirror(side, [1.52, 0.11, z * 1.55])),
  ])),
  part(tube(1.5, 1.5, 2.3, 10), wood, { at: [0, 2.8, 0] }),
  ...[1.85, 2.8, 3.75].map((y) => part(arc(1.52, 0.1, Math.PI * 2, 10), iron, { at: [0, y, 0], turn: [Math.PI / 2, 0, 0] })),
  part(tube(1.55, 1.3, 0.25, 10), iron, { at: [0, 1.6, 0] }),
  part(cone(1.85, 1.15, 10), steel, { at: [0.15, 4.55, -0.1], turn: [-0.14, 0, -0.1] }),
  spike([0.2, 5.05, -0.15], [0.3, 5.75, -0.25], 0.12, gold, 1.8),
  ...bothSides((side) => [
    block([0.55, 0.3, 0.14], '#d8ffff', mirror(side, [0.52, 3.25, 1.5]), [0, side * 0.35, side * 0.28], 3.2),
    block([0.72, 0.18, 0.2], iron, mirror(side, [0.55, 3.55, 1.48]), [0, side * 0.35, side * 0.34]),
    limb(mirror(side, [1.45, 2.7, 0.2]), mirror(side, [2.2, 2.4, 0.7]), 0.2, 0.2, steel),
    limb(mirror(side, [2.2, 2.4, 0.7]), mirror(side, [2.2, 1.35, 1.15]), 0.2, 0.2, steel),
    part(arc(0.3, 0.08, Math.PI * 2, 8), pink, { at: mirror(side, [2.2, 1.25, 1.2]), turn: [Math.PI / 2, 0, 0], glow: 1.8 }),
  ]),
  ...[-0.55, -0.27, 0, 0.27, 0.55].map((x, index) => block([0.2, index % 2 ? 0.42 : 0.3, 0.1], cyan, [x, 2.42, 1.52], [0, 0, 0], 2.2)),
  limb([0, 1.5, 0], [0, 0.9, 0.3], 0.24, 0.2, steel),
  orb(0.22, cyan, [0, 0.72, 0.35], [1, 1.5, 1], 2.2),
]

export const rooftopClub = {
  swarmling: { build: neonGnat, gait: { style: 'flutter', height: 0.25, elevation: 0.4 }, wings: { root: 0.18, floor: 0.8, strength: 1.4 } },
  footman: { build: doorman, gait: { style: 'stomp', height: 0.35 } },
  charger: { build: alleyCat, gait: { style: 'gallop', height: 0.55 } },
  shooter: { build: neonSlinger, gait: { style: 'hop', height: 0.45 } },
  crusher: { build: waterTank, gait: { style: 'lumber', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
