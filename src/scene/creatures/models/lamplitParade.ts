import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const gold = '#ffc45c'
const mint = '#7fe3c0'
const shade = '#8d78c8'
const dusk = '#4c3d78'
const ink = '#2e2648'
const cream = '#f4e6c8'
const coat = '#e0a86a'
const pink = '#f08ac8'
const brass = '#e8b23c'

const beadImp = () => [
  orb(0.34, shade, [0, 0.45, 0], [1, 0.9, 1]),
  ...ringOf(9, (angle, index) => orb(0.15, [gold, mint, pink][index % 3], [Math.sin(angle) * 0.5, 0.36, Math.cos(angle) * 0.5], [1, 1, 1], 1.5)),
  orb(0.25, shade, [0, 0.82, 0.14]),
  ...eyes('#fff6c0', 0.1, 0.86, 0.38, 0.1, 3),
  ...bothSides((side) => [
    spike(mirror(side, [0.13, 0.96, 0.1]), mirror(side, [0.34, 1.34, 0.02]), 0.09, gold, 1.3),
    limb(mirror(side, [0.18, 0.3, 0]), mirror(side, [0.3, 0.02, 0.16]), 0.08, 0.06, dusk),
  ]),
]

const topHatShade = () => [
  part(cone(0.58, 1.35, 7), shade, { at: [0, 0.72, 0] }),
  part(tube(0.34, 0.24, 0.55, 6), dusk, { at: [0, 1.35, 0] }),
  block([0.18, 0.5, 0.08], cream, [0, 1.34, 0.3], [-0.08, 0, 0], 1.3),
  block([0.3, 0.12, 0.08], pink, [0, 1.62, 0.34], [0, 0, 0], 1.6),
  orb(0.32, shade, [0, 1.86, 0.04]),
  ...eyes('#fff6c0', 0.13, 1.9, 0.33, 0.12, 3.2),
  part(tube(0.56, 0.56, 0.08, 9), ink, { at: [0, 2.14, 0] }),
  part(tube(0.36, 0.33, 0.7, 8), ink, { at: [0, 2.52, 0] }),
  part(tube(0.36, 0.36, 0.14, 8), gold, { at: [0, 2.26, 0], glow: 1.5 }),
  part(tube(0.37, 0.37, 0.06, 8), dusk, { at: [0, 2.88, 0] }),
  ...bothSides((side) => [
    limb(mirror(side, [0.3, 1.55, 0]), mirror(side, [0.68, 1.1, 0.2]), 0.11, 0.08, shade),
    orb(0.13, cream, mirror(side, [0.72, 1.03, 0.24])),
    sheet([mirror(side, [0.12, 1.1, -0.2]), mirror(side, [0.55, 0.35, -0.6]), mirror(side, [0.2, 0.05, -0.75]), mirror(side, [0.05, 0.9, -0.3])], dusk),
  ]),
  limb([0.74, 0.2, 0.25], [0.74, 1.4, 0.25], 0.035, 0.035, cream),
  orb(0.1, gold, [0.74, 1.46, 0.25], [1, 1, 1], 1.8),
]

const paradeHorse = () => [
  rock(0.55, cream, [0, 1, 0.3], [0.9, 0.9, 1.05]),
  rock(0.58, cream, [0, 1.02, -0.65], [0.95, 0.95, 1.1]),
  block([1.04, 0.12, 0.85], dusk, [0, 1.52, -0.2]),
  block([1.08, 0.06, 0.12], gold, [0, 1.55, 0.2], [0, 0, 0], 1.7),
  block([1.08, 0.06, 0.12], gold, [0, 1.55, -0.6], [0, 0, 0], 1.7),
  limb([0, 1.15, 0.7], [0, 1.65, 1.35], 0.34, 0.22, cream),
  rock(0.3, cream, [0, 1.6, 1.55], [0.85, 0.85, 1.35]),
  rock(0.18, coat, [0, 1.48, 1.92], [1, 0.9, 1]),
  ...eyes('#7fffe0', 0.24, 1.72, 1.66, 0.11, 3),
  spike([0, 1.85, 1.4], [0, 2.55, 1.55], 0.17, pink, 1.5),
  spike([0, 1.85, 1.35], [-0.28, 2.4, 1.25], 0.12, mint, 1.5),
  spike([0, 1.85, 1.35], [0.28, 2.4, 1.25], 0.12, gold, 1.5),
  ...[0, 1, 2, 3].map((index) => spike([0, 1.45 + index * 0.13, 0.65 + index * 0.2], [0, 1.95 + index * 0.1, 0.35 + index * 0.2], 0.15, pink, 1.2)),
  spike([0, 1.2, -1.2], [0, 0.45, -2.05], 0.24, pink, 1.2),
  spike([0, 1.3, -1.2], [0.1, 1.1, -2.2], 0.15, mint, 1.3),
  ...bothSides((side) => [0.5, -0.85].flatMap((z) => [
    limb(mirror(side, [0.34, 0.85, z]), mirror(side, [0.42, 0.14, z + 0.14]), 0.15, 0.09, cream),
    block([0.22, 0.18, 0.28], brass, mirror(side, [0.42, 0.1, z + 0.18])),
  ])),
]

