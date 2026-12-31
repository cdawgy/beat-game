import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const sea = '#1f7f8e'
const deepSea = '#14485c'
const drowned = '#5fae94'
const navy = '#263a7a'
const shirt = '#d8e4ee'
const lanternGold = '#ffc23a'
const oilskin = '#f0a81c'
const oilskinShade = '#b87410'
const rope = '#c9a46a'
const timber = '#6b4428'
const iron = '#3c4258'
const rust = '#a4622c'
const steel = '#9fb0cc'
const barnacle = '#d8cfb4'
const weed = '#2f8a4a'
const kiteGold = '#ffb020'
const kiteViolet = '#7a3fd0'

const lanternFish = () => [
  orb(0.38, sea, [0, 0.75, 0], [0.8, 1, 1.25]),
  sheet([[0, 0.75, -0.4], [0, 1.15, -0.9], [0, 0.75, -0.72], [0, 0.35, -0.9]], deepSea),
  ...eyes('#eaffff', 0.2, 0.84, 0.36, 0.14, 2.2),
  limb([0, 1.05, 0.2], [0, 1.4, 0.55], 0.04, 0.03, deepSea, 1, 3),
  orb(0.16, lanternGold, [0, 1.36, 0.62], [1, 1.1, 1], 2.4),
  ...bothSides((side) => [sheet([mirror(side, [0.28, 0.68, 0.05]), mirror(side, [0.75, 0.55, -0.15]), mirror(side, [0.5, 0.45, -0.4])], deepSea)]),
]

const drownedDeckhand = () => [
  ...bothSides((side) => [
    block([0.3, 0.6, 0.34], navy, mirror(side, [0.23, 0.3, 0])),
    block([0.34, 0.16, 0.46], timber, mirror(side, [0.23, 0.08, 0.06])),
  ]),
  part(tube(0.42, 0.48, 0.95, 7), shirt, { at: [0, 1.1, 0] }),
  band(0.47, 0.07, navy, [0, 0.95, 0]),
  band(0.45, 0.07, navy, [0, 1.25, 0]),
  orb(0.4, drowned, [0, 1.9, 0.08]),
  part(tube(0.34, 0.4, 0.22, 7), navy, { at: [0, 2.25, 0.02] }),
  orb(0.13, oilskin, [0, 2.45, 0.02], [1, 1, 1], 1.2),
  ...eyes('#c8fff0', 0.15, 1.95, 0.44, 0.12, 2.8),
  spike([-0.3, 1.7, 0.2], [-0.45, 1, 0.45], 0.16, weed),
  spike([0.18, 1.62, 0.34], [0.25, 1.15, 0.52], 0.11, weed),
  limb([-0.45, 1.45, 0], [-0.8, 1, 0.35], 0.15, 0.12, drowned),
  part(arc(0.22, 0.07, Math.PI * 1.4, 7), steel, { at: [-0.86, 0.8, 0.45], turn: [0, Math.PI / 2, Math.PI], glow: 1.2 }),
  limb([0.45, 1.45, 0], [0.82, 1.15, 0.35], 0.15, 0.12, drowned),
  limb([0.85, 0.25, 0.3], [0.9, 2.2, 0.6], 0.07, 0.07, timber),
  sheet([[0.9, 2.15, 0.6], [1.3, 2.3, 0.6], [1.25, 1.7, 0.55], [0.88, 1.8, 0.55]], deepSea),
]

