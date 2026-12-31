import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const orange = '#ff8f5a'
const orangeDeep = '#e8a030'
const sky = '#6fd8ff'
const cream = '#f0e2c8'
const teal = '#4cb4a4'
const wood = '#c09068'
const woodDark = '#7a5444'
const iron = '#2c2840'
const skin = '#c8967c'
const lime = '#a8e070'

const fruitThief = () => [
  orb(0.42, orange, [0, 0.98, 0.05], [1, 0.92, 1], 1.25),
  limb([0, 1.33, 0.05], [0.08, 1.52, 0.05], 0.04, 0.03, woodDark),
  sheet([[0.08, 1.5, 0.05], [0.4, 1.62, 0.1], [0.3, 1.45, -0.12]], lime, 1.3),
  rock(0.26, teal, [0, 0.42, -0.08]),
  orb(0.2, teal, [0, 0.6, 0.34]),
  ...eyes('#fff6c0', 0.09, 0.64, 0.51, 0.08, 3),
  block([0.16, 0.05, 0.05], cream, [0, 0.52, 0.52], [0, 0, 0], 1.4),
  ...bothSides((side) => [
    limb(mirror(side, [0.2, 0.55, 0]), mirror(side, [0.4, 0.95, 0.1]), 0.06, 0.05, teal),
    limb(mirror(side, [0.13, 0.3, -0.05]), mirror(side, [0.24, 0.03, 0.14]), 0.07, 0.04, iron),
    spike(mirror(side, [0.13, 0.7, 0.3]), mirror(side, [0.4, 0.82, 0.18]), 0.06, teal),
  ]),
  limb([0, 0.36, -0.3], [0.1, 0.7, -0.66], 0.06, 0.03, teal),
]

const hushGuard = () => [
  ...bothSides((side) => [
    block([0.24, 0.65, 0.3], iron, mirror(side, [0.19, 0.33, 0])),
    block([0.28, 0.16, 0.42], woodDark, mirror(side, [0.19, 0.08, 0.06])),
    orb(0.22, sky, mirror(side, [0.48, 1.55, 0]), [1, 0.8, 1]),
    spike(mirror(side, [0.14, 2.62, 0]), mirror(side, [0.36, 2.95, -0.1]), 0.07, orangeDeep, 1.4),
  ]),
  part(tube(0.38, 0.3, 0.9, 6), teal, { at: [0, 1.2, 0] }),
  part(tube(0.34, 0.34, 0.14, 6), orangeDeep, { at: [0, 0.82, 0], glow: 1.2 }),
  orb(0.28, skin, [0, 1.9, 0]),
  part(tube(0.2, 0.34, 0.5, 8), sky, { at: [0, 2.3, 0] }),
  part(tube(0.42, 0.42, 0.06, 8), cream, { at: [0, 2.07, 0] }),
  ...eyes(orange, 0.11, 1.94, 0.27, 0.09, 3),
  limb([0.46, 1.5, 0.05], [0.42, 1.25, 0.42], 0.1, 0.08, teal),
  limb([0.42, 1.25, 0.42], [0.06, 1.72, 0.36], 0.08, 0.06, teal),
  block([0.08, 0.32, 0.08], cream, [0.02, 1.86, 0.34], [0, 0, 0], 1.6),
  limb([-0.46, 1.5, 0.05], [-0.6, 1.1, 0.3], 0.1, 0.08, teal),
  block([0.62, 0.95, 0.1], cream, [-0.66, 1.05, 0.42], [0, -0.25, 0]),
  block([0.12, 0.65, 0.06], iron, [-0.67, 1.05, 0.49], [0, -0.25, 0.78]),
  block([0.12, 0.65, 0.06], iron, [-0.67, 1.05, 0.49], [0, -0.25, -0.78]),
]

const handcart = () => [
  block([1.15, 0.26, 2.1], wood, [0, 0.82, -0.3]),
  ...bothSides((side) => [
    block([0.14, 0.48, 2.1], woodDark, mirror(side, [0.6, 1.1, -0.3])),
    part(tube(0.62, 0.62, 0.18, 10), iron, { at: mirror(side, [0.82, 0.62, -0.55]), turn: [0, 0, Math.PI / 2] }),
    part(arc(0.52, 0.08, Math.PI * 2, 10), orangeDeep, { at: mirror(side, [0.93, 0.62, -0.55]), turn: [0, Math.PI / 2, 0], glow: 1.3 }),
    block([0.04, 0.95, 0.1], wood, mirror(side, [0.93, 0.62, -0.55])),
    block([0.04, 0.1, 0.95], wood, mirror(side, [0.93, 0.62, -0.55])),
    limb(mirror(side, [0.45, 0.82, 0.7]), mirror(side, [0.58, 0.92, 2]), 0.1, 0.07, woodDark),
    spike(mirror(side, [0.58, 0.92, 1.95]), mirror(side, [0.68, 1.05, 2.45]), 0.12, cream, 1.2),
    limb(mirror(side, [0.3, 0.7, 0.45]), mirror(side, [0.36, 0.06, 0.6]), 0.09, 0.07, woodDark),
  ]),
  block([1.1, 0.55, 0.12], woodDark, [0, 1.1, 0.75]),
  ...eyes(sky, 0.3, 1.14, 0.84, 0.18, 3.2),
  rock(0.45, cream, [-0.18, 1.3, -0.85], [1, 0.85, 1.1]),
  rock(0.4, '#b8a488', [0.22, 1.24, -0.15], [1, 0.8, 1]),
  ...[[-0.18, 1.7, -0.85], [0.22, 1.58, -0.15]].map((at) => spike(at as [number, number, number], [at[0], at[1] + 0.22, at[2]], 0.12, teal)),
  part(tube(0.3, 0.3, 0.55, 8), teal, { at: [0.12, 1.3, -1.15], turn: [0, 0, Math.PI / 2] }),
]

