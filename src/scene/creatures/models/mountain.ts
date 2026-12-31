import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const ice = '#7fc4ff'
const indigo = '#5a63e0'
const snow = '#c4d4f2'
const steel = '#8c9ab5'
const slate = '#4a4f78'
const fur = '#c9b8a4'
const skin = '#e8b08a'
const ogreHide = '#6f84c4'
const hornColour = '#f0dca0'

const cragMite = () => [
  rock(0.5, indigo, [0, 0.42, -0.1], [1.05, 0.7, 1.15]),
  block([0.06, 0.1, 0.95], ice, [0, 0.79, -0.1], [0, 0, 0], 2),
  spike([-0.22, 0.6, -0.3], [-0.42, 1.05, -0.5], 0.14, ice, 1.5),
  spike([0.2, 0.65, -0.1], [0.34, 1, -0.15], 0.11, snow, 1.3),
  orb(0.26, slate, [0, 0.38, 0.52]),
  ...eyes('#aef4ff', 0.13, 0.48, 0.73, 0.12, 3),
  ...bothSides((side) => [
    spike(mirror(side, [0.12, 0.3, 0.68]), mirror(side, [0.08, 0.28, 1.02]), 0.08, snow),
    ...[-0.45, 0, 0.4].map((z) => limb(mirror(side, [0.35, 0.4, z]), mirror(side, [0.82, 0.04, z * 1.4]), 0.09, 0.05, slate)),
  ]),
]

const frostRaider = () => [
  ...bothSides((side) => [
    block([0.3, 0.6, 0.34], slate, mirror(side, [0.23, 0.3, 0])),
    rock(0.3, fur, mirror(side, [0.55, 1.3, 0])),
    limb(mirror(side, [0.55, 1.25, 0]), mirror(side, [0.78, 0.8, 0.35]), 0.14, 0.12, skin),
    spike(mirror(side, [0.3, 1.95, 0.1]), mirror(side, [0.85, 2.4, 0.15]), 0.14, hornColour),
  ]),
  orb(0.52, indigo, [0, 1, 0], [1, 1.15, 0.85]),
  part(cone(0.75, 1.3, 6), snow, { at: [0, 0.95, -0.35], turn: [0.3, 0, 0] }),
  band(0.5, 0.07, hornColour, [0, 0.75, 0]),
  orb(0.34, skin, [0, 1.7, 0.08]),
  spike([0, 1.65, 0.3], [0, 0.95, 0.55], 0.28, '#e08a3a'),
  part(tube(0.18, 0.4, 0.34, 7), steel, { at: [0, 2.02, 0.05] }),
  ...eyes('#aef4ff', 0.13, 1.8, 0.4, 0.1),
  limb([0.8, 0.45, 0.35], [0.95, 2, 0.5], 0.07, 0.07, '#6b4222'),
  sheet([[0.93, 1.75, 0.48], [1.55, 2.25, 0.55], [1.7, 1.75, 0.55], [1.5, 1.3, 0.55]], ice, 1.5),
  part(tube(0.42, 0.42, 0.12, 8), ice, { at: [-0.85, 0.95, 0.5], turn: [Math.PI / 2, 0, -0.3] }),
  orb(0.13, hornColour, [-0.85, 0.95, 0.6], [1, 1, 1], 1.3),
]

const ironRam = () => [
  rock(0.85, snow, [0, 1.15, -0.35], [1.05, 0.95, 1.25]),
  block([1.35, 0.3, 1.2], steel, [0, 1.9, -0.25]),
  block([0.25, 0.35, 1.5], indigo, [0, 1.95, -0.3]),
  ...[-0.7, -0.15, 0.4].map((z) => spike([0, 2.05, z], [0, 2.5, z - 0.15], 0.13, ice, 1.5)),
  rock(0.48, slate, [0, 1.35, 0.95], [0.95, 1, 1.15]),
  block([0.55, 0.2, 0.8], steel, [0, 1.78, 1.05], [0.35, 0, 0]),
  ...eyes('#aef4ff', 0.3, 1.45, 1.42, 0.16, 3),
  ...bothSides((side) => [
    part(arc(0.5, 0.2, Math.PI * 1.55, 9), hornColour, { turn: [0, Math.PI / 2, 0], at: mirror(side, [0.62, 1.55, 0.85]) }),
    spike(mirror(side, [0.62, 1.2, 1.15]), mirror(side, [0.85, 1.35, 1.75]), 0.13, hornColour, 1.2),
    block([0.28, 0.75, 0.3], slate, mirror(side, [0.5, 0.37, 0.45])),
    block([0.28, 0.75, 0.3], slate, mirror(side, [0.5, 0.37, -0.95])),
    block([0.32, 0.18, 0.36], steel, mirror(side, [0.5, 0.09, 0.45])),
    block([0.32, 0.18, 0.36], steel, mirror(side, [0.5, 0.09, -0.95])),
  ]),
]

