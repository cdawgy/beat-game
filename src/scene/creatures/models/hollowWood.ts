import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const owl = '#b4a8d8'
const owlDark = '#7468a8'
const bark = '#8a7aa8'
const barkDark = '#5e507c'
const stag = '#7c8cc8'
const stagDark = '#525e98'
const antler = '#e8e0f8'
const robe = '#6a3c9c'
const skull = '#e4dcc8'
const feather = '#46406c'
const deadWood = '#a49cb0'
const deadWoodDark = '#6c647c'

const hollowOwl = () => [
  orb(0.42, owl, [0, 1.2, 0], [1, 1.15, 0.9]),
  orb(0.3, '#d8d0f0', [0, 1.05, 0.22], [1, 1.1, 0.7]),
  ...bothSides((side) => [
    orb(0.21, '#2a2044', mirror(side, [0.19, 1.44, 0.32]), [1, 1, 0.5]),
    spike(mirror(side, [0.2, 1.62, 0.1]), mirror(side, [0.42, 2.02, 0]), 0.12, owlDark),
    sheet([mirror(side, [0.35, 1.35, 0]), mirror(side, [1.35, 1.65, -0.15]), mirror(side, [1.15, 1.2, -0.2]), mirror(side, [1.25, 0.95, -0.2]), mirror(side, [0.8, 1, -0.15]), mirror(side, [0.75, 0.75, -0.15]), mirror(side, [0.35, 0.95, 0])], owlDark),
  ]),
  ...eyes('#ffd020', 0.2, 1.45, 0.45, 0.17, 3),
  spike([0, 1.34, 0.38], [0, 1.16, 0.55], 0.09, '#e8c880'),
  spike([0, 0.85, -0.2], [0, 0.45, -0.55], 0.2, owlDark),
]

const barkShade = () => [
  part(tube(0.34, 0.26, 1.2, 5), bark, { at: [0, 1.65, 0] }),
  orb(0.34, barkDark, [0, 2.55, 0.05], [1, 1.2, 1]),
  ...eyes('#50ffa8', 0.14, 2.6, 0.36, 0.13, 3),
  spike([0.1, 2.8, 0], [0.45, 3.5, -0.1], 0.11, bark),
  spike([-0.1, 2.8, 0], [-0.3, 3.3, 0.1], 0.09, bark),
  spike([0.3, 3.1, -0.05], [0.7, 3.2, 0], 0.06, bark),
  block([0.14, 0.8, 0.08], '#2c2244', [0.04, 1.75, 0.31], [0, 0, 0.12]),
  ...bothSides((side) => [
    limb(mirror(side, [0.3, 2.1, 0]), mirror(side, [0.85, 1.55, 0.15]), 0.14, 0.1, bark),
    limb(mirror(side, [0.85, 1.55, 0.15]), mirror(side, [0.95, 0.75, 0.55]), 0.1, 0.08, barkDark),
    ...[-0.15, 0.1].map((spread) => spike(mirror(side, [0.95, 0.75, 0.55]), mirror(side, [1 + spread, 0.3, 0.8]), 0.06, antler)),
    limb(mirror(side, [0.18, 1.1, 0]), mirror(side, [0.38, 0.05, 0.1]), 0.17, 0.09, barkDark),
    spike(mirror(side, [0.38, 0.12, 0.1]), mirror(side, [0.75, 0.02, 0.4]), 0.08, barkDark),
  ]),
]

const hollowStag = () => [
  orb(0.55, stag, [0, 1.45, 0], [0.85, 0.85, 1.55]),
  ...ringOf(3, (_, index) => block([0.82, 0.07, 0.1], '#282048', [0, 1.55, -0.3 + index * 0.3])),
  limb([0, 1.6, 0.65], [0, 2.3, 1.1], 0.24, 0.16, stag),
  orb(0.26, stagDark, [0, 2.4, 1.2], [1, 0.95, 1.2]),
  spike([0, 2.38, 1.35], [0, 2.15, 1.9], 0.18, stag),
  ...eyes('#ff70ff', 0.16, 2.5, 1.45, 0.11, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.12, 2.6, 1.15]), mirror(side, [0.65, 3.35, 0.9]), 0.09, 0.07, antler),
    limb(mirror(side, [0.65, 3.35, 0.9]), mirror(side, [1.3, 3.75, 0.95]), 0.07, 0.03, antler),
    spike(mirror(side, [0.4, 3, 1]), mirror(side, [0.55, 3.1, 1.55]), 0.06, antler),
    spike(mirror(side, [0.65, 3.35, 0.9]), mirror(side, [0.55, 4, 0.75]), 0.06, antler),
    spike(mirror(side, [1, 3.55, 0.92]), mirror(side, [1.5, 3.4, 1.2]), 0.05, antler),
    limb(mirror(side, [0.3, 1.25, 0.55]), mirror(side, [0.38, 0.05, 0.8]), 0.13, 0.06, stagDark),
    limb(mirror(side, [0.3, 1.25, -0.6]), mirror(side, [0.38, 0.05, -0.95]), 0.15, 0.06, stagDark),
  ]),
  spike([0, 1.6, -0.8], [0, 1.95, -1.15], 0.14, antler),
]

