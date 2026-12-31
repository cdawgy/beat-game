import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const pale = '#c8b8ff'
const violet = '#8a6bff'
const violetDeep = '#6048b8'
const cyan = '#4ad8ff'
const teal = '#3ac0b8'
const amber = '#ffc24a'
const cloth = '#d08a50'
const skin = '#e8c8b8'
const iron = '#7884a8'
const boar = '#d070c0'
const boarShade = '#9c509c'
const tusk = '#f4ecff'
const stone = '#aab6e0'
const stoneShade = '#7a86bc'
const salamander = '#f08ab0'

const caveCricket = () => [
  rock(0.3, pale, [0, 0.4, -0.15], [0.8, 0.75, 1.5]),
  orb(0.22, violet, [0, 0.45, 0.35]),
  ...eyes('#9ff0ff', 0.15, 0.55, 0.5, 0.11, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.2, 0.4, -0.2]), mirror(side, [0.75, 1.05, -0.45]), 0.13, 0.1, pale),
    limb(mirror(side, [0.75, 1.05, -0.45]), mirror(side, [0.95, 0.03, -0.95]), 0.1, 0.05, pale),
    ...[0.05, 0.35].map((z) => limb(mirror(side, [0.15, 0.35, z]), mirror(side, [0.55, 0.03, z + 0.2]), 0.05, 0.03, violetDeep)),
    limb(mirror(side, [0.08, 0.6, 0.45]), mirror(side, [0.45, 1, 0.95]), 0.03, 0.025, pale, 1.3, 3),
    limb(mirror(side, [0.45, 1, 0.95]), mirror(side, [0.95, 0.85, 1.1]), 0.025, 0.012, cyan, 1.8, 3),
  ]),
  spike([0, 0.4, -0.55], [0, 0.45, -0.95], 0.12, pale),
]

const blindMiner = () => [
  ...bothSides((side) => [
    block([0.3, 0.6, 0.32], stoneShade, mirror(side, [0.22, 0.3, 0])),
    block([0.36, 0.18, 0.46], cloth, mirror(side, [0.22, 0.09, 0.07])),
  ]),
  part(tube(0.38, 0.46, 0.95, 7), cloth, { at: [0, 1.08, 0] }),
  block([0.55, 0.7, 0.35], iron, [0, 1.15, -0.45]),
  orb(0.33, skin, [0, 1.82, 0.03]),
  block([0.56, 0.11, 0.1], violetDeep, [0, 1.85, 0.34]),
  part(tube(0.3, 0.5, 0.36, 8), amber, { at: [0, 2.15, 0] }),
  part(tube(0.15, 0.17, 0.18, 7), iron, { at: [0, 2.22, 0.45], turn: [Math.PI / 2, 0, 0] }),
  orb(0.13, '#fff4b0', [0, 2.22, 0.58], [1, 1, 0.5], 3),
  limb([-0.42, 1.45, 0], [-0.75, 1.1, 0.4], 0.14, 0.11, skin),
  limb([0.42, 1.45, 0], [0.7, 1.45, 0.2], 0.14, 0.11, skin),
  limb([0.75, 0.9, 0.35], [0.68, 2.35, -0.15], 0.07, 0.07, '#a87848'),
  spike([0.68, 2.3, -0.15], [1.55, 1.95, -0.15], 0.14, cyan, 1.5, 4),
  spike([0.68, 2.3, -0.15], [-0.05, 2.65, -0.15], 0.14, cyan, 1.5, 4),
]