const harpyWing = (side: number) => [
  sheet([mirror(side, [0.3, 1.45, 0.15]), mirror(side, [1.4, 1.65, 0.45]), mirror(side, [2.5, 1.5, -0.1]), mirror(side, [1.85, 1.45, -0.35]), mirror(side, [1.9, 1.4, -0.9]), mirror(side, [1.2, 1.4, -0.6]), mirror(side, [1.05, 1.38, -1.05]), mirror(side, [0.35, 1.35, -0.5])], ice, 1.15),
  limb(mirror(side, [0.3, 1.5, 0.15]), mirror(side, [1.4, 1.68, 0.47]), 0.11, 0.08, indigo),
  limb(mirror(side, [1.4, 1.68, 0.47]), mirror(side, [2.5, 1.52, -0.1]), 0.08, 0.03, indigo),
]

const iceHarpy = () => [
  ...bothSides((side) => [
    ...harpyWing(side),
    limb(mirror(side, [0.2, 0.8, 0]), mirror(side, [0.3, 0.25, 0.2]), 0.11, 0.08, indigo),
    ...[-0.14, 0.14].map((spread) => spike(mirror(side, [0.3, 0.28, 0.2]), mirror(side, [0.3 + spread, 0, 0.55]), 0.07, hornColour)),
  ]),
  orb(0.42, indigo, [0, 1.15, 0], [1, 1.35, 0.9]),
  orb(0.32, '#b9c8f5', [0, 1.85, 0.15]),
  ...eyes('#aef4ff', 0.13, 1.92, 0.44, 0.11, 3),
  ...[-0.3, 0, 0.3].map((x) => spike([x, 2, 0], [x * 2.2, 2.35, -0.75], 0.16, snow, 1.2)),
  spike([0, 0.85, -0.2], [0, 0.7, -1.25], 0.26, snow),
  orb(0.2, ice, [0, 1.3, 0.42], [1, 1, 1], 2.4),
]

const mountainOgre = () => [
  ...bothSides((side) => [
    part(tube(0.45, 0.55, 1.2), slate, { at: mirror(side, [0.7, 0.6, -0.1]) }),
    limb(mirror(side, [1.3, 2.9, 0]), mirror(side, [1.95, 1.3, 0.6]), 0.42, 0.45, ogreHide),
    rock(0.55, ogreHide, mirror(side, [2, 1.1, 0.75])),
    rock(0.72, snow, mirror(side, [1.3, 3.25, -0.1]), [1.1, 0.7, 1]),
    spike(mirror(side, [1.4, 3.5, -0.2]), mirror(side, [2.1, 4.5, -0.45]), 0.28, '#4aa8ff', 1.3),
    spike(mirror(side, [0.35, 2.75, 1.5]), mirror(side, [0.55, 3.45, 1.75]), 0.15, snow, 1.3),
    part(cone(0.24, 0.75, 4), ogreHide, { at: mirror(side, [0.8, 3.45, 0.8]), turn: [0, 0, -side * 1.3] }),
  ]),
  rock(1.35, ogreHide, [0, 2.15, 0], [1.1, 1, 0.95]),
  rock(1, slate, [0, 2.9, -0.65], [1.2, 0.9, 1]),
  orb(1, '#a9b6e4', [0, 1.9, 0.6], [1, 0.85, 0.8]),
  band(1.3, 0.2, fur, [0, 1.45, 0]),
  orb(0.72, ogreHide, [0, 3.35, 0.8]),
  block([1, 0.2, 0.35], slate, [0, 3.86, 1.05]),
  ...eyes('#aef4ff', 0.28, 3.5, 1.52, 0.24, 3.2),
  spike([0, 4, 0.6], [0, 4.65, 0.4], 0.2, snow),
  rock(0.85, '#6d7199', [2.1, 1.15, 1.35], [1, 1.1, 1.2]),
  spike([2.2, 1.6, 1.4], [2.6, 2.5, 1.6], 0.28, ice, 1.6),
  spike([2.5, 1.1, 1.6], [3.3, 1.2, 2], 0.25, ice, 1.6),
]

export const mountain = {
  swarmling: { build: cragMite, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: frostRaider, gait: { style: 'hop', height: 0.7 } },
  charger: { build: ironRam, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: iceHarpy, gait: { style: 'flutter', height: 0.35, elevation: 1 }, wings: { root: 0.45, floor: 1.2, strength: 1 } },
  crusher: { build: mountainOgre, gait: { style: 'lumber', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