const orangeThrower = () => [
  ...bothSides((side) => [limb(mirror(side, [0.13, 0.95, 0]), mirror(side, [0.24, 0.05, 0.05]), 0.09, 0.06, iron), block([0.16, 0.1, 0.3], woodDark, mirror(side, [0.24, 0.05, 0.12]))]),
  part(tube(0.18, 0.46, 0.85, 7), sky, { at: [0, 1.3, 0] }),
  part(tube(0.26, 0.3, 0.1, 7), cream, { at: [0, 1.25, 0] }),
  orb(0.24, skin, [0, 1.93, 0]),
  ...eyes(iron, 0.1, 1.95, 0.22, 0.08, 1),
  part(tube(0.56, 0.36, 0.34, 9), wood, { at: [0, 2.3, -0.05] }),
  ...[[-0.24, 0], [0.22, 0.1], [0, -0.24], [0.02, 0.2]].map(([x, z]) => orb(0.19, orange, [x, 2.55, z - 0.05], [1, 1, 1], 1.35)),
  orb(0.19, orangeDeep, [0, 2.76, -0.02], [1, 1, 1], 1.4),
  limb([0.22, 1.65, 0], [0.75, 2.05, -0.35], 0.09, 0.06, sky),
  orb(0.25, orange, [0.85, 2.18, -0.42], [1, 1, 1], 1.8),
  limb([-0.22, 1.65, 0], [-0.55, 1.6, 0.55], 0.09, 0.06, sky),
  orb(0.1, skin, [-0.57, 1.6, 0.6]),
  sheet([[0, 1.6, -0.25], [-0.6, 0.8, -0.55], [0, 1.05, -0.5], [0.6, 0.8, -0.55], [0, 1.6, -0.25]], teal),
]

const awningOgre = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.6, 1.6, 0]), mirror(side, [0.8, 0.2, 0.1]), 0.48, 0.36, iron),
    block([0.8, 0.34, 1.05], woodDark, mirror(side, [0.84, 0.18, 0.22])),
    limb(mirror(side, [1.3, 3, 0]), mirror(side, [1.95, 1.9, 0.45]), 0.45, 0.36, teal),
    limb(mirror(side, [1.95, 1.9, 0.45]), mirror(side, [1.85, 0.85, 1]), 0.34, 0.44, skin),
    rock(0.5, skin, mirror(side, [1.85, 0.75, 1.05])),
    limb(mirror(side, [1.75, 3.2, 0.95]), mirror(side, [1.75, 4.45, 0.95]), 0.09, 0.09, wood),
  ]),
  rock(1.35, teal, [0, 2.35, -0.1], [1.15, 1.05, 0.85]),
  block([1.7, 0.4, 0.3], woodDark, [0, 1.55, 0.95]),
  block([0.45, 0.45, 0.2], orangeDeep, [0, 1.55, 1.12], [0, 0, Math.PI / 4], 1.5),
  rock(0.62, skin, [0, 3.45, 0.75]),
  block([0.9, 0.18, 0.3], iron, [0, 3.72, 1.22]),
  ...eyes(sky, 0.24, 3.52, 1.32, 0.16, 3.2),
  ...bothSides((side) => [spike(mirror(side, [0.3, 3.1, 1.2]), mirror(side, [0.42, 3.55, 1.45]), 0.11, cream)]),
  ...[-3, -2, -1, 0, 1, 2, 3].flatMap((step) => {
    const hex = step % 2 ? cream : orange
    return [
      block([0.54, 0.18, 2.3], hex, [step * 0.54, 4.55, 0], [0.3, 0, 0], step % 2 ? 1 : 1.2),
      spike([step * 0.54, 4.22, 1.14], [step * 0.54, 3.82, 1.2], 0.27, hex, step % 2 ? 1 : 1.2),
    ]
  }),
  block([3.9, 0.24, 0.24], woodDark, [0, 4.9, -1.12]),
  ...[[-0.9, 4.95, -0.3], [0.2, 5.05, -0.55], [1.15, 4.92, -0.2]].map(([x, y, z], index) => orb(0.33, index % 2 ? orangeDeep : lime, [x, y, z], [1, 1, 1], 1.3)),
]

export const cobbleMarket = {
  swarmling: { build: fruitThief, gait: { style: 'scuttle', height: 0.3 } },
  footman: { build: hushGuard, gait: { style: 'stomp', height: 0.3 } },
  charger: { build: handcart, gait: { style: 'gallop', height: 0.2 } },
  shooter: { build: orangeThrower, gait: { style: 'hop', height: 0.4 } },
  crusher: { build: awningOgre, gait: { style: 'lumber', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