const crystalBoar = () => [
  rock(0.72, boar, [0, 0.95, -0.35], [0.95, 0.85, 1.5]),
  rock(0.62, boarShade, [0, 1.15, 0.35], [1.05, 1, 0.9]),
  rock(0.42, boar, [0, 0.8, 1.05], [0.95, 0.95, 1.2]),
  part(tube(0.2, 0.26, 0.4, 7), skin, { at: [0, 0.72, 1.6], turn: [Math.PI / 2, 0, 0] }),
  ...eyes(amber, 0.24, 1.02, 1.4, 0.12, 3),
  ...bothSides((side) => [
    spike(mirror(side, [0.22, 0.6, 1.45]), mirror(side, [0.65, 1.15, 1.8]), 0.11, tusk, 1.3),
    spike(mirror(side, [0.3, 1.15, 0.95]), mirror(side, [0.65, 1.55, 0.75]), 0.16, boarShade),
    ...[0.45, -1].flatMap((z) => [limb(mirror(side, [0.45, 0.65, z]), mirror(side, [0.5, 0.05, z + 0.08]), 0.19, 0.12, boarShade)]),
  ]),
  ...[[0, 0.35, 0.95], [0.12, -0.15, 1.2], [-0.1, -0.65, 1.05], [0.08, -1.1, 0.75]].map(([x, z, height]) => spike([x, 1.5, z], [x * 3, 1.5 + height, z - 0.45], 0.22, cyan, 1.7, 5)),
  ...bothSides((side) => [spike(mirror(side, [0.4, 1.3, -0.3]), mirror(side, [1.05, 1.85, -0.75]), 0.16, violet, 1.6, 5)]),
  spike([0, 1, -1.35], [0, 1.2, -1.85], 0.1, boarShade),
]

const dripSpitter = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.2, 0.8, -0.2]), mirror(side, [0.65, 0.05, 0.05]), 0.14, 0.07, salamander),
    ...[-0.18, 0.02, 0.22].map((spread) => limb(mirror(side, [0.65, 0.07, 0.05]), mirror(side, [0.78 + spread * 0.3, 0.02, 0.28 + spread]), 0.05, 0.03, amber, 1.2, 3)),
    sheet([mirror(side, [0.2, 1.9, 0.15]), mirror(side, [1.25, 2.55, -0.1]), mirror(side, [1.3, 2, -0.2]), mirror(side, [1.55, 1.7, -0.15]), mirror(side, [1.05, 1.5, -0.15])], cyan, 1.3),
    ...[[1.25, 2.55, -0.1], [1.55, 1.7, -0.15]].map((tip) => limb(mirror(side, [0.2, 1.9, 0.1]), mirror(side, tip as [number, number, number]), 0.06, 0.02, violetDeep)),
  ]),
  part(tube(0.25, 0.4, 1.15, 6), salamander, { at: [0, 1.25, -0.1], turn: [0.25, 0, 0] }),
  orb(0.36, teal, [0, 1.4, 0.3], [1, 1, 0.9], 1.3),
  orb(0.36, salamander, [0, 2.05, 0.18], [1.15, 0.85, 1.1]),
  ...eyes('#e8ffff', 0.25, 2.22, 0.42, 0.13, 2.6),
  part(tube(0.12, 0.2, 0.55, 6), violetDeep, { at: [0, 1.96, 0.75], turn: [Math.PI / 2, 0, 0] }),
  orb(0.17, cyan, [0, 1.94, 1.15], [0.85, 0.85, 1.3], 2.6),
  limb([0, 0.85, -0.3], [0, 0.35, -0.95], 0.2, 0.09, salamander),
  limb([0, 0.35, -0.95], [0.3, 0.2, -1.45], 0.09, 0.03, salamander),
]