const swordfish = () => [
  orb(0.7, navy, [0, 1.15, -0.1], [0.75, 0.9, 1.9]),
  orb(0.55, steel, [0, 0.92, 0.15], [0.75, 0.7, 1.8]),
  spike([0, 1.2, 1], [0, 1.2, 3.1], 0.18, shirt, 1.25, 4),
  sheet([[0, 1.6, 0.1], [0, 1.9, 0.75], [0, 2.65, -0.15], [0, 2.2, -0.3], [0, 2.35, -0.75], [0, 1.6, -0.95]], '#3a6ae0', 1.1),
  limb([0, 1.15, -1.2], [0, 1.15, -1.75], 0.24, 0.1, navy),
  sheet([[0, 1.15, -1.65], [0, 2.15, -2.45], [0, 1.15, -2.05], [0, 0.2, -2.4]], '#3a6ae0', 1.1),
  ...bothSides((side) => [
    orb(0.15, lanternGold, mirror(side, [0.42, 1.35, 0.95]), [1, 1, 1], 2.2),
    sheet([mirror(side, [0.45, 1, 0.45]), mirror(side, [1.45, 0.6, -0.25]), mirror(side, [0.95, 0.75, -0.3]), mirror(side, [0.45, 0.9, -0.2])], '#3a6ae0'),
  ]),
]

const harpooner = () => [
  ...bothSides((side) => [
    block([0.36, 0.55, 0.42], navy, mirror(side, [0.3, 0.28, 0])),
    block([0.42, 0.18, 0.54], iron, mirror(side, [0.3, 0.09, 0.07])),
  ]),
  part(cone(0.85, 1.5, 7), oilskin, { at: [0, 1.25, 0] }),
  orb(0.48, oilskinShade, [0, 1.5, 0], [1.25, 0.8, 1]),
  orb(0.34, drowned, [0, 1.95, 0.16]),
  part(cone(0.7, 0.4, 8), oilskin, { at: [0, 2.3, 0.04], stretch: [1, 1, 1.15] }),
  orb(0.3, oilskin, [0, 2.3, 0]),
  spike([0, 1.85, 0.4], [0, 1.35, 0.62], 0.24, barnacle),
  ...eyes('#c8fff0', 0.13, 2.02, 0.47, 0.11, 2.8),
  part(arc(0.36, 0.1, Math.PI * 2, 8), rope, { at: [-0.5, 1.3, 0.45], turn: [0.2, -0.4, 0] }),
  limb([-0.6, 1.65, 0], [-0.62, 1.25, 0.5], 0.16, 0.13, oilskinShade),
  limb([0.6, 1.7, 0], [0.98, 2.15, 0.15], 0.16, 0.13, oilskinShade),
  limb([1.02, 2.2, -1.5], [1.02, 2.2, 1.35], 0.065, 0.065, timber),
  spike([1.02, 2.2, 1.3], [1.02, 2.2, 2.15], 0.17, steel, 1.3),
  ...bothSides((side) => [spike([1.02, 2.2, 1.5], [1.02 + side * 0.3, 2.2, 1.15], 0.08, steel, 1.3)]),
]

const anchorHulk = () => [
  ...bothSides((side) => [
    part(tube(0.45, 0.55, 1.2), deepSea, { at: mirror(side, [0.7, 0.6, -0.1]) }),
    rock(0.7, sea, mirror(side, [1.55, 3.3, -0.1]), [1.1, 0.85, 1]),
    ...[0, 1, 2].map((index) => rock(0.2, barnacle, mirror(side, [1.3 + index * 0.3, 3.85 - index * 0.13, -0.35 + index * 0.3]))),
    spike(mirror(side, [1.6, 3.2, -0.2]), mirror(side, [2.2, 1.9, -0.4]), 0.2, weed),
    limb(mirror(side, [1.5, 3.1, 0]), mirror(side, [2.05, 1.7, 0.75]), 0.38, 0.45, drowned),
    rock(0.55, drowned, mirror(side, [2.1, 1.5, 0.95])),
  ]),
  rock(1.4, sea, [0, 2.4, 0], [1.15, 1.05, 0.9]),
  rock(0.9, deepSea, [0, 1.6, 0.1], [1.2, 0.8, 1]),
  band(1.15, 0.2, rope, [0, 1.75, 0.05]),
  orb(0.6, drowned, [0, 3.55, 0.85]),
  part(tube(0.5, 0.75, 0.55, 8), iron, { at: [0, 4.05, 0.75] }),
  band(0.72, 0.1, rust, [0, 3.85, 0.75]),
  ...eyes('#aefff0', 0.24, 3.55, 1.45, 0.2, 3.4),
  orb(0.34, lanternGold, [0, 2.55, 1.32], [1, 1.3, 0.6], 2),
  limb([2.15, 0.45, 1.35], [2.15, 4.2, 1.35], 0.24, 0.24, iron),
  part(arc(0.42, 0.13, Math.PI * 2, 8), rust, { at: [2.15, 4.6, 1.35], glow: 1.15 }),
  limb([1.2, 3.5, 1.35], [3.1, 3.5, 1.35], 0.18, 0.18, iron),
  part(arc(1.25, 0.24, Math.PI, 8), rust, { at: [2.15, 1.55, 1.35], turn: [0, 0, Math.PI], glow: 1.15 }),
  ...bothSides((side) => [spike([2.15 + side * 1.25, 1.4, 1.35], [2.15 + side * 1.45, 2.45, 1.35], 0.38, rust, 1.15)]),
  ...ringOf(5, (angle) => part(arc(0.2, 0.07, Math.PI * 2, 6), steel, { at: [Math.sin(angle) * 1.25, 2.55 + Math.cos(angle) * 0.6, 0.95 + Math.cos(angle) * 0.25], turn: [0, angle, angle] })),
]