const crowCaller = () => [
  part(cone(0.66, 1.75, 7), robe, { at: [0, 0.88, 0] }),
  part(tube(0.28, 0.42, 0.45, 6), feather, { at: [0, 1.8, 0] }),
  orb(0.28, skull, [0, 2.2, 0.08]),
  spike([0, 2.18, 0.25], [0, 1.9, 0.95], 0.17, skull),
  ...eyes('#30d0ff', 0.13, 2.28, 0.36, 0.11, 3),
  ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.2, 2.35, Math.cos(angle) * 0.2 - 0.12], [Math.sin(angle) * 0.55, 2.85, Math.cos(angle) * 0.4 - 0.4], 0.11, feather)),
  limb([0.85, 0.1, 0.25], [0.85, 2.9, 0.25], 0.07, 0.07, deadWoodDark),
  orb(0.22, feather, [0.85, 3.12, 0.25], [0.9, 1, 1.3]),
  spike([0.85, 3.18, 0.5], [0.85, 3.1, 0.82], 0.08, '#e8c880'),
  spike([0.85, 3.1, 0], [0.85, 2.95, -0.45], 0.12, feather),
  limb([0.3, 1.85, 0], [0.85, 1.6, 0.25], 0.13, 0.1, robe),
  limb([-0.3, 1.85, 0], [-0.75, 1.45, 0.45], 0.13, 0.1, robe),
]

const deadOak = () => [
  part(tube(0.7, 1, 2.6, 7), deadWood, { at: [0, 2, 0] }),
  part(tube(0.82, 0.72, 0.6, 7), deadWoodDark, { at: [0, 3.5, 0] }),
  block([0.95, 0.42, 0.25], '#1c1430', [0, 1.95, 0.82]),
  ...[-0.28, 0.06, 0.34].map((x) => spike([x, 2.18, 0.92], [x, 1.9, 1], 0.09, skull)),
  ...eyes('#ffffff', 0.34, 2.75, 0.8, 0.22, 3),
  block([0.95, 0.16, 0.2], deadWoodDark, [0, 3.02, 0.78]),
  ...bothSides((side) => [
    limb(mirror(side, [0.7, 3.1, 0]), mirror(side, [1.9, 3.6, 0.2]), 0.3, 0.2, deadWood),
    limb(mirror(side, [1.9, 3.6, 0.2]), mirror(side, [2.4, 2.1, 0.8]), 0.2, 0.14, deadWood),
    ...[-0.35, 0, 0.3].map((spread) => spike(mirror(side, [2.4, 2.1, 0.8]), mirror(side, [2.55 + spread, 1.4, 1.2]), 0.11, deadWoodDark)),
    spike(mirror(side, [1.3, 3.4, 0.1]), mirror(side, [1.6, 4.8, -0.2]), 0.14, deadWoodDark),
    spike(mirror(side, [0.35, 3.7, 0]), mirror(side, [0.85, 5.2, -0.3]), 0.18, deadWood),
    limb(mirror(side, [0.55, 0.95, 0]), mirror(side, [1.15, 0.05, 0.4]), 0.45, 0.2, deadWoodDark),
  ]),
  spike([0, 3.7, -0.2], [0.1, 5, -0.8], 0.2, deadWoodDark),
  rock(0.35, '#4a4468', [-0.45, 3.95, 0.2]),
]

export const hollowWood = {
  swarmling: { build: hollowOwl, gait: { style: 'flutter', height: 0.35, elevation: 0.4 }, wings: { root: 0.35, floor: 0.6, strength: 0.6 } },
  footman: { build: barkShade, gait: { style: 'lumber', height: 0.3 } },
  charger: { build: hollowStag, gait: { style: 'gallop', height: 0.75 }, scale: 0.9 },
  shooter: { build: crowCaller, gait: { style: 'hover', height: 0.18, elevation: 0.15 } },
  crusher: { build: deadOak, gait: { style: 'stomp', height: 0.35 }, scale: 0.95 },
} satisfies Partial<Record<EnemyRole, Creature>>