const featherWing = (side: number) => [0, 1, 2, 3].flatMap((index) => {
  const reach = 1.75 - index * 0.2
  const back = 0.25 - index * 0.38
  return [sheet([mirror(side, [0.22, 1.55, -0.1]), mirror(side, [reach * 0.65, 1.95 - index * 0.06, back + 0.12]), mirror(side, [reach, 2.1 - index * 0.14, back - 0.1]), mirror(side, [reach * 0.7, 1.7 - index * 0.06, back - 0.22])], [mint, gold, pink, mint][index], 1.35)]
})

const beanThrower = () => [
  part(tube(0.14, 0.26, 0.7, 6), coat, { at: [0, 1.25, 0] }),
  band(0.27, 0.06, gold, [0, 0.98, 0], 1.5),
  orb(0.26, shade, [0, 1.82, 0.04]),
  ...eyes('#fff6c0', 0.11, 1.86, 0.27, 0.1, 3),
  ...[-0.5, 0, 0.5].map((lean, index) => spike([lean * 0.25, 2, 0], [lean * 0.8, 2.75 - Math.abs(lean) * 0.4, -0.15], 0.11, [pink, gold, mint][index], 1.5)),
  ...bothSides((side) => [...featherWing(side), limb(mirror(side, [0.14, 0.95, 0]), mirror(side, [0.26, 0.2, 0.1]), 0.07, 0.05, dusk), block([0.14, 0.1, 0.3], ink, mirror(side, [0.26, 0.17, 0.18]))]),
  limb([0.2, 1.5, 0], [0.55, 1.9, 0.35], 0.08, 0.06, shade),
  orb(0.19, gold, [0.62, 2.02, 0.45], [1, 1, 1], 2.4),
  limb([-0.2, 1.5, 0], [-0.4, 1.15, 0.35], 0.08, 0.06, shade),
  part(tube(0.24, 0.15, 0.25, 7), brass, { at: [-0.42, 1.08, 0.42] }),
  ...ringOf(4, (angle) => orb(0.08, mint, [-0.42 + Math.sin(angle) * 0.11, 1.24, 0.42 + Math.cos(angle) * 0.11], [1, 1, 1], 1.8)),
]

const tubaGiant = () => [
  ...bothSides((side) => [
    part(tube(0.34, 0.45, 1.1, 6), ink, { at: mirror(side, [0.6, 0.55, -0.1]) }),
    block([0.75, 0.3, 1], coat, mirror(side, [0.62, 0.15, 0.1])),
    rock(0.62, shade, mirror(side, [1.3, 2.55, 0])),
    limb(mirror(side, [1.35, 2.45, 0]), mirror(side, [1.6, 1.35, 0.75]), 0.33, 0.28, dusk),
    rock(0.42, cream, mirror(side, [1.55, 1.25, 0.9])),
  ]),
  rock(1.3, dusk, [0, 2, -0.1], [1.05, 1.05, 0.85]),
  block([0.5, 1.5, 0.2], cream, [0, 2.05, 0.95], [-0.1, 0, 0], 1.2),
  ...[1.7, 2.15, 2.6].map((y) => orb(0.11, gold, [0, y, 1.1], [1, 1, 1], 2)),
  orb(0.55, shade, [-0.35, 3.35, 0.45]),
  ...eyes('#fff6c0', 0.2, 3.45, 0.98, 0.18, 3.2).map((each) => each.translate(-0.35, 0, 0)),
  part(tube(0.5, 0.5, 0.45, 8), ink, { at: [-0.35, 3.95, 0.3] }),
  part(tube(0.52, 0.52, 0.14, 8), gold, { at: [-0.35, 3.82, 0.3], glow: 1.5 }),
  part(arc(1.35, 0.24, Math.PI * 1.7, 14), brass, { at: [0.1, 2.15, 0.4], turn: [0.25, -0.35, 0.5] }),
  limb([1.05, 2.6, 0.1], [1.15, 3.9, -0.2], 0.3, 0.42, brass),
  part(cone(1.35, 1.3, 10), brass, { at: [1.25, 4.45, 0], turn: [Math.PI + 0.55, 0, -0.1], glow: 1.1 }),
  part(tube(1.02, 1.02, 0.05, 10), ink, { at: [1.3, 4.98, 0.33], turn: [0.55, 0, -0.1] }),
  part(arc(1.33, 0.1, Math.PI * 2, 12), gold, { at: [1.3, 5, 0.34], turn: [0.55 - Math.PI / 2, 0, -0.1], glow: 1.7 }),
  ...[0, 1, 2].map((index) => part(tube(0.09, 0.09, 0.5, 5), cream, { at: [0.55 + index * 0.27, 1.6, 1.45] })),
]

export const lamplitParade = {
  swarmling: { build: beadImp, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: topHatShade, gait: { style: 'hop', height: 0.6 } },
  charger: { build: paradeHorse, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: beanThrower, gait: { style: 'flutter', height: 0.25, elevation: 0.6 }, wings: { root: 0.35, floor: 1.4, strength: 0.8 } },
  crusher: { build: tubaGiant, gait: { style: 'lumber', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