const kiteHalf = (side: number) => [
  sheet([mirror(side, [0, 1, 0]), mirror(side, [0, 1.02, 1.15]), mirror(side, [1.3, 1.18, 0.2])], side < 0 ? kiteGold : kiteViolet, 1.1),
  sheet([mirror(side, [0, 1, 0]), mirror(side, [1.3, 1.18, 0.2]), mirror(side, [0, 0.98, -0.9])], side < 0 ? kiteViolet : kiteGold, 1.1),
  limb(mirror(side, [0, 1.05, 1.15]), mirror(side, [1.3, 1.22, 0.2]), 0.045, 0.045, timber, 1, 3),
  limb(mirror(side, [1.3, 1.22, 0.2]), mirror(side, [0, 1.03, -0.9]), 0.045, 0.045, timber, 1, 3),
  orb(0.1, lanternGold, mirror(side, [1.35, 1.2, 0.2]), [1, 1, 1], 2),
]

const tailBow = (at: [number, number, number], colour: string) =>
  [-1, 1].map((side) => sheet([at, [at[0] + side * 0.32, at[1] + 0.08, at[2] + 0.14], [at[0] + side * 0.32, at[1] - 0.08, at[2] - 0.14]], colour, 1.2))

const paperKite = () => [
  ...bothSides(kiteHalf),
  limb([0, 1.1, -0.9], [0, 1.1, 1.15], 0.055, 0.055, timber, 1, 3),
  ...eyes('#ffffff', 0.22, 1.14, 0.45, 0.17, 2.6),
  limb([0, 1, -0.9], [0.18, 0.9, -1.55], 0.025, 0.025, deepSea, 1, 3),
  limb([0.18, 0.9, -1.55], [-0.12, 0.8, -2.2], 0.025, 0.025, deepSea, 1, 3),
  ...tailBow([0.18, 0.9, -1.55], kiteViolet),
  ...tailBow([-0.12, 0.8, -2.2], kiteGold),
]

export const cloudHarbour = {
  swarmling: { build: lanternFish, gait: { style: 'hover', height: 0.15, elevation: 0.2 } },
  footman: { build: drownedDeckhand, gait: { style: 'lumber', height: 0.45 } },
  charger: { build: swordfish, gait: { style: 'gallop', height: 0.4 } },
  shooter: { build: harpooner, gait: { style: 'hop', height: 0.4 } },
  crusher: { build: anchorHulk, gait: { style: 'lumber', height: 0.3 } },
  drifter: { build: paperKite, gait: { style: 'flutter', height: 0.45, elevation: 1.5 }, wings: { root: 0.45, floor: 0.6, strength: 0.6 } },
} satisfies Partial<Record<EnemyRole, Creature>>