const stalagmiteHulk = () => [
  ...bothSides((side) => [
    part(tube(0.5, 0.72, 1.3, 6), stoneShade, { at: mirror(side, [0.8, 0.65, -0.1]) }),
    rock(0.95, stone, mirror(side, [1.55, 3, -0.15])),
    limb(mirror(side, [1.7, 3, 0]), mirror(side, [2.35, 1.6, 0.5]), 0.42, 0.55, stoneShade),
    part(tube(0.72, 0.5, 1.1, 6), stone, { at: mirror(side, [2.45, 1.1, 0.65]) }),
    spike(mirror(side, [2.45, 0.7, 0.75]), mirror(side, [2.5, 0.02, 1.2]), 0.35, pale, 1, 5),
    spike(mirror(side, [1.6, 3.5, -0.3]), mirror(side, [2.4, 5.6, -0.8]), 0.55, stone, 1, 6),
    spike(mirror(side, [2, 3.2, 0]), mirror(side, [3.3, 4.3, -0.2]), 0.35, stoneShade, 1, 5),
    spike(mirror(side, [0.9, 3.7, -0.7]), mirror(side, [1.1, 5.1, -1.5]), 0.38, violet, 1.3, 5),
  ]),
  rock(1.35, stone, [0, 2.3, 0], [1.1, 1.05, 0.9]),
  rock(1.05, stoneShade, [0, 3.2, -0.6], [1.3, 1, 1]),
  rock(0.62, pale, [0, 3.35, 0.85], [1, 0.9, 0.9]),
  ...eyes(cyan, 0.24, 3.45, 1.4, 0.22, 3.4),
  spike([0, 3.8, 0.7], [0, 4.8, 0.9], 0.3, stoneShade, 1, 5),
  spike([0, 3.8, -0.9], [0, 6, -1.6], 0.65, stone, 1, 6),
  orb(0.45, cyan, [0, 2.4, 1.15], [1, 1.3, 0.6], 2.6),
  part(arc(0.6, 0.1, Math.PI * 2, 9), violet, { at: [0, 2.4, 1.2], glow: 1.8 }),
]

const glowWing = (side: number) => [
  sheet([mirror(side, [0.2, 1, 0.2]), mirror(side, [0.95, 1.2, 0.55]), mirror(side, [2, 1.05, -0.55]), mirror(side, [1.15, 1.02, -0.3]), mirror(side, [0.25, 0.97, -0.4])], violetDeep),
  limb(mirror(side, [0.2, 1.03, 0.2]), mirror(side, [0.95, 1.23, 0.55]), 0.1, 0.07, violet),
  limb(mirror(side, [0.95, 1.23, 0.55]), mirror(side, [2, 1.08, -0.55]), 0.07, 0.015, cyan, 1.9),
  ...[0.7, 1.1, 1.45].map((x) => orb(0.07, cyan, mirror(side, [x, 1.17, 0.05 - x * 0.2]), [1, 1, 1], 2.6)),
]

const glowMagpie = () => [
  orb(0.32, violet, [0, 0.98, 0], [0.9, 0.9, 1.45]),
  orb(0.25, violetDeep, [0, 1.18, 0.48]),
  spike([0, 1.16, 0.64], [0, 1.05, 1.1], 0.1, amber),
  ...eyes('#eaffff', 0.13, 1.28, 0.66, 0.1, 3),
  ...bothSides((side) => [
    ...glowWing(side),
    limb(mirror(side, [0.08, 1, -0.4]), mirror(side, [0.45, 1, -1.35]), 0.07, 0.05, violet),
    limb(mirror(side, [0.45, 1, -1.35]), mirror(side, [0.3, 1, -2.05]), 0.05, 0.02, cyan, 2),
    orb(0.16, cyan, mirror(side, [0.3, 1, -2.1]), [1, 0.6, 1.6], 2.6),
  ]),
  ...ringOf(3, (_, index) => spike([0, 1.36, 0.45 - index * 0.14], [0, 1.66 - index * 0.06, 0.3 - index * 0.2], 0.07, cyan, 2)),
  part(cone(0.16, 0.45, 4), violetDeep, { at: [0, 0.98, -0.6], turn: [-Math.PI / 2, 0, 0] }),
]

export const bassCaves = {
  swarmling: { build: caveCricket, gait: { style: 'hop', height: 0.9 } },
  footman: { build: blindMiner, gait: { style: 'hop', height: 0.5 } },
  charger: { build: crystalBoar, gait: { style: 'gallop', height: 0.4 } },
  shooter: { build: dripSpitter, gait: { style: 'hop', height: 0.4 } },
  crusher: { build: stalagmiteHulk, gait: { style: 'lumber', height: 0.3 } },
  drifter: { build: glowMagpie, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.3, floor: 0.6, strength: 1.1 } },
} satisfies Partial<Record<EnemyRole, Creature>>
